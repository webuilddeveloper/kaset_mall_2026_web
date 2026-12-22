"""Local marketplace, using the account API's SQLite transaction and session."""
import base64, hashlib
import json
import time

SCHEMA = """
CREATE TABLE IF NOT EXISTS shops(
 id INTEGER PRIMARY KEY AUTOINCREMENT, owner TEXT UNIQUE, name TEXT, description TEXT);
CREATE TABLE IF NOT EXISTS shop_public(
 shop INTEGER PRIMARY KEY, logo TEXT, phone TEXT, contact_email TEXT);
CREATE TABLE IF NOT EXISTS products(
 id INTEGER PRIMARY KEY AUTOINCREMENT, shop INTEGER, name TEXT, category TEXT,
 description TEXT, price INTEGER, stock INTEGER);
CREATE TABLE IF NOT EXISTS product_images(
 digest TEXT PRIMARY KEY, mime TEXT, content BLOB);
CREATE TABLE IF NOT EXISTS product_photos(
 product INTEGER PRIMARY KEY, digest TEXT);
CREATE TABLE IF NOT EXISTS product_media(
 product INTEGER, position INTEGER, digest TEXT, PRIMARY KEY(product,position));
CREATE TABLE IF NOT EXISTS sales(
 id INTEGER PRIMARY KEY, buyer TEXT, shop INTEGER, body TEXT);
"""


def shop_id(number):
    return f"local-{number}"


def shop_for(db, email):
    row = db.execute("SELECT id FROM shops WHERE owner=?", (email,)).fetchone()
    return shop_id(row[0]) if row else None


def catalog(db):
    shops = [dict(id=shop_id(i), code=f"S{i+1000}", name=name, description=desc)
             for i, name, desc in db.execute("SELECT id,name,description FROM shops")]
    products = [dict(id=i+100000, shopId=shop_id(shop), name=name, type=category,
                     description=desc, price=price, stock=stock, photoId=digest)
                for i, shop, name, category, desc, price, stock, digest in
                db.execute("SELECT p.*,i.digest FROM products p LEFT JOIN product_photos i ON p.id=i.product ORDER BY p.id DESC")]
    lookup = {}
    for product in products:
        product["photos"] = [product["photoId"]] if product["photoId"] else []
        product["videoId"] = None
        lookup[product["id"] - 100000] = product
    for pid, position, digest in db.execute("SELECT * FROM product_media ORDER BY product,position"):
        if position == 0:
            lookup[pid]["videoId"] = digest
        else:
            lookup[pid]["photos"].append(digest)
    public = {i: (logo, phone, contact) for i, logo, phone, contact in db.execute("SELECT * FROM shop_public")}
    for shop in shops:
        logo, phone, contact = public.get(int(shop["id"][6:]), (None, "", ""))
        shop.update(logoId=logo, phone=phone, contactEmail=contact, contactConfigured=int(shop["id"][6:]) in public)
    return dict(shops=shops, products=products)


