import { app } from "../../shared/js/context.js";
import { shopEditor } from "./shop-editor.js";

function el(tag, cls = "", value) {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (value != null) node.textContent = value;
  return node;
}
function button(title, cls, click) {
  const b = el("button", cls, title);
  b.type = "button";
  b.addEventListener("click", click);
  return b;
}
function row(label, value, cls = "between") {
  const line = el("div", cls);
  line.append(el("span", "", label), el("b", "", value));
  return line;
}
const tabs = ["ทั้งหมด", "รอชำระ", "รอจัดส่ง", "กำลังจัดส่ง", "สำเร็จ", "ยกเลิก", "คืนสินค้า"];
function status(o) {
  if (o.returned) return 5;
  return [1, 2, 3, 3, 4, 4][o.stage];
}
function destination(o) {
  const parts = o.address.split("·").map((s) => s.trim());
  const block = el("div", "destination");
  for (const line of [
    parts[0],
    parts[1],
    parts.slice(2, 4).filter(Boolean).join(" "),
    parts.slice(4, 8).filter(Boolean).join(" "),
    ...parts.slice(8),
  ]) {
    if (line) block.append(el("div", "", line));
  }
  return block;
}
function printLabel(o, shop) {
  const label = el("section", "parcel-print");
  label.append(
    el("h3", "", "ผู้ส่ง"),
    el("b", "", shop.name),
    el("div", "", app.s.phone),
    el("div", "", app.s.shopAddress),
    el("h2", "", "ผู้รับ"),
    destination(o),
    el("p", "", "#" + app.orderRef(o)),
  );
  if (o.trackingNumber) label.append(el("b", "", o.carrier + " " + o.trackingNumber));
  document.body.append(label);
  window.addEventListener("afterprint", () => label.remove(), { once: true });
  window.print();
}
function orderCard(o, shop) {
  const card = el("div", "order-box seller-order");
  const header = el("div", "store-group-head");
  header.append(el("b", "", "#" + app.orderRef(o)), el("span", "seller-label", tabs[status(o)]));
  card.append(el("h2", "shipping-title", "รายละเอียดการจัดส่ง"), header, el("p", "shop-muted", "สั่งเมื่อ " + orderTime(o)));
  const address = el("section", "shipping-address");
  address.append(el("h3", "", "ที่อยู่ผู้รับ"), destination(o));
  card.append(address);
  const products = el("section", "shipping-products");
  products.append(el("h3", "", "สินค้าที่ต้องจัดส่ง"));
  card.append(products);
  if (o.customerName) card.append(el("p", "customer", "ลูกค้า " + o.customerName));
  for (const p of o.items) products.append(row(p.name + " × " + p.q, app.money(p.price * p.q)));
  const totals = el("div", "seller-totals");
  const base = o.base ?? app.total(o.items);
  totals.append(
    row("ค่าสินค้า", app.money(base)),
    row("ค่าส่ง", o.fee == null ? "ไม่มีข้อมูล" : app.money(o.fee)),
    row(
      "ส่วนลด",
      o.discount == null ? "ไม่มีข้อมูล" : (o.discount ? "−" : "") + app.money(o.discount),
    ),
    row("ยอดรวมสุทธิ", app.money(o.sum)),
  );
  products.append(totals);
  if (o.returned || o.stage === 0) return card;
  if (o.trackingNumber) {
    const tracking = el("section", "shipping-tracking");
    tracking.append(el("h3", "", "ข้อมูลพัสดุ"), row("บริษัทขนส่ง", o.carrier), row("เลขพัสดุ", o.trackingNumber));
    card.append(tracking);
  }
  const actions = el("div", "parcel-actions");
  actions.append(button("พิมพ์ใบปะหน้าพัสดุ", "soft", () => printLabel(o, shop)));
  if (o.stage === 1) {
    const form = el("form");
    form.dataset.form = "seller-ship";
    form.dataset.id = o.id;
    form.hidden = true;
    const fields = el("div", "seller-grid");
    for (const [name, title] of [
      ["carrier", "บริษัทขนส่ง"],
      ["tracking", "เลขพัสดุ"],
    ]) {
      const label = el("label", "", title);
      const field = el("input");
      field.name = name;
      field.required = true;
      field.autocomplete = "off";
      field.placeholder = name === "carrier" ? "เช่น ไปรษณีย์ไทย หรือ Flash Express" : "กรอกเลขพัสดุจากบริษัทขนส่ง";
      field.pattern = ".*\\S.*";
      label.append(field);
      fields.append(label);
    }
    const submit = el("button", "cta", "ยืนยันการจัดส่ง");
    submit.type = "submit";
    form.append(el("h3", "", "แจ้งจัดส่งสินค้า"), el("p", "shop-muted", "กรอกข้อมูลตามใบรับพัสดุ เพื่อให้ลูกค้าติดตามการจัดส่งได้"), fields, submit);
    const toggle = button("จัดส่ง", "cta", () => {
      form.hidden = !form.hidden;
      toggle.textContent = form.hidden ? "จัดส่ง" : "ยกเลิกการกรอก";
      toggle.setAttribute("aria-expanded", String(!form.hidden));
      if (!form.hidden) form.elements.carrier.focus();
    });
    toggle.setAttribute("aria-expanded", "false");
    actions.append(toggle);
    card.append(actions, form);
  } else card.append(actions);
  return card;
}
function compactOrder(o, shop, dialog) {
  const entry = el("div", "sale-row");
  const ref = el("span", "sale-ref");
  ref.append(el("b", "", "#" + app.orderRef(o)), el("span", "sale-meta", orderTime(o)));
  const customer = el("span", "sale-customer");
  const name = o.customerName || o.address.split("·")[0];
  const count = o.items.reduce((n, p) => n + p.q, 0);
  customer.append(el("b", "", name), el("span", "sale-meta", count + " ชิ้น · " + o.items[0]?.name));
  const badge = el("span", "seller-label", tabs[status(o)]);
  badge.dataset.stage = status(o);
  function open(ship) {
    const close = button("×", "sale-close", () => dialog.close());
    close.setAttribute("aria-label", "ปิดรายละเอียด");
    const card = orderCard(o, shop);
    dialog.replaceChildren(close, card);
    dialog.showModal();
    dialog.scrollTop = 0;
    if (ship) card.querySelector(".parcel-actions .cta").click();
  }
  const main = button("", "sale-main", () => open(false));
  main.append(ref, customer, badge, el("strong", "sale-total", app.money(o.sum)));
  const ship = status(o) === 2;
  entry.append(
    main,
    button(ship ? "จัดส่ง" : "รายละเอียด", ship ? "cta" : "soft", () => open(ship)),
  );
  return entry;
}

