import { app } from "../../shared/js/context.js";

export function register() {
  app.storefront = function storefront() {
    const shop = app.allShops().find((x) => x.id === app.id);
    if (!shop) return app.title("ไม่พบร้านค้า", "products", "เลือกซื้อสินค้า");
    if (app.storeFilter.shop !== app.id)
      app.storeFilter = { shop: app.id, term: "", category: "", sort: "default" };
    const all = app.products.filter((p) => p.shopId === app.id);
    const names = [...new Set(all.map((p) => p.subcategory))];
    let items = all.filter((p) =>
      p.name.toLowerCase().includes(app.storeFilter.term.toLowerCase()),
    );
    const start = app.pageFor(
      "store/" +
        app.id +
        "/" +
        app.storeFilter.term +
        "/" +
        app.storeFilter.category +
        "/" +
        app.storeFilter.sort,
      items.length,
    );
    return (
      app.shopProfileCard(app.id) +
      app.shopReviews(app.id) +
      `<section class="shop-products"><div class="shop-catalog-header"><h2>สินค้าของร้าน</h2>
    <form data-store-search><input type="search" name="term" aria-label="ค้นหาสินค้าในร้าน" placeholder="ค้นหาสินค้าในร้าน" value="${app.esc(app.storeFilter.term)}"><button class="soft">ค้นหา</button></form></div>
    <p class="result-count">พบ ${items.length} รายการ</p>
    ${items.length ? app.grid(items.slice(start, start + app.catalogPageSize)) + app.catalogPagination(items.length) : '<div class="order-box">ไม่พบสินค้าที่ค้นหา ลองเปลี่ยนคำค้น</div>'}
    </section>`
    );
  };
}

export function initializeStoreFilter() {
  app.storeFilter = { shop: "", term: "", category: "", sort: "default" };
}

export function installStoreSearch() {
  document.addEventListener(
    "submit",
    (event) => {
      if (!event.target.matches("[data-store-search]")) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      app.storeFilter.term = new FormData(event.target).get("term").trim();
      app.render();
    },
    true,
  );
}