def save_sales(db, email, orders):
    for order in orders:
        shop = int(order["shopId"].removeprefix("local-"))
        oid = int(order["id"])
        row = db.execute("SELECT buyer,body FROM sales WHERE id=?", (oid,)).fetchone()
        if row:
            if row[0] != email:
                raise ValueError()
            old = json.loads(row[1])
            if old["shopId"] != order["shopId"] or old.get("returned"):
                raise ValueError()
            stage = old["stage"]
            if stage != 0 or order.get("returned"):
                if stage == 0 and order["stage"] == 0:
                    old["returned"] = True
                elif stage in (2, 3) and order["stage"] == 4:
                    now = int(time.time()*1000)
                    old["timestamps"].extend([now] * (4-stage))
                    old["stage"] = 4
                elif stage == 4 and order["stage"] == 5:
                    old["stage"] = 5
                    old["timestamps"].append(int(time.time()*1000))
                else:
                    raise ValueError()
                db.execute("UPDATE sales SET body=? WHERE id=?", (json.dumps(old), oid))
                continue
            if order["stage"] != 1:
                raise ValueError()
        if order["stage"] not in (0,1) or not order["items"]:
            raise ValueError()
        if not row and order.get("returned"):
            continue
        total = 0
        items = []
        for item in order["items"]:
            q = item["q"]
            pid = int(item["id"]) - 100000
            if type(q) is not int or q <= 0:
                raise ValueError()
            product = db.execute("SELECT name,price,category,stock FROM products WHERE id=? AND shop=?",
                                 (pid, shop)).fetchone()
            if not product or product[1] != item["price"] or product[3] < q:
                raise ValueError()
            if order["stage"] == 1 and not db.execute(
                    "UPDATE products SET stock=stock-? WHERE id=? AND stock>=?", (q,pid,q)).rowcount:
                raise ValueError()
            total += q * product[1]
            items.append(dict(id=pid+100000, name=product[0], price=product[1], type=product[2], q=q))
        if order["fee"] not in (30,60) or not 0 <= order["discount"] <= total + order["fee"]:
            raise ValueError()
        sale = dict(id=oid, paymentId=int(order["paymentId"]), shopId=shop_id(shop),
                    shopCode=f"S{shop+1000}", address=str(order["address"]), stage=order["stage"],
                    customerName=str(order.get("customerName") or ""), base=total,
                    fee=order["fee"], discount=order["discount"],
                    items=items, sum=total+order["fee"]-order["discount"],
                    timestamps=order["timestamps"][:2])
        if row:
            if any(old[k] != sale[k] for k in ("paymentId","items","fee","discount","address")):
                raise ValueError()
            db.execute("UPDATE sales SET body=? WHERE id=?", (json.dumps(sale),oid))
        else:
            db.execute("INSERT INTO sales VALUES(?,?,?,?)", (oid,email,shop,json.dumps(sale)))


def store_file(db, value, video, existing):
    if not isinstance(value, str):
        raise ValueError()
    if value in existing:
        if existing[value].startswith("video/") != video:
            raise ValueError()
        return value
    prefix, encoded = value.split(",", 1)
    raw = base64.b64decode(encoded, validate=True)
    mime = prefix.removeprefix("data:").removesuffix(";base64")
    if video:
        valid = ((mime == "video/mp4" and raw[4:8] == b"ftyp" and len(raw) > 16)
                 or (mime == "video/webm" and raw.startswith(b"\x1aE\xdf\xa3") and b"webm" in raw[:128]))
        if not valid or len(raw) > 5000000:
            raise ValueError()
    else:
        signatures = {"image/png": b"\x89PNG\r\n\x1a\n", "image/jpeg": b"\xff\xd8\xff", "image/webp": b"RIFF"}
        if (mime not in signatures or len(raw) > 600000 or not raw.startswith(signatures[mime])
                or (mime == "image/webp" and raw[8:12] != b"WEBP")):
            raise ValueError()
    digest = hashlib.sha256(raw).hexdigest()
    db.execute("INSERT OR IGNORE INTO product_images VALUES(?,?,?)", (digest,mime,raw))
    return digest


def set_media(db, pid, data):
    existing = dict(db.execute("""SELECT digest,mime FROM product_images WHERE digest IN (
        SELECT digest FROM product_photos WHERE product=?
        UNION SELECT digest FROM product_media WHERE product=?)""", (pid, pid)))
    if "photos" in data:
        photos = data["photos"]
        if not isinstance(photos, list) or len(photos) > 6:
            raise ValueError()
        ids = [store_file(db, photo, False, existing) for photo in photos]
        db.execute("DELETE FROM product_media WHERE product=? AND position>0", (pid,))
        db.executemany("INSERT INTO product_media VALUES(?,?,?)",
                       [(pid, i, key) for i, key in enumerate(ids[1:], 1)])
        cover = ids[0] if ids else None
    elif "photo" in data:
        cover = store_file(db, data["photo"], False, existing) if data["photo"] else None
    if "photos" in data or "photo" in data:
        db.execute("DELETE FROM product_photos WHERE product=?", (pid,))
        if cover:
            db.execute("INSERT INTO product_photos VALUES(?,?)", (pid,cover))
    if "video" in data:
        db.execute("DELETE FROM product_media WHERE product=? AND position=0", (pid,))
        if data["video"]:
            key = store_file(db, data["video"], True, existing)
            db.execute("INSERT INTO product_media VALUES(?,0,?)", (pid,key))
    db.executemany("""DELETE FROM product_images WHERE digest=?
        AND NOT EXISTS (SELECT 1 FROM product_photos WHERE digest=?)
        AND NOT EXISTS (SELECT 1 FROM product_media WHERE digest=?)""",
        [(key,key,key) for key in existing])