function pageBar(page, pages, change) {
  const bar = el("div", "sale-pages");
  bar.setAttribute("role", "group");
  bar.setAttribute("aria-label", "หน้าคำสั่งซื้อ");
  function add(label, target, description) {
    const b = button(label, "", () => change(target));
    b.setAttribute("aria-label", description);
    b.disabled = target < 1 || target > pages;
    if (target === page) b.setAttribute("aria-current", "page");
    bar.append(b);
  }
  add("‹", page - 1, "หน้าก่อนหน้า");
  const start = Math.max(1, Math.min(page - 1, pages - 2));
  let last = 0;
  for (const i of new Set([
    1,
    start,
    Math.min(start + 1, pages),
    Math.min(start + 2, pages),
    pages,
  ])) {
    if (i - last > 1) bar.append(el("span", "", "…"));
    add(i, i, "หน้า " + i);
    last = i;
  }
  add("›", page + 1, "หน้าถัดไป");
  return bar;
}
function orderList(account, shop) {
  const dialog = el("dialog", "sale-dialog");
  dialog.setAttribute("aria-label", "รายละเอียดคำสั่งซื้อ");
  dialog.addEventListener("close", () => dialog.replaceChildren());
  const limit = 8;
  account.orderPage ??= 1;
  const info = el("div", "sale-info");
  info.setAttribute("aria-live", "polite");
  const pager = el("div");
  const sort = el("select");
  sort.setAttribute("aria-label", "เรียงคำสั่งซื้อ");
  sort.append(new Option("ใหม่สุดก่อน", "new"), new Option("เก่าสุดก่อน", "old"));
  sort.value = account.orderSort || "new";
  sort.addEventListener("change", () => {
    account.orderSort = sort.value;
    reset();
  });
  const controls = el("div", "sale-controls");
  const orders = account.sales || [];
  const section = el("section", "order-box seller-list");
  const search = el("input");
  search.type = "search";
  search.placeholder = "ค้นหาออเดอร์ ลูกค้า สินค้า หรือเลขพัสดุ";
  search.setAttribute("aria-label", search.placeholder);
  search.value = account.query || "";
  const filters = el("div", "order-tabs");
  filters.setAttribute("role", "group");
  filters.setAttribute("aria-label", "กรองสถานะคำสั่งซื้อ");
  const list = el("div");
  const heading = el("div", "sale-heading");
  for (const title of ["เลขคำสั่งซื้อ", "ลูกค้าและสินค้า", "สถานะ", "ยอดสุทธิ", "จัดการ"]) {
    heading.append(el("span", "", title));
  }
  const entries = orders.map((o) => ({
    o,
    status: status(o),
    key: [
      app.orderRef(o),
      o.trackingNumber,
      o.customerName,
      o.address.split("·")[0],
      ...o.items.map((p) => p.name),
    ]
      .join(" ")
      .toLowerCase(),
  }));
  account.tab ??= 0;
  const buttons = tabs.map((name, i) =>
    button(name, "", () => {
      account.tab = i;
      reset();
    }),
  );
  filters.append(...buttons);
  function draw() {
    account.query = search.value;
    const term = search.value.toLowerCase().trim().replace(/^#/, "");
    const matches = entries.filter((e) => e.key.includes(term));
    buttons.forEach((b, i) => {
      b.textContent = tabs[i] + " (" + matches.filter((e) => !i || e.status === i).length + ")";
      b.setAttribute("aria-pressed", String(account.tab === i));
    });
    const shown = matches.filter((e) => !account.tab || e.status === account.tab);
    if (sort.value === "old") shown.reverse();
    const pages = Math.ceil(shown.length / limit);
    const page = (account.orderPage = Math.max(1, Math.min(account.orderPage, pages)));
    const start = (page - 1) * limit;
    info.textContent = shown.length
      ? "แสดง " +
        (start + 1) +
        "–" +
        Math.min(start + limit, shown.length) +
        " จาก " +
        shown.length +
        " รายการ"
      : "0 รายการ";
    list.className = "sale-list";
    heading.hidden = !shown.length;
    list.replaceChildren(
      heading,
      ...shown.slice(start, start + limit).map((e) => compactOrder(e.o, shop, dialog)),
    );
    pager.replaceChildren();
    if (pages > 1)
      pager.append(
        pageBar(page, pages, (next) => {
          account.orderPage = next;
          draw();
          info.scrollIntoView({ block: "start", behavior: "instant" });
          pager.querySelector("[aria-current]")?.focus({ preventScroll: true });
        }),
      );
    if (!shown.length)
      list.append(
        el(
          "p",
          "order-box",
          account.tab === 6 ? "ยังไม่มีระบบรับคืนสินค้าหลังจัดส่ง" : "ไม่พบคำสั่งซื้อ",
        ),
      );
  }
  function reset() {
    account.orderPage = 1;
    draw();
  }
  search.addEventListener("input", reset);
  controls.append(search, sort);
  section.append(el("h3", "", "คำสั่งซื้อ"), controls, filters, info, list, pager, dialog);
  section.setFilter = (tab, query) => {
    account.tab = tab;
    search.value = query;
    reset();
  };
  draw();
  return section;
}
export function register() {
  app.sellerCenter = () => {
    const account = app.member;
    const shop = app.localShops.find((s) => s.id === account.shopId);
    const products = app.products.filter((p) => p.shopId === account.shopId);
    const sales = account.sales || [];
    const root = el("div");
    const bar = el("div", "seller-toolbar");
    const identity = el("div", "seller-store-text");
    identity.append(el("span", "", "ศูนย์ผู้ขาย · " + shop.code), el("h2", "", shop.name));
    const logout = el("button", "soft", "ออกจากระบบ");
    logout.dataset.do = "logout";
    const brand = el("div", "seller-store-brand");
    const logo = el("div", "seller-store-logo");
    if (shop.logoId) {
      const image = el("img");
      image.src = app.accountBase + "/api/product-image/" + shop.logoId;
      image.alt = "โลโก้ " + shop.name;
      logo.append(image);
    } else logo.textContent = shop.name.slice(0, 1);
    brand.append(logo, identity);
    bar.append(brand, logout);
    identity.append(el("p", "shop-muted", shop.description));
    root.append(bar, ...dashboard(account, shop, products, sales));
    // Keep unfinished edits (including file selections) when new orders arrive.
    for (const old of app.main.querySelectorAll(".inventory-editor[open] form")) {
      const current = Array.from(root.querySelectorAll(".inventory-editor form")).find(
        (form) => form.dataset.id === old.dataset.id,
      );
      if (!current) continue;
      if (old.elements.stock.value === old.dataset.initialStock) {
        old.elements.stock.value = current.elements.stock.value;
        old.dataset.initialStock = current.dataset.initialStock;
      }
      current.closest("details").open = true;
      current.replaceWith(old);
    }
    const oldShopForm = app.main.querySelector('.shop-editor[open] form');
    const newShopForm = root.querySelector('.shop-editor form');
    if (oldShopForm && newShopForm) {
      newShopForm.closest('details').open = true;
      newShopForm.replaceWith(oldShopForm);
    }
    return root;
  };
}
function productEditor(p) {
  const number = (key, label, min, max) =>
    app.field(key, label, "", "number", `required min="${min}" max="${max}"`);
  const template = document.createElement("template");
  template.innerHTML = `<details class="inventory-editor">
    <summary></summary>
    <form data-form="seller-product">
      <section class="product-photo">
        <div class="media-tools">
          <b>รูปและวิดีโอสินค้า</b>
          <button type="button" class="photo-picker">+ เพิ่มรูป / วิดีโอ</button><input class="media-file-input" type="file" multiple accept="image/jpeg,image/png,image/webp,video/mp4,video/webm" hidden>
        </div>
        <p class="media-hint">สูงสุด 6 รูป JPG, PNG หรือ WebP ระบบย่อรูปให้อัตโนมัติ และวิดีโอ MP4 หรือ WebM 1 คลิป ไม่เกิน 5 MB</p>
        <div class="media-items"></div>
        <div role="alert"></div>
      </section>
      <div class="product-fields">
      <div class="seller-grid">
        ${app.field("name", "ชื่อสินค้า", "", "text", 'required maxlength="100"')}
        <label>หมวดสินค้า<select name="type" required>${app.categories.map((c) => `<option value="${c.id}" >${app.esc(c.name)}</option>`).join("")}</select></label>
        ${number("price", "ราคาต่อชิ้น (บาท)", 1, 10000000)}
        ${number("stock", "จำนวนคงเหลือ (ชิ้น)", 0, 1000000)}
      </div>
      ${app.field("description", "รายละเอียดสินค้า", "", "text", 'required maxlength="500"')}
        <div class="inventory-form-actions"><button class="cta">บันทึกสินค้า</button></div>
      </div>
    </form></details>`;
  const details = template.content.firstElementChild;
  const form = details.querySelector("form");
  const summary = details.querySelector("summary");
  setupMedia(form, p);
  if (p) {
    const remove = button("ลบสินค้า", "inventory-delete", async () => {
      const account = app.member;
      remove.disabled = true;
      try {
        const accepted = await app.mainPopup("ต้องการลบ “" + p.name + "” ออกจากร้านหรือไม่? คำสั่งซื้อเดิมจะยังคงอยู่", {
          title: "ลบสินค้า", confirmLabel: "ลบสินค้า",
        });
        if (!accepted || app.member !== account) return;
        const catalog = await app.accountRequest("delete-product", { id: p.id }, account.token);
        if (app.member !== account) return;
        await app.refreshMarket(catalog);
        details.open = false;
        app.render();
        app.toast("ลบสินค้าแล้ว");
      } catch (error) {
        app.toast(error.message);
      } finally {
        remove.disabled = false;
      }
    });
    const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("aria-hidden", "true");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", "M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7");
    icon.append(path);
    remove.prepend(icon);
    form.querySelector(".inventory-form-actions").prepend(remove);
    form.dataset.id = p.id;
    form.dataset.initialStock = p.stock;
    for (const name of ["name", "description", "price", "stock", "type"])
      form.elements[name].value = p[name];

    const img = el("img", "thumb");
    img.src = p.image;
    img.alt = "";
    const info = el("span", "inventory-name");
    info.append(el("b", "", p.name), el("span", "", app.cat(p.type).name));
    const price = el("span", "inventory-price");
    price.append(el("small", "", "ราคาต่อชิ้น"), el("b", "", app.money(p.price)));
    const stock = el("span", "inventory-stock");
    const label = el("span", "inventory-status", stockGroup(p));
    label.dataset.stock = p.stock === 0 ? "empty" : p.stock <= lowLimit ? "low" : "ready";
    stock.append(el("b", "", p.stock + " ชิ้น"), label);
    summary.append(img, info, price, stock, el("em", "", "แก้ไข"));
  } else {
    details.classList.add("inventory-create");
    summary.textContent = "+ เพิ่มสินค้าใหม่";
  }
  return details;
}

const mediaForms = new WeakMap();

async function readMedia(file) {
  if (file.type.startsWith("image/")) {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type))
      throw Error("รองรับรูป JPG, PNG และ WebP");
    const source = URL.createObjectURL(file);
    let url;
    try {
      const original = new Image();
      original.src = source;
      await original.decode();
      const scale = Math.min(1, 1600 / Math.max(original.width, original.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(original.width * scale));
      canvas.height = Math.max(1, Math.round(original.height * scale));
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(original, 0, 0, canvas.width, canvas.height);
      let quality = .9;
      do {
        url = canvas.toDataURL("image/jpeg", quality);
        quality -= .1;
      } while (url.length > 790000 && quality >= .2);
      if (url.length > 790000) throw Error("รูปมีรายละเอียดมากเกินไป กรุณาลดขนาดรูป");
    } finally {
      URL.revokeObjectURL(source);
    }
    const image = new Image();
    image.src = url;
    await image.decode();
    return url;
  }
  if (!["video/mp4", "video/webm"].includes(file.type) || file.size > 5000000)
    throw Error("เลือกวิดีโอ MP4 หรือ WebM ไม่เกิน 5 MB");
  const url = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
  await new Promise((resolve, reject) => {
    const video = document.createElement("video");
    const timer = setTimeout(() => { video.removeAttribute("src"); video.load(); reject(Error("อ่านวิดีโอไม่สำเร็จ กรุณาลองไฟล์ MP4 หรือ WebM อื่น")); }, 15000);
    video.onloadedmetadata = () => { clearTimeout(timer); resolve(); };
    video.onerror = () => { clearTimeout(timer); reject(Error("เบราว์เซอร์ไม่รองรับวิดีโอนี้")); };
    video.src = url;
  });
  return url;
}

