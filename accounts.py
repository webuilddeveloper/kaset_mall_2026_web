"""Local KasetMall website and account API. Run python3 accounts.py."""
import marketplace
import hashlib, hmac, json, os, re, secrets, sqlite3, time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA = Path.home() / '.kasetmall'
PORT = 5510
ORIGINS = {f'http://{host}:{port}' for host in ('localhost','127.0.0.1') for port in (5500,PORT)}
os.umask(0o077)
DATA.mkdir(mode=0o700, exist_ok=True)
DB = DATA / 'members.sqlite3'
with sqlite3.connect(DB) as db:
    db.executescript(marketplace.SCHEMA)
    db.executescript("""
    CREATE TABLE IF NOT EXISTS members(email TEXT PRIMARY KEY, salt BLOB, verifier BLOB, payload TEXT, revision INTEGER);
    CREATE TABLE IF NOT EXISTS sessions(token BLOB PRIMARY KEY, email TEXT, expires REAL);
    CREATE TABLE IF NOT EXISTS attempts(email TEXT, at REAL);
    """)

class Site(SimpleHTTPRequestHandler):
    def end_headers(self):
        if self.headers.get("Origin") in ORIGINS:
            self.send_header("Access-Control-Allow-Origin",self.headers["Origin"])
        self.send_header("Cache-Control","no-store")
        super().end_headers()

    def send_head(self):
        path = Path(self.translate_path(self.path)).resolve()
        if path == ROOT:
            self.path = '/index.html'
        elif path != ROOT/'index.html' and not any(path.is_relative_to(ROOT/d) for d in ('assets','pages','shared')):
            return self.send_error(404)
        return super().send_head()

    def list_directory(self, path):
        return self.send_error(404)

    def do_GET(self):
        match = re.fullmatch(r"/api/product-image/([0-9a-f]{64})", self.path)
        if not match:
            return super().do_GET()
        with sqlite3.connect(DB) as db:
            image = db.execute("SELECT mime,content FROM product_images WHERE digest=?",
                               (match[1],)).fetchone()
        if not image:
            return self.send_error(404)
        mime, content = image
        size = len(content)
        requested = self.headers.get("Range")
        if requested and mime.startswith("video/"):
            bounds = re.fullmatch(r"bytes=(\d*)-(\d*)", requested)
            if not bounds or not any(bounds.groups()):
                return self.send_error(416)
            first, last = bounds.groups()
            start = int(first) if first else max(0, size - int(last))
            end = min(size-1, int(last)) if first and last else size-1
            if start > end:
                return self.send_error(416)
            content = content[start:end+1]
            self.send_response(206)
            self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        else:
            self.send_response(200)
        if mime.startswith("video/"):
            self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Type", mime)
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Content-Length", str(len(content)))
        self.end_headers()
        self.wfile.write(content)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header('Access-Control-Allow-Headers','Content-Type, Authorization')
        self.send_header('Access-Control-Allow-Methods','POST')
        self.end_headers()

    def reply(self,status,**data):
        body=json.dumps(data).encode()
        self.send_response(status)
        self.send_header('Content-Type','application/json')
        self.send_header('Content-Length',str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self):
        if self.headers.get('Origin') not in ORIGINS or self.headers.get_content_type() != 'application/json':
            return self.reply(403)
        try:
            size=int(self.headers.get('Content-Length',0))
            if not 0 < size <= 12000000:
                return self.reply(413)
            data=json.loads(self.rfile.read(size))
            if not isinstance(data,dict):
                return self.reply(400)
            with sqlite3.connect(DB, timeout=10) as db:
                db.execute('BEGIN IMMEDIATE')
                status, result=self.account(db,data)
            self.reply(status,**result)
        except (TypeError, ValueError, KeyError, AttributeError, IndexError, OverflowError):
            self.reply(400)

    def account(self,db,data):
        now=time.time()
        op=self.path
        db.execute('DELETE FROM sessions WHERE expires<=?',(now,))
        if op == '/api/catalog':
            return 200,marketplace.catalog(db)
        if op == '/api/local-buyer':
            # A random capability identifies this browser profile, never an email or shop.
            key = data['key']
            if not isinstance(key, str) or not re.fullmatch(r'[0-9a-f]{64}', key):
                return 400, {}
            buyer = 'local:' + hashlib.sha256(key.encode()).hexdigest()
            token = secrets.token_urlsafe(32)
            db.execute('INSERT INTO sessions VALUES(?,?,?)',
                       (hashlib.sha256(token.encode()).digest(), buyer, now+86400))
            return 200, dict(token=token)
        if op in ('/api/register', '/api/login'):
            email,password=data['email'],data['password']
            if len(email)>254 or not re.fullmatch(r'[^@\s]+@[^@\s]+',email) or not isinstance(password,str) or not 8<=len(password)<=1024:
                return 400,{}
            email=email.strip().lower()
            db.execute('DELETE FROM attempts WHERE at<?',(now-60,))
            if db.execute('SELECT count(*) FROM attempts WHERE email=?',(email,)).fetchone()[0]>=8:
                return 429,{}
            row=db.execute('SELECT salt, verifier, payload, revision FROM members WHERE email=?',(email,)).fetchone()
            salt=row[0] if row else secrets.token_bytes(16)
            verifier=hashlib.pbkdf2_hmac('sha256',password.encode(),salt,600000)
            if op=='/api/register':
                if row:
                    return 409,{}
                payload=data['payload']
                if not isinstance(payload,str):
                    return 400,{}
                db.execute('INSERT INTO members VALUES(?,?,?,?,1)',(email,salt,verifier,payload))
                revision=1
                if data.get('buyerToken') and 'shop' not in data:
                    digest = hashlib.sha256(data['buyerToken'].encode()).digest()
                    old = db.execute('SELECT email FROM sessions WHERE token=?', (digest,)).fetchone()
                    if not old or not old[0].startswith('local:'):
                        raise ValueError()
                    db.execute('UPDATE sales SET buyer=? WHERE buyer=?', (email, old[0]))
                    db.execute('DELETE FROM sessions WHERE email=?', (old[0],))
                if 'shop' in data:
                    shop=data['shop']
                    name,desc=shop['name'].strip(),shop['description'].strip()
                    if not (0<len(name)<=100 and 0<len(desc)<=500):
                        raise ValueError()
                    cursor = db.execute('INSERT INTO shops(owner,name,description) VALUES(?,?,?)',(email,name,desc))
                    if shop.get('phone'):
                        phone = shop['phone']
                        if not isinstance(phone,str) or not re.fullmatch(r'[0-9]{10}', phone):
                            raise ValueError()
                        db.execute("INSERT INTO shop_public VALUES(?,NULL,?,'')", (cursor.lastrowid,phone))
            else:
                if not row or not hmac.compare_digest(verifier,row[1]):
                    db.execute('INSERT INTO attempts VALUES(?,?)',(email,now))
                    return 401,{}
                payload,revision=row[2:]
            token=secrets.token_urlsafe(32)
            db.execute('INSERT INTO sessions VALUES(?,?,?)',(hashlib.sha256(token.encode()).digest(),email,now+86400))
            return 200,dict(shopId=marketplace.shop_for(db,email),token=token,payload=payload,revision=revision)
        token=hashlib.sha256(self.headers.get('Authorization','').removeprefix('Bearer ').encode()).digest()
        session=db.execute('SELECT email FROM sessions WHERE token=?',(token,)).fetchone()
        if not session:
            return 401,{}
        email=session[0]
        if email.startswith('local:'):
            if op == '/api/local-sale':
                marketplace.save_sales(db, email, data['sales'])
                return 200, {}
            if op not in ('/api/sales', '/api/logout', '/api/delete'):
                return 403, {}
        if op=='/api/session':
            row=db.execute('SELECT payload,revision FROM members WHERE email=?',(email,)).fetchone()
            if not row:
                return 401,{}
            return 200,dict(payload=row[0],revision=row[1],shopId=marketplace.shop_for(db,email))
        if op=='/api/save':
            if not isinstance(data['payload'],str):
                return 400,{}
            changed=db.execute('UPDATE members SET payload=?, revision=revision+1 WHERE email=? AND revision=?',(data['payload'],email,data['revision']))
            if not changed.rowcount:
                return 409,{}
            if 'shopUpdate' in data:
                marketplace.update_shop(db, email, data['shopUpdate'])
            if data.get('sales'):
                if marketplace.shop_for(db,email):
                    raise ValueError()
                marketplace.save_sales(db,email,data['sales'])
        elif op=='/api/logout':
            db.execute('DELETE FROM sessions WHERE token=?',(token,))
        elif op=='/api/delete':
            if marketplace.shop_for(db,email):
                return 403,{}
            db.execute('DELETE FROM sales WHERE buyer=?',(email,))
            db.execute('DELETE FROM members WHERE email=?',(email,))
            db.execute('DELETE FROM sessions WHERE email=?',(email,))
        else:
            return marketplace.market(db,email,op,data)
        return 200,{}

if __name__=='__main__':
    os.chdir(ROOT)
    server=ThreadingHTTPServer(('127.0.0.1',PORT),Site)
    print(f'KasetMall http://127.0.0.1:{PORT}',flush=True)
    server.serve_forever()
