import { app } from "../../shared/js/context.js";

export function register() {
  app.storeReviewsPage = function storeReviewsPage() {
    const shop = app.allShops().find((x) => x.id === app.id);
    if (!shop) return app.title("ไม่พบร้านค้า", "products", "เลือกซื้อสินค้า");
    const reviews = app.shopReviewData(app.id);
    const average = reviews.length
      ? (reviews.reduce((n, r) => n + r.rating, 0) / reviews.length).toFixed(1)
      : "—";
    return `<section class="store-reviews-page">
 <header class="reviews-page-heading"><div><p>${app.esc(shop.name)}</p><h2>รีวิวจากลูกค้า</h2></div></header>
 <div class="reviews-layout"><aside class="reviews-summary"><h3>คะแนนร้านค้า</h3><div class="review-score">${average}<small>/ 5</small></div><p>${reviews.length} รีวิว</p>
 <div class="review-distribution">${[5, 4, 3, 2, 1]
   .map((star) => {
     const count = reviews.filter((r) => r.rating === star).length;
     return (
       "<div><span>" +
       star +
       ' ★</span><meter min="0" max="' +
       (reviews.length || 1) +
       '" value="' +
       count +
       '" aria-label="' +
       star +
       " ดาว " +
       count +
       ' รีวิว"></meter><small>' +
       count +
       "</small></div>"
     );
   })
   .join("")}</div></aside>
 <div class="reviews-feed"><div class="reviews-feed-heading"><h3>ความคิดเห็นทั้งหมด</h3><span>${reviews.length} รีวิว</span></div>${reviews.length ? reviews.map(app.reviewCard).join("") : '<div class="shop-review">ยังไม่มีรีวิวร้านค้า</div>'}</div></div></section>`;
  };
}
