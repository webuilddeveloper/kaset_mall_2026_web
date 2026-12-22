import { app } from "../context.js";

export function register() {
  app.reviewCard = function reviewCard(r) {
    const photos = (r.images || []).filter(
      (src) => typeof src === "string" && /^(assets\/|https:\/\/)/.test(src),
    );
    return `<article class="shop-review">
 <div class="review-author"><span class="review-avatar">${app.esc(r.name.slice(0, 1))}</span><div><b>${app.esc(r.name)}</b><div class="review-stars" aria-label="${r.rating} จาก 5 ดาว">${"★".repeat(r.rating) + "☆".repeat(5 - r.rating)}</div></div></div>
 <p>${app.esc(r.text)}</p>
 ${photos.length ? '<div class="review-photos">' + photos.map((src, i) => '<button type="button" data-review-photo="' + app.esc(src) + '" aria-label="ดูรูปรีวิวที่ ' + (i + 1) + '"><img loading="lazy" src="' + app.esc(src) + '" alt="รูปประกอบรีวิวที่ ' + (i + 1) + '"></button>').join("") + "</div>" : ""}
 </article>`;
  };

  app.shopReviews = function shopReviews(shopId, full = false) {
    const shop = app.allShops().find((x) => x.id === shopId);
    if (!shop) return "";
    const reviews = app.shopReviewData(shopId);
    return (
      '<section class="shop-review-section"><div class="between"><h2>รีวิวร้านค้า</h2>' +
      (!full && reviews.length > 2
        ? app.link("store-reviews/" + shopId, "อ่านรีวิวทั้งหมด (" + reviews.length + ")", "")
        : "") +
      '</div><div class="shop-review-grid">' +
      reviews
        .slice(0, full ? reviews.length : 2)
        .map(app.reviewCard)
        .join("") +
      "</div>" +
      (!reviews.length ? "<p>ยังไม่มีรีวิวร้านค้า</p>" : "") +
      "</section>"
    );
  };
}

export function installReviewPhotos() {
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-review-photo]");
    if (!trigger) return;
    const dialog = document.createElement("dialog");
    dialog.className = "review-lightbox";
    dialog.setAttribute("aria-label", "รูปประกอบรีวิว");
    const close = document.createElement("button");
    close.type = "button";
    close.textContent = "×";
    close.setAttribute("aria-label", "ปิดรูปภาพ");
    const img = document.createElement("img");
    img.src = trigger.dataset.reviewPhoto;
    img.alt = "รูปประกอบรีวิว";
    dialog.append(close, img);
    document.body.append(dialog);
    close.addEventListener("click", () => dialog.close());
    dialog.addEventListener(
      "close",
      () => {
        dialog.remove();
        trigger.focus({ preventScroll: true });
      },
      { once: true },
    );
    dialog.showModal();
  });
}
