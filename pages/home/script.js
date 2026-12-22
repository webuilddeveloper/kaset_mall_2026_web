import { catalog } from "../../shared/js/data/catalog.js";
import { productCard } from "../../shared/js/components/product-card.js";
import { app } from "../../shared/js/context.js";

export function register() {
  app.setupBestSlider = function setupBestSlider() {
    const track = document.getElementById("best-track");
    const [prev, next] = document.querySelectorAll(".best-slider button");
    for (const item of app.best) {
      const hash = "#product/" + item.id;
      if (app.featuredLinks.has(hash)) continue;
      const source = app.previewCards.find((card) => "#" + card.dataset.route === hash);
      if (!source) continue;
      const card = source.cloneNode(true);
      const badge = track.querySelector(".pic small").cloneNode(true);
      card.querySelector(".pic img").after(badge);
      track.append(card);
      app.featuredLinks.add(hash);
    }
    // Keep one offscreen card on each side of the four visible desktop cards.
    const step = () => track.children[1].offsetLeft - track.children[0].offsetLeft;
    function centerTrack() {
      track.scrollTo({ left: step(), behavior: "instant" });
    }
    function settle() {
      if (!track.clientWidth) return;
      const shift = Math.round(track.scrollLeft / step()) - 1;
      if (!shift) return;
      for (let i = 0; i < Math.abs(shift); i++) {
        if (shift > 0) track.append(track.firstElementChild);
        else track.prepend(track.lastElementChild);
      }
      centerTrack();
    }
    track.prepend(track.lastElementChild);
    centerTrack();
    new ResizeObserver(centerTrack).observe(track);
    track.addEventListener("scrollend", settle);
    if (!("onscrollend" in track)) {
      let timer;
      track.addEventListener("scroll", () => {
        clearTimeout(timer);
        timer = setTimeout(settle, 140);
      });
    }
    function slide(direction) {
      settle();
      track.scrollTo({ left: (1 + direction) * step() });
    }
    prev.addEventListener("click", () => slide(-1));
    next.addEventListener("click", () => slide(1));
  };

  app.showPreview = function showPreview(category) {
    const cardsFor = (key) => app.previewCards.filter((card) => card.classList.contains("t" + key));
    const cards = category ? cardsFor(category) : app.previewCards;
    const start = app.pageFor("preview/" + category, cards.length);
    app.previewList.replaceChildren(...cards.slice(start, start + app.catalogPageSize));
    document.querySelector("#preview-pagination")?.remove();
    app.previewList.insertAdjacentHTML(
      "afterend",
      '<div id="preview-pagination">' + app.catalogPagination(cards.length) + "</div>",
    );
  };
}

export function initializePreviewList() {
  app.previewList = document.querySelector("#shop .listing");
}

export function initializePreviewCards() {
  app.previewCards = [...app.previewList.children];
}

export function initializeFeaturedLinks() {
  app.featuredLinks = new Set(
    [...document.querySelectorAll("#best .product")].map((card) => card.hash),
  );
}

export function installInteractions4() {
  app.setupBestSlider();
}