function setupMedia(form, product) {
  const photos = [...(product?.photos ?? (product?.photoId ? [product.photoId] : []))];
  const state = { photos, video: product?.videoId || "", changed: false };
  mediaForms.set(form, state);
  const picker = form.querySelector('[type="file"]');
  const choose = form.querySelector(".photo-picker");
  choose.addEventListener("click", () => picker.click());
  const list = form.querySelector(".media-items");
  const alert = form.querySelector("[role=alert]");
  const submit = form.querySelector(".cta");
  function change() {
    state.changed = true;
    alert.textContent = "";
    draw();
  }
  function draw() {
    list.replaceChildren();
    function tile(key, index, video = false) {
      const card = el("div", "media-tile");
      const preview = el(video ? "video" : "img");
      preview.src = key.startsWith("data:") ? key : app.accountBase + "/api/product-image/" + key;
      if (video) {
        preview.controls = true;
        preview.preload = "metadata";
        preview.playsInline = true;
      } else preview.alt = "ตัวอย่างรูปสินค้า";
      card.append(preview);
      if (index > 0) {
        card.append(button("ตั้งเป็นปก", "media-cover", () => {
          photos.unshift(...photos.splice(index, 1));
          change();
        }));
      } else card.append(el("span", "", video ? "วิดีโอ" : "รูปปก"));
      if (key) {
        const remove = button("×", "media-remove", () => {
          if (video) state.video = "";
          else photos.splice(index, 1);
          change();
        });
        remove.setAttribute("aria-label", video ? "ลบวิดีโอ" : "ลบรูปที่ " + (index + 1));
        card.append(remove);
      }
      list.append(card);
    }
    if (!photos.length && !state.video) {
      const empty = button("", "media-empty", () => picker.click());
      empty.append(el("span", "media-empty-symbol", "+"), el("b", "", "เพิ่มรูปหรือวิดีโอสินค้า"), el("span", "", "เลือกไฟล์เพื่อแสดงตัวอย่าง"));
      list.append(empty);
    }
    photos.forEach((key, i) => tile(key, i));
    if (state.video) tile(state.video, 0, true);
  }
  picker.addEventListener("change", async () => {
    const files = [...picker.files];
    if (!files.length) return;
    choose.disabled = picker.disabled = submit.disabled = true;
    alert.textContent = "กำลังเตรียมไฟล์…";
    list.inert = true;
    try {
      const failures = [];
      for (const file of files) {
        try {
          const video = file.type.startsWith("video/");
          if (video && state.video) throw Error("เพิ่มวิดีโอได้ 1 คลิป กรุณาลบคลิปเดิมก่อน");
          if (!video && photos.length >= 6) throw Error("เพิ่มรูปได้สูงสุด 6 รูป");
          const url = await readMedia(file);
          if (video) state.video = url;
          else photos.push(url);
          state.changed = true;
        } catch (error) {
          failures.push(file.name + " — " + (error.message || "อ่านไฟล์ไม่ได้"));
        }
      }
      draw();
      alert.textContent = failures.join("\n");
    } catch (error) {
      alert.textContent = error.message || "เปิดไฟล์ไม่ได้ กรุณาเลือกไฟล์ใหม่";
    } finally {
      picker.value = "";
      choose.disabled = picker.disabled = submit.disabled = false;
      list.inert = false;
    }
  });
  draw();
}

