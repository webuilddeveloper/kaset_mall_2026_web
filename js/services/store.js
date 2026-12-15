const symbols = {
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
const { products, categories, best } = catalog,
  main = document.querySelector("#workspace"),
  prefix = "kaset-member-v2:";
function blank() {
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
}
let s = blank(),
  route,
  id,
  sub,
  back = "",
  timer;
const product = (i) => products.find((p) => p.id == i),
  cat = (i) => categories.find((c) => c.id == i),
  money = (n) => "฿" + Number(n).toLocaleString("th-TH"),
  esc = (x) =>
    String(x ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";"),
  icon = (n) =>
    `<i aria-hidden="true"><svg width="1.15em" height="1.15em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="${symbols[n]}"/></svg></i>`,
  pic = (n) => "assets/images/" + n,
  logo = pic("logonew.png"),
  fallback = (p) => cat(p.type).img;
function toast(t) {
  clearTimeout(timer);
  document.querySelector("output").textContent = t;
  timer = setTimeout(
    () => (document.querySelector("output").textContent = ""),
    2600,
  );
}
function go(r) {
  if (location.hash === "#" + r) render();
  else location.hash = r;
}
function update(msg) {
  save();
  render();
  if (msg) toast(msg);
}
function link(r, t, c = "soft") {
  return '<a class="' + c + '" href="#' + r + '">' + t + "</a>";
}
function btn(a, t, c = "cta", v = "") {
  return (
    '<button type="button" class="' +
    c +
    '" data-do="' +
    a +
    '" data-v="' +
    esc(v) +
    '">' +
    t +
    "</button>"
  );
}
function field(n, t, v = "", type = "text", more = "required") {
  return (
    "<label>" +
    t +
    '<input name="' +
    n +
    '" type="' +
    type +
    '" value="' +
    esc(v) +
    '" ' +
    more +
    "></label>"
  );
}
function form(n, body, t) {
  return (
    '<form data-form="' +
    n +
    '">' +
    body +
    '<button class="cta">' +
    t +
    "</button></form>"
  );
}
function title(t, r = "", l = "ดูทั้งหมด") {
  return (
    '<div class="between heading"><h2>' +
    t +
    "</h2>" +
    (r ? link(r, l + " " + icon("arrow-right"), "") : "") +
    "</div>"
  );
}
function note(t) {
  s.notes.unshift({ t, read: false, createdAt: Date.now() });
}

const date = () =>
  new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Bangkok" });
const lines = () =>
  Object.entries(s.cart)
    .filter(([k]) => !s.skip.includes(k))
    .map(([k, q]) => ({ ...product(k), q }));
const total = (items) => items.reduce((a, p) => a + p.price * p.q, 0);
const statuses = [
  "ฉบับร่าง",
  "จัดเตรียมสินค้า",
  "กำลังจัดส่ง",
  "ที่ต้องได้รับ",
  "รอรีวิว",
  "รีวิวแล้ว",
];
function quote(items, fee, c) {
  const base = total(items),
    eligible =
      c &&
      base >= c.minimumOrderTotal &&
      (!c.eligibleKeywords.length ||
        items.some((p) =>
          c.eligibleKeywords.some((w) =>
            (p.name + p.shopName + p.subcategory).includes(w),
          ),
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
}
function image(p, cls = "") {
  return (
    '<img class="' +
    cls +
    '" loading="lazy" src="' +
    esc(p.image) +
    '" data-fallback="' +
    fallback(p) +
    '" alt="' +
    esc(p.name) +
    '">'
  );
}
document.addEventListener(
  "error",
  (e) => {
    const x = e.target;
    if (x.dataset?.fallback) {
      const url = x.dataset.fallback;
      delete x.dataset.fallback;
      x.src = url;
    }
  },
  true,
);
