import { app } from "../../shared/js/context.js";

export function register() {
  app.detail = function detail(p) {
    if (!p) return app.listing();
    return (
      app.title(p.subcategory) +
      '<div class="split"><div class="panel">' +
      '<product-gallery data-id="' + app.esc(p.id) + '">' +
      app.image(p, "detail") + "</product-gallery>" +
      '</div><div class="panel"><small>' +
      app.link("store/" + p.shopId, app.esc(p.shopName), "product-shop-link") +
      "</small><h2>" +
      app.esc(p.name) +
      '</h2><p class="price">' +
      app.money(p.price) +
      '</p><div class="stock-count" data-empty="' +
      (p.stock === 0) +
      '">' +
      app.accountIcons["box-seam"] +
      " คงเหลือ <strong>" +
      p.stock +
      "</strong> ชิ้น</div><p>" +
      app.esc(p.description) +
      "</p>" +
      (p.stock
        ? app.form(
            "add",
            app.field("q", "จำนวน", 1, "number", 'required min="1" max="' + p.stock + '"') +
              '<button class="soft me-2" name="buy" value="1">ซื้อเลย</button>',
            "เพิ่มลงตะกร้า",
          )
        : '<div class="sold-out-notice" role="status"><b>สินค้าหมดชั่วคราว</b><p>ขณะนี้ยังไม่สามารถสั่งซื้อสินค้านี้ได้</p><button type="button" disabled>สินค้าหมด</button>' +
          app.link("store/" + p.shopId, "เลือกสินค้าอื่นในร้าน", "sold-out-shop") + "</div>") +
      "</div></div>" +
      app.shopProfileCard(p.shopId, true) +
      app.shopReviews(p.shopId) +
      app.title("รีวิวสินค้า") +
      (app.s.reviews
        .filter((r) => r.ids.includes(p.id))
        .map(
          (r) =>
            '<div class="panel">' +
            app.esc(r.rating) +
            " / 5 · " +
            app.esc(r.text) +
            (r.photo ? '<img class="thumb" src="' + r.photo + '">' : "") +
            "</div>",
        )
        .join("") || "ยังไม่มีรีวิว")
    );
  };
}

class ProductGallery extends HTMLElement {
  connectedCallback() {
    const product = app.product(this.dataset.id);
    const photos = product?.photos || [];
    if (!product || (photos.length <= 1 && !product.videoId)) return;
    const stage = document.createElement("div");
    stage.className = "gallery-stage";
    const strip = document.createElement("div");
    strip.className = "gallery-strip";
    const keys = photos.length ? [...photos] : [null];
    if (product.videoId) keys.push(product.videoId);
    const buttons = keys.map((key, i) => {
      const isVideo = key && key === product.videoId;
      const src = key ? app.accountBase + "/api/product-image/" + key : product.image;
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-label", isVideo ? "ดูวิดีโอสินค้า" : "ดูรูปที่ " + (i + 1));
      if (isVideo) button.textContent = "▶ วิดีโอ";
      else {
        const thumb = new Image();
        thumb.src = src;
        thumb.alt = "";
        button.append(thumb);
      }
      button.addEventListener("click", () => {
        if (button.getAttribute("aria-pressed") === "true") return;
        stage.querySelector("video")?.pause();
        const media = document.createElement(isVideo ? "video" : "img");
        if (isVideo) {
          media.controls = true;
          media.playsInline = true;
          media.preload = "metadata";
          media.addEventListener("error", () => {
            stage.textContent = "เบราว์เซอร์นี้ไม่สามารถเล่นคลิปได้";
          });
        } else media.alt = product.name + " รูปที่ " + (i + 1);
        media.src = src;
        stage.replaceChildren(media);
        buttons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      });
      return button;
    });
    strip.append(...buttons);
    this.replaceChildren(stage, strip);
    buttons[0].click();
  }
  disconnectedCallback() {
    this.querySelector("video")?.pause();
  }
}
customElements.define("product-gallery", ProductGallery);
