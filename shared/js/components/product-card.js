import { catalog } from "../data/catalog.js";
export function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
}
export function productCard(product, bestseller = false) {
  const category = catalog.categories.find((c) => c.id === product.type);
  return (
    '<a class="product t' +
    escapeHTML(product.type) +
    (product.stock === 0 ? ' is-sold-out' : '') +
    '" data-route="product/' +
    product.id +
    '" href="#product/' +
    product.id +
    '"><div class="pic"><img loading="lazy" src="' +
    escapeHTML(product.image) +
    '" data-fallback="' +
    escapeHTML(category?.img || "") +
    '" alt="' +
    escapeHTML(product.name) +
    '">' +
    (product.stock === 0 ? '<b class="sold-out-badge">สินค้าหมด</b>' : bestseller ? "<small>ขายดี</small>" : "") +
    '<span>ดูรายละเอียด</span></div><div class="meta">' +
    escapeHTML(product.subcategory) +
    "<h3>" +
    escapeHTML(product.name) +
    "</h3><strong>฿" +
    Number(product.price).toLocaleString("th-TH") +
    "</strong></div></a>"
  );
}
