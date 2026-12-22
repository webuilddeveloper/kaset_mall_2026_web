import { app } from "../context.js";

export function register() {
  app.shopProfileCard = function shopProfileCard(shopId, compact = false) {
    const shop = app.allShops().find((x) => x.id === shopId);
    if (!shop) return "";
    const items = app.products.filter((p) => p.shopId === shopId);
    const reviews = app.shopReviewData(shopId);
    const rating = reviews.length
      ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
      : "—";
    const reviewURL = "store-reviews/" + shopId;
    const metric = (label, value) => '<div class="shop-stat"><span>' + label + '</span><strong>' + value + '</strong></div>';
    return `<section class="shop-profile shop-display ${compact ? "compact" : ""}">
      <div class="shop-identity">
        <span class="shop-avatar">${shop.logoId ? '<img class="shop-logo" src="' + app.esc(app.accountBase + "/api/product-image/" + shop.logoId) + '" alt="โลโก้ ' + app.esc(shop.name) + '">' : app.icon("flower1")}</span>
        <div class="shop-display-text"><h2>${app.link("store/" + shopId, app.esc(shop.name), "")}</h2><p>${app.esc(shop.description)}</p>
          <div class="shop-display-actions">${compact ? app.link("store/" + shopId, "ดูร้าน", "shop-store-button") : ""}${app.link(reviewURL, "อ่านรีวิวร้านค้า", "shop-review-button")}</div>
        </div>
      </div>
      <div class="shop-metrics">
        ${metric("คะแนนร้านค้า", app.link(reviewURL, "★ " + rating + " / 5", "shop-rating-link"))}
        ${metric("รีวิวจากลูกค้า", app.link(reviewURL, reviews.length.toLocaleString("th-TH") + " รีวิว", ""))}
        ${metric("รายการสินค้า", items.length.toLocaleString("th-TH") + " รายการ")}
        ${metric("เบอร์ติดต่อ", shop.phone ? app.esc(shop.phone) : "ยังไม่ได้ระบุ")}
        ${!compact && shop.contactEmail ? metric("อีเมลร้านค้า", app.esc(shop.contactEmail)) : ""}
      </div>
    </section>`;
  };
}