export function homeMarkup() {
  const template = document.createElement("template");
  template.innerHTML =
    '<main id="front">\n      <section class="wrap hero">\n        <div>\n          <small>ตลาดสินค้าเกษตร</small>\n          <h1>เลือกของดี<br>เพื่อ<span>ทุกแปลง</span>เกษตร</h1>\n          <p>\n            รวมปุ๋ย อาหารสัตว์ เครื่องมือ และเทคโนโลยีการเกษตร<br>เลือกสินค้าที่เหมาะกับงานในไร่และสวนของคุณ\n          </p>\n          <div class="buttons">\n            <a class="btn" href="#products">เลือกซื้อสินค้า\n              <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-arrow-right" viewBox="0 0 16 16">\n                <path fill-rule="evenodd" d="M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"></path></svg></a><a class="btn pale" href="#categories">ดูหมวดหมู่</a>\n          </div>\n          <div class="features">\n            <a class="" href="#addresses"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-truck" viewBox="0 0 16 16">\n                <path d="M0 3.5A1.5 1.5 0 0 1 1.5 2h9A1.5 1.5 0 0 1 12 3.5V5h1.02a1.5 1.5 0 0 1 1.17.563l1.481 1.85a1.5 1.5 0 0 1 .329.938V10.5a1.5 1.5 0 0 1-1.5 1.5H14a2 2 0 1 1-4 0H5a2 2 0 1 1-3.998-.085A1.5 1.5 0 0 1 0 10.5zm1.294 7.456A2 2 0 0 1 4.732 11h5.536a2 2 0 0 1 .732-.732V3.5a.5.5 0 0 0-.5-.5h-9a.5.5 0 0 0-.5.5v7a.5.5 0 0 0 .294.456M12 10a2 2 0 0 1 1.732 1h.768a.5.5 0 0 0 .5-.5V8.35a.5.5 0 0 0-.11-.312l-1.48-1.85A.5.5 0 0 0 13.02 6H12zm-9 1a1 1 0 1 0 0 2 1 1 0 0 0 0-2m9 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2"></path>\n              </svg>\n              ที่อยู่จัดส่ง</a><a class="" href="#coupons"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-tag" viewBox="0 0 16 16">\n                <path d="M6 4.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m-1 0a.5.5 0 1 0-1 0 .5.5 0 0 0 1 0"></path>\n                <path d="M2 1h4.586a1 1 0 0 1 .707.293l7 7a1 1 0 0 1 0 1.414l-4.586 4.586a1 1 0 0 1-1.414 0l-7-7A1 1 0 0 1 1 6.586V2a1 1 0 0 1 1-1m0 5.586 7 7L13.586 9l-7-7H2z"></path>\n              </svg>\n              คูปองส่วนลด</a><a class="" href="#orders"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-box-seam" viewBox="0 0 16 16">\n                <path d="M8.186 1.113a.5.5 0 0 0-.372 0L1.846 3.5l2.404.961L10.404 2zm3.564 1.426L5.596 5 8 5.961 14.154 3.5zm3.25 1.7-6.5 2.6v7.922l6.5-2.6V4.24zM7.5 14.762V6.838L1 4.239v7.923zM7.443.184a1.5 1.5 0 0 1 1.114 0l7.129 2.852A.5.5 0 0 1 16 3.5v8.662a1 1 0 0 1-.629.928l-7.185 2.874a.5.5 0 0 1-.372 0L.63 13.09a1 1 0 0 1-.63-.928V3.5a.5.5 0 0 1 .314-.464z"></path>\n              </svg>\n              ดูคำสั่งซื้อ</a>\n          </div>\n        </div>\n        <div class="portrait">\n          <img src="assets/images/sprout-farmer.png" alt="น้องต้นกล้า เกษตรกรเกษตร Mall ถือตะกร้าผลผลิต"><a class="floating" href="#product/22"><img loading="lazy" src="assets/images/b100cd353de9.png" alt="">\n            <div>ปุ๋ยอินทรีย์<strong>฿240</strong></div></a><a class="floating" href="#product/1"><img loading="lazy" src="assets/images/a7871951ac63.jpg" alt="">\n            <div>โดรนเกษตร<strong>฿89,500</strong></div></a><a class="disc" href="#coupons"><b>เช็กอิน</b>รับคูปอง</a>\n        </div>\n      </section>\n      <div class="tint">\n        <div class="wrap four services">\n          <a class="" href="#addresses"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-truck" viewBox="0 0 16 16">\n              <path d="M0 3.5A1.5 1.5 0 0 1 1.5 2h9A1.5 1.5 0 0 1 12 3.5V5h1.02a1.5 1.5 0 0 1 1.17.563l1.481 1.85a1.5 1.5 0 0 1 .329.938V10.5a1.5 1.5 0 0 1-1.5 1.5H14a2 2 0 1 1-4 0H5a2 2 0 1 1-3.998-.085A1.5 1.5 0 0 1 0 10.5zm1.294 7.456A2 2 0 0 1 4.732 11h5.536a2 2 0 0 1 .732-.732V3.5a.5.5 0 0 0-.5-.5h-9a.5.5 0 0 0-.5.5v7a.5.5 0 0 0 .294.456M12 10a2 2 0 0 1 1.732 1h.768a.5.5 0 0 0 .5-.5V8.35a.5.5 0 0 0-.11-.312l-1.48-1.85A.5.5 0 0 0 13.02 6H12zm-9 1a1 1 0 1 0 0 2 1 1 0 0 0 0-2m9 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2"></path>\n            </svg>\n            <h3>จัดการที่อยู่</h3>\n            เลือกที่อยู่สำหรับจัดส่ง</a><a class="" href="#farm"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-box-seam" viewBox="0 0 16 16">\n              <path d="M8.186 1.113a.5.5 0 0 0-.372 0L1.846 3.5l2.404.961L10.404 2zm3.564 1.426L5.596 5 8 5.961 14.154 3.5zm3.25 1.7-6.5 2.6v7.922l6.5-2.6V4.24zM7.5 14.762V6.838L1 4.239v7.923zM7.443.184a1.5 1.5 0 0 1 1.114 0l7.129 2.852A.5.5 0 0 1 16 3.5v8.662a1 1 0 0 1-.629.928l-7.185 2.874a.5.5 0 0 1-.372 0L.63 13.09a1 1 0 0 1-.63-.928V3.5a.5.5 0 0 1 .314-.464z"></path>\n            </svg>\n            <h3>รับปุ๋ยฟรี</h3>\n            สูงสุด 10 กระสอบต่อราย</a><a class="" href="#coupons"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-tag" viewBox="0 0 16 16">\n              <path d="M6 4.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0m-1 0a.5.5 0 1 0-1 0 .5.5 0 0 0 1 0"></path>\n              <path d="M2 1h4.586a1 1 0 0 1 .707.293l7 7a1 1 0 0 1 0 1.414l-4.586 4.586a1 1 0 0 1-1.414 0l-7-7A1 1 0 0 1 1 6.586V2a1 1 0 0 1 1-1m0 5.586 7 7L13.586 9l-7-7H2z"></path>\n            </svg>\n            <h3>คูปองวันนี้</h3>\n            ดูส่วนลดสำหรับสินค้าเกษตร</a><a class="" href="#ai"><svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-headset" viewBox="0 0 16 16">\n              <path d="M8 1a5 5 0 0 0-5 5v1h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a6 6 0 1 1 12 0v6a2.5 2.5 0 0 1-2.5 2.5H9.366a1 1 0 0 1-.866.5h-1a1 1 0 1 1 0-2h1a1 1 0 0 1 .866.5H11.5A1.5 1.5 0 0 0 13 12h-1a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h1V6a5 5 0 0 0-5-5"></path>\n            </svg>\n            <h3>ผู้ช่วยเกษตร AI</h3>\n            สอบถามข้อมูลเกษตร</a>\n        </div>\n      </div>\n      <section id="categories" class="wrap four cats">\n        <a class="" href="#products/2"><img loading="lazy" src="assets/images/category_fertilizer.png" alt="">\n          <h3>ปุ๋ยและเคมีภัณฑ์</h3>\n          8 รายการ</a><a class="" href="#products/4"><img loading="lazy" src="assets/images/category_feed.png" alt="">\n          <h3>วัตถุดิบและอาหารสัตว์</h3>\n          7 รายการ</a><a class="" href="#products/3"><img loading="lazy" src="assets/images/category_tools.png" alt="">\n          <h3>เครื่องมือการเกษตร</h3>\n          8 รายการ</a><a class="" href="#products/1"><img loading="lazy" src="assets/images/dron.png" alt="">\n          <h3>เทคโนโลยีการเกษตร</h3>\n          7 รายการ</a>\n      </section>\n      <section class="wrap" id="best">\n        <div class="list-heading"><h2>สินค้าขายดี</h2></div>\n        <div class="best-slider">\n          <button type="button" aria-controls="best-track" aria-label="สินค้าขายดีก่อนหน้า">‹</button>\n          <div id="best-track" tabindex="0" aria-label="สินค้าขายดี"></div>\n        <button type="button" aria-controls="best-track" aria-label="สินค้าขายดีถัดไป">›</button>\n        </div>\n        \n      </section>\n      <section class="wrap" id="shop">\n        <span class="anchor" id="cat1"></span><span class="anchor" id="cat2"></span><span class="anchor" id="cat3"></span><span class="anchor" id="cat4"></span>\n        <div class="list-heading"><h2>สินค้า</h2></div>\n        <div class="tabs">\n          <a class="" href="#shop">ทั้งหมด</a><a class="" href="#cat2">ปุ๋ยและเคมีภัณฑ์</a><a class="" href="#cat4">วัตถุดิบและอาหารสัตว์</a><a class="" href="#cat3">เครื่องมือการเกษตร</a><a class="" href="#cat1">เทคโนโลยีการเกษตร</a>\n        </div>\n        <div class="four listing"></div>\n      \n      </section>\n    </main>\n    ';
  template.content.querySelector("#best-track").innerHTML = catalog.best
    .map((p) => productCard(p, true))
    .join("");
  template.content.querySelector("#shop .listing").innerHTML = catalog.products
    .map((p) => productCard(p))
    .join("");
  return template.innerHTML;
}
