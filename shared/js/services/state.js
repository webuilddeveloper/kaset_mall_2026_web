import { app } from "../context.js";

export function register() {
  app.blank = function blank() {
    return {
      cart: {},
      skip: [],
      addresses: [],
      orders: [],
      coupons: [],
      notes: [],
      recent: [],

      reviews: [],
      days: 0,
    };
  };

  app.toast = function toast(t) {
    clearTimeout(app.timer);
    document.querySelector("output").textContent = t;
    app.timer = setTimeout(() => (document.querySelector("output").textContent = ""), 2600);
  };

  app.go = function go(r) {
    if (app.navigation.hash === "#" + r) app.render();
    else app.navigation.hash = r;
  };

  app.update = function update(msg) {
    app.save();
    app.render();
    if (msg) app.toast(msg);
  };

  app.link = function link(r, t, c = "soft") {
    return (
      '<a class="' +
      c +
      '" data-route="' +
      app.esc(r) +
      '" href="' +
      app.esc(app.navigation.toURL(r).href) +
      '">' +
      t +
      "</a>"
    );
  };

  app.btn = function btn(a, t, c = "cta", v = "") {
    return (
      '<button type="button" class="' +
      c +
      '" data-do="' +
      a +
      '" data-v="' +
      app.esc(v) +
      '">' +
      t +
      "</button>"
    );
  };

  app.field = function field(n, t, v = "", type = "text", more = "required") {
    return (
      "<label>" +
      t +
      '<input name="' +
      n +
      '" type="' +
      type +
      '" value="' +
      app.esc(v) +
      '" ' +
      more +
      "></label>"
    );
  };

  app.form = function form(n, body, t) {
    return '<form data-form="' + n + '">' + body + '<button class="cta">' + t + "</button></form>";
  };

  app.title = function title(t, r = "", l = "ดูทั้งหมด") {
    return (
      '<div class="between heading"><h2>' +
      t +
      "</h2>" +
      (r ? app.link(r, l + " " + app.icon("arrow-right"), "") : "") +
      "</div>"
    );
  };

  app.note = function note(t) {
    app.s.notes.unshift({ t, read: false, createdAt: Date.now() });
  };

  app.quote = function quote(items, fee, c) {
    const base = app.total(items),
      eligible =
        c &&
        base >= c.minimumOrderTotal &&
        (!c.eligibleKeywords.length ||
          items.some((p) =>
            c.eligibleKeywords.some((w) => (p.name + p.shopName + p.subcategory).includes(w)),
          ));
    const discount =
      eligible && c.discount === "ส่งฟรี"
        ? fee
        : eligible
          ? Math.min(
              base,
              c.discountType === "percent"
                ? Math.round((base * c.discountValue) / 100)
                : c.discountValue,
            )
          : 0;
    return { base, fee, discount, sum: base + fee - discount, eligible };
  };

  app.image = function image(p, cls = "") {
    return (
      '<img class="' +
      cls +
      '" loading="lazy" src="' +
      app.esc(p.image) +
      '" data-fallback="' +
      app.fallback(p) +
      '" alt="' +
      app.esc(p.name) +
      '">'
    );
  };
}

export function initializeSymbols() {
  app.symbols = {
    bell: "M4 17h16l-2-4V9a6 6 0 0 0-12 0v4z M10 20q2 3 4 0",
    cart3:
      "M2 3h3l3 12h11l3-9H6 M10 20a1 1 0 1 1-2 0a1 1 0 1 1 2 0 M20 20a1 1 0 1 1-2 0a1 1 0 1 1 2 0",
    "person-circle":
      "M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0 M15 9a3 3 0 1 1-6 0a3 3 0 1 1 6 0 M5 19q7-10 14 0",
    "arrow-right": "M3 12h18m-7-7 7 7-7 7",
    "arrow-up-right": "M5 19 19 5M6 5h13v13",
    "chevron-right": "M9 5l7 7-7 7",
    "file-text": "M5 2h10l4 4v16H5z M9 10h6M9 15h6",
    flower1: "M12 22V12Q1 13 2 3q10 0 10 9Q12 2 22 2q0 10-10 10",
    sunrise: "M2 18h20M6 15a6 6 0 0 1 12 0M12 2v3M3 6l2 2M21 6l-2 2",
    "ticket-perforated": "M2 5h20v5q-4 2 0 4v5H2v-5q4-2 0-4z M15 6v2m0 3v2m0 3v2",
  };
}

export function initializeProducts() {
  app.products = app.catalog.products;
  app.categories = app.catalog.categories;
  app.best = app.catalog.best;
}

export function initializeMain() {
  app.main = document.querySelector("#workspace");
}

export function initializePrefix() {
  app.prefix = "kaset-member-v2:";
}

export function initializeS() {
  app.s = app.blank();
}

export function initializeRoute() {
  app.route = undefined;
}

export function initializeId() {
  app.id = undefined;
}

export function initializeSub() {
  app.sub = undefined;
}

export function initializeBack() {
  app.back = "";
}

export function initializeTimer() {
  app.timer = undefined;
}

export function initializeProduct() {
  app.product = (i) => app.products.find((p) => p.id == i);
}

export function initializeCat() {
  app.cat = (i) => app.categories.find((c) => c.id == i);
}

export function initializeMoney() {
  app.money = (n) => "฿" + Number(n).toLocaleString("th-TH");
}

export function initializeEsc() {
  app.esc = (x) => String(x ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
}

export function initializeIcon() {
  app.icon = (n) =>
    `<i aria-hidden="true"><svg width="1.15em" height="1.15em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${app.symbols[n]}"/></svg></i>`;
}

export function initializePic() {
  app.pic = (n) => "assets/images/" + n;
}

export function initializeLogo() {
  app.logo = app.pic("logonew.png");
}

export function initializeFallback() {
  app.fallback = (p) => app.cat(p.type).img;
}

export function initializeDate() {
  app.date = () => new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Bangkok" });
}

export function initializeLines() {
  app.lines = () =>
    Object.entries(app.s.cart)
      .filter(([k]) => !app.s.skip.includes(k))
      .map(([k, q]) => ({ ...app.product(k), q }));
}

export function initializeTotal() {
  app.total = (items) => items.reduce((a, p) => a + p.price * p.q, 0);
}

export function initializeStatuses() {
  app.statuses = [
    "ฉบับร่าง",
    "จัดเตรียมสินค้า",
    "กำลังจัดส่ง",
    "ที่ต้องได้รับ",
    "รอรีวิว",
    "รีวิวแล้ว",
  ];
}