export function installSellerActions() {
  document.addEventListener(
    "submit",
    async (event) => {
      const f = event.target;
      const action = f.dataset.form;
      if (!["seller-product", "seller-ship"].includes(action)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      const member = app.member;
      if (!member?.shopId || app.route !== "seller") return;
      const button = f.querySelector("button:not([type=button])");
      if (button.disabled) return;
      button.disabled = true;
      try {
        const data = { ...Object.fromEntries(new FormData(f)), id: f.dataset.id };
        if (action === "seller-product") {
          const media = mediaForms.get(f);
          if (media.changed) {
            data.photos = media.photos;
            data.video = media.video;
          }
          const catalog = await app.accountRequest("product", data, member.token);
          await app.refreshMarket(catalog);
          f.closest("details").open = false;
          member.stockGroup = "ทั้งหมด";
          member.productQuery = "";
        } else {
          data.stage = 1;
          await app.accountRequest("ship", data, member.token);
          await app.syncSales();
          f.closest("dialog")?.close();
        }
        if (app.member === member) {
          app.render();
          app.toast(action === "seller-product" ? "บันทึกสินค้าแล้ว" : "อัปเดตการจัดส่งแล้ว");
        }
      } catch (error) {
        app.toast(error.message);
      } finally {
        button.disabled = false;
      }
    },
    true,
  );
}
const lowLimit = 5;
const stockGroup = (p) => (p.stock === 0 ? "หมด" : p.stock <= lowLimit ? "ใกล้หมด" : "พร้อมขาย");
function inventoryPanel(products, account) {
  const panel = el("section", "order-box inventory");
  const search = el("input");
  search.type = "search";
  search.placeholder = "ค้นหาชื่อสินค้าหรือหมวดหมู่";
  search.setAttribute("aria-label", search.placeholder);
  search.value = account.productQuery || "";
  const controls = el("div", "order-tabs");
  const add = productEditor();
  const editors = products.map((p) => ({ p, editor: productEditor(p) }));
  const groups = ["ทั้งหมด", "พร้อมขาย", "ใกล้หมด", "หมด"];
  const filters = groups.map((group) =>
    button(group, "", () => {
      account.stockGroup = group;
      draw();
    }),
  );
  controls.append(...filters);
  const empty = el("p", "inventory-empty");
  const count = el("p", "inventory-count");
  count.setAttribute("aria-live", "polite");
  function draw() {
    account.productQuery = search.value;
    const term = search.value.trim().toLowerCase();
    const matches = editors.filter(({ p }) =>
      (p.name + " " + p.subcategory).toLowerCase().includes(term),
    );
    const current = account.stockGroup || "ทั้งหมด";
    groups.forEach((group, i) => {
      filters[i].textContent =
        group +
        " (" +
        matches.filter(({ p }) => group === "ทั้งหมด" || stockGroup(p) === group).length +
        ")";
      filters[i].setAttribute("aria-pressed", String(group === current));
    });
    let shown = 0;
    for (const entry of editors) {
      const { p, editor } = entry;
      editor.hidden =
        !matches.includes(entry) || (current !== "ทั้งหมด" && stockGroup(p) !== current);
      if (!editor.hidden) shown++;
    }
    count.textContent = "แสดง " + shown + " จาก " + products.length + " รายการ";
    empty.hidden = !!shown;
    empty.textContent = products.length
      ? "ไม่พบสินค้าตามที่เลือก"
      : "เริ่มขายโดยเพิ่มสินค้าชิ้นแรกของคุณ";
  }
  search.setAttribute("aria-label", "ค้นหาสินค้าในร้าน");
  search.addEventListener("input", draw);
  const heading = el("div", "inventory-heading");
  heading.append(el("h3", "", "จัดการสินค้า"), el("span", "", products.length + " รายการในร้าน"));
  panel.append(
    heading,
    add,
    search,
    controls,
    el("p", "shop-muted", "พร้อมขายมากกว่า 5 ชิ้น · ใกล้หมด 1–5 ชิ้น · หมด 0 ชิ้น"),
    count,
    ...editors.map((e) => e.editor),
    empty,
  );
  draw();
  return {
    panel,
    add,
    filter(group) {
      account.stockGroup = group;
      search.value = "";
      draw();
    },
  };
}
function shopPanel(shop) {
  const panel = el("section", "order-box shop-details");
  panel.append(el("h3", "", "ข้อมูลร้านค้า"), el("p", "shop-muted", shop.description));
  for (const [key, value] of [
    ["รหัสร้าน", shop.code],
    ["ชื่อร้าน", shop.name],
    ["ผู้ติดต่อ", app.s.name],
    ["เบอร์โทรศัพท์", app.s.phone],
    ["อีเมล", app.s.email],
    ["ที่อยู่ผู้ส่ง", app.s.shopAddress],
  ]) {
    panel.append(row(key, value || "ยังไม่ได้ระบุ", "shop-line"));
  }
  panel.append(shopEditor(shop));
  const profile = app.s.sellerProfile;
  if (profile) {
    panel.append(el("h4", "", "ข้อมูลผู้ประกอบการ"));
    for (const [title, value] of [
      ["ประเภทผู้ขาย", profile.type === "company" ? "นิติบุคคล" : "บุคคลธรรมดา"],
      ["ชื่อผู้ประกอบการ", profile.legalName],
      ["เลขทะเบียนนิติบุคคล", profile.businessNumber || "ไม่ได้ระบุ"],
      ["สถานะยืนยันตัวตน", profile.verification === "pending_review" ? "รอตรวจสอบ" : "ยังไม่ได้ตรวจสอบ"],
      ["เอกสารที่แนบ", profile.documents.length ? profile.documents.map(d => d.name).join(", ") : "ยังไม่มีเอกสาร"],
    ]) panel.append(row(title, value, "shop-line"));
    panel.append(el("p", "shop-muted", "ข้อมูลและเอกสารส่วนนี้แสดงเฉพาะเจ้าของบัญชี ยังไม่มีการตรวจเอกสารหรือโอนเงินอัตโนมัติ"));
  }
  const url = app.navigation.toURL("store/" + shop.id).href;
  const field = el("input");
  field.readOnly = true;
  field.value = url;
  field.setAttribute("aria-label", "ลิงก์หน้าร้าน");
  panel.append(
    el("h4", "", "ลิงก์หน้าร้านสำหรับลูกค้า"),
    field,
    button("คัดลอกลิงก์ร้านค้า", "soft", async () => {
      try {
        await navigator.clipboard.writeText(url);
        app.toast("คัดลอกลิงก์แล้ว");
      } catch {
        field.select();
        app.toast("เลือกลิงก์แล้ว กดคัดลอกได้เลย");
      }
    }),
  );
  return panel;
}
function dashboard(account, shop, products, sales) {
  const nav = el("div", "seller-nav");
  nav.setAttribute("role", "group");
  nav.setAttribute("aria-label", "เมนูศูนย์ผู้ขาย");
  const overview = el("section", "seller-overview");
  const inventory = inventoryPanel(products, account);
  const orders = orderList(account, shop);
  const panels = [overview, orders, inventory.panel, shopPanel(shop)];
  const buttons = ["ภาพรวม", "คำสั่งซื้อ", "จัดการสินค้า", "ข้อมูลร้าน"].map((label, i) =>
    button(label, "", () => show(i)),
  );
  nav.append(...buttons);
  function show(i) {
    account.section = i;
    sessionStorage.setItem("kasetmall.seller.section", String(i));
    panels.forEach((panel, j) => {
      panel.hidden = i !== j;
      buttons[j].setAttribute("aria-pressed", String(i === j));
    });
  }
  function goOrders(tab, query = "") {
    orders.setFilter(tab, query);
    show(1);
  }
  function goStock(group) {
    inventory.filter(group);
    show(2);
  }
  function addItem() {
    goStock("ทั้งหมด");
    inventory.add.open = true;
    inventory.add.querySelector('[name="name"]').focus();
  }
  const paid = sales.filter((o) => [2, 3, 4].includes(status(o)));
  const waiting = sales.filter((o) => status(o) === 2);
  const low = products.filter((p) => p.stock <= lowLimit).sort((a, b) => a.stock - b.stock);
  const stats = el("div", "seller-stats");
  const total = paid.reduce((sum, o) => sum + o.sum, 0);
  const quantities = new Map();
  let units = 0;
  for (const order of paid) {
    for (const item of order.items) {
      units += item.q;
      const product = quantities.get(item.id) || { name: item.name, count: 0 };
      product.count += item.q;
      quantities.set(item.id, product);
    }
  }
  const title = el("div", "overview-heading");
  title.append(el("h3", "", "ภาพรวมร้านค้า"), el("span", "", "ข้อมูลสะสมทั้งหมด"));
  for (const [label, value, sub] of [
    ["ยอดชำระสะสม", app.money(total), "รวมค่าส่ง หักส่วนลดแล้ว"],
    ["ชำระแล้ว", paid.length, "จาก " + sales.length + " คำสั่งซื้อ"],
    ["เฉลี่ยต่อคำสั่งซื้อ", paid.length ? app.money(Math.round(total / paid.length)) : "—", "เฉพาะรายการที่ชำระแล้ว"],
    ["จำนวนที่ขายได้", units + " ชิ้น", quantities.size + " รายการสินค้า"],
  ]) {
    const tile = el("div");
    tile.append(el("span", "", label), el("strong", "", value), el("span", "stat-note", sub));
    stats.append(tile);
  }
  const stages = el("section", "order-box overview-stages");
  const stageHead = el("div", "between");
  stageHead.append(el("h3", "", "สถานะคำสั่งซื้อ"), button("ทั้งหมด " + sales.length + " รายการ", "soft", () => goOrders(0)));
  const counts = el("div", "stage-counts");
  const totals = Array(tabs.length).fill(0);
  for (const order of sales) totals[status(order)]++;
  for (let i = 1; i < tabs.length; i++) {
    const link = button("", "", () => goOrders(i));
    link.append(el("span", "", tabs[i]), el("strong", "", totals[i]));
    counts.append(link);
  }
  stages.append(stageHead, counts);
  const queue = el("section", "order-box");
  const head = el("div", "between");
  head.append(
    el("h3", "", "คิวจัดส่ง · " + waiting.length),
    button("ดูที่รอจัดส่ง", "soft", () => goOrders(2)),
  );
  queue.append(head);
  if (waiting.length) queue.append(el("p", "shop-muted", "แสดงสูงสุด 5 คำสั่งซื้อ เรียงจากเก่าสุด"));
  for (const o of waiting
    .slice()
    .sort((a, b) => a.id - b.id)
    .slice(0, 5)) {
    const entry = button("", "shop-entry", () => goOrders(2, app.orderRef(o)));
    const info = el("span");
    info.append(
      el("b", "", "#" + app.orderRef(o)),
      el("span", "stat-note", o.address.split("·")[0].trim() + " · " + orderTime(o)),
    );
    entry.append(info, el("strong", "", app.money(o.sum)));
    queue.append(entry);
  }
  if (!waiting.length) queue.append(el("p", "shop-muted", "ไม่มีคำสั่งซื้อที่รอจัดส่ง"));
  const stock = el("section", "order-box");
  const stockHead = el("div", "between");
  stockHead.append(el("h3", "", "สต็อกสินค้า"), button("+ เพิ่มสินค้า", "soft", addItem));
  const stockCounts = el("div", "stock-counts");
  for (const group of ["พร้อมขาย", "ใกล้หมด", "หมด"]) {
    const link = button("", "", () => goStock(group));
    link.append(el("span", "", group), el("strong", "", products.filter((p) => stockGroup(p) === group).length));
    stockCounts.append(link);
  }
  stock.append(stockHead, stockCounts);
  if (low.length) stock.append(el("p", "shop-muted", "ควรเติม " + low.length + " รายการ · แสดงสูงสุด 5 รายการ"));
  for (const p of low.slice(0, 5)) {
    const entry = button("", "shop-entry", () => {
      goStock("ทั้งหมด");
      const editor = [...inventory.panel.querySelectorAll("form")].find(
        (f) => f.dataset.id === String(p.id),
      );
      editor.closest("details").open = true;
      editor.elements.stock.focus();
      editor.elements.stock.select();
    });
    const img = el("img", "thumb");
    img.src = p.image;
    img.alt = "";
    entry.append(
      img,
      el("span", "", p.name),
      el("strong", "", p.stock ? "เหลือ " + p.stock + " ชิ้น" : "หมด"),
    );
    stock.append(entry);
  }
  if (!low.length)
    stock.append(
      el(
        "p",
        "shop-muted",
        products.length
          ? "สินค้าทุกรายการเหลือมากกว่า 5 ชิ้น"
          : "เพิ่มสินค้าเพื่อเปิดขายในร้านของคุณ",
      ),
    );
  stock.append(
    button("จัดการสินค้า " + products.length + " รายการ", "soft", () => goStock("ทั้งหมด")),
  );
  const columns = el("div", "seller-columns");
  const breakdown = el("section", "order-box overview-breakdown");
  breakdown.append(el("h3", "", "รายละเอียดยอดชำระ"));
  const sumField = (key) => {
    if (key !== "base" && paid.some((o) => o[key] == null)) return "ไม่มีข้อมูล";
    const amount = paid.reduce((sum, order) => sum + (order[key] ?? app.total(order.items)), 0);
    return (key === "discount" && amount ? "−" : "") + app.money(amount);
  };
  for (const [label, value] of [
    ["ค่าสินค้า", sumField("base")],
    ["ค่าจัดส่ง", sumField("fee")],
    ["ส่วนลด", sumField("discount")],
    ["ยอดชำระสุทธิ", app.money(total)],
  ]) breakdown.append(row(label, value));
  const ranking = el("section", "order-box overview-ranking");
  ranking.append(el("h3", "", "สินค้าขายดี 5 อันดับแรก"));
  const best = [...quantities.values()].sort((a, b) => b.count - a.count).slice(0, 5);
  best.forEach((item, i) => ranking.append(row((i + 1) + ". " + item.name, item.count + " ชิ้น")));
  if (!best.length) ranking.append(el("p", "shop-muted", "ยังไม่มีสินค้าที่ชำระเงินแล้ว"));
  columns.append(queue, stock, ranking, breakdown);
  overview.append(title, stats, stages, columns);
  show(account.section ?? 0);
  return [nav, ...panels];
}
function orderTime(o) {
  return new Date(o.timestamps?.[0] || o.paymentId || o.id).toLocaleString("th-TH", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