def market(db, email, op, data):
    shop = shop_for(db, email)
    if op == "/api/sales":
        if shop:
            rows = db.execute("SELECT body FROM sales WHERE shop=? ORDER BY id DESC",
                              (int(shop[6:]),))
        else:
            rows = db.execute("SELECT body FROM sales WHERE buyer=?", (email,))
        return 200, dict(orders=[json.loads(row[0]) for row in rows])
    if not shop:
        return 403, {}
    owner = int(shop[6:])
    if op == "/api/shop-contact":
        phone = data["phone"]
        if not isinstance(phone, str) or len(phone) != 10 or not phone.isascii() or not phone.isdigit():
            return 400, {}
        db.execute("INSERT OR IGNORE INTO shop_public VALUES(?,NULL,?, '')", (owner,phone))
        db.execute("UPDATE shop_public SET phone=? WHERE shop=? AND (phone IS NULL OR phone='')", (phone,owner))
        return 200, catalog(db)
    if op == "/api/delete-product":
        pid = int(data["id"]) - 100000
        if not db.execute("SELECT 1 FROM products WHERE id=? AND shop=?", (pid,owner)).fetchone():
            return 403, {}
        set_media(db, pid, {"photos": [], "video": ""})
        db.execute("DELETE FROM products WHERE id=? AND shop=?", (pid,owner))
        return 200, catalog(db)
    if op == "/api/product":
        name, desc = data["name"].strip(), data["description"].strip()
        category, price, stock = data["type"], int(data["price"]), int(data["stock"])
        if not (0 < len(name) <= 100 and 0 < len(desc) <= 500 and category in ("1","2","3","4")
                and 0 < price <= 10000000 and 0 <= stock <= 1000000):
            return 400, {}
        args = (name,category,desc,price,stock,owner)
        if data.get("id"):
            if not db.execute("UPDATE products SET name=?,category=?,description=?,price=?,stock=? WHERE shop=? AND id=?",
                              (*args,int(data["id"])-100000)).rowcount:
                return 403, {}
        else:
            cursor = db.execute("INSERT INTO products(name,category,description,price,stock,shop) VALUES(?,?,?,?,?,?)", args)
        if {"photos", "photo", "video"} & data.keys():
            pid = int(data["id"])-100000 if data.get("id") else cursor.lastrowid
            set_media(db, pid, data)
        return 200, catalog(db)
    if op == "/api/ship":
        row = db.execute("SELECT body FROM sales WHERE shop=? AND id=?", (owner,data["id"])).fetchone()
        if not row:
            return 403, {}
        order = json.loads(row[0])
        if order["stage"] != 1 or order["stage"] != data["stage"]:
            return 409, {}
        if order["stage"] == 1:
            order["carrier"] = data["carrier"].strip()
            order["trackingNumber"] = data["tracking"].strip()
            if not order["carrier"] or not order["trackingNumber"]:
                return 400, {}
        order["stage"] += 1
        order["timestamps"].append(int(time.time()*1000))
        db.execute("UPDATE sales SET body=? WHERE id=?", (json.dumps(order),order["id"]))
        return 200, dict(order=order)
    return 404, {}


def update_shop(db, email, data):
    shop = db.execute("SELECT id FROM shops WHERE owner=?", (email,)).fetchone()
    if not shop or not isinstance(data, dict):
        raise ValueError()
    name, desc = data["name"].strip(), data["description"].strip()
    phone, contact = data["phone"].strip(), data["contactEmail"].strip()
    if not (0 < len(name) <= 100 and 0 < len(desc) <= 500 and len(phone) <= 20 and len(contact) <= 254):
        raise ValueError()
    old = db.execute("SELECT logo FROM shop_public WHERE shop=?", shop).fetchone()
    logo = old[0] if old else None
    if "logo" in data:
        logo = store_file(db, data["logo"], False, {}) if data["logo"] else None
    db.execute("UPDATE shops SET name=?,description=? WHERE id=?", (name,desc,shop[0]))
    db.execute("INSERT OR REPLACE INTO shop_public VALUES(?,?,?,?)", (shop[0],logo,phone,contact))
