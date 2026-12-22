# โค้ดครบทุกไฟล์ — kaset_mall_2026_web

โครงสร้าง HTML + CSS + JavaScript ล้วน ใช้ ES Modules ไฟล์ต่อไปนี้แสดงเนื้อหาครบตามไฟล์จริง ไม่มีการตัดส่วนของโค้ด ไฟล์รูปและฟอนต์เป็น binary จึงเก็บไว้ใน assets ตามเดิม

## โครงสร้างไฟล์

````text
kaset_mall_2026_web/
├── assets/
│   ├── images/
│   └── fonts/
├── pages/
│   ├── addresses/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── style.css
│   ├── benefits/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── style.css
│   ├── bestsellers/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── style.css
│   ├── cart/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── style.css
│   ├── checkout/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── style.css
│   ├── coupons/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── style.css
│   ├── farm/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── style.css
│   ├── forgot/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── style.css
│   ├── home/
│   │   ├── script.js
│   │   └── style.css
│   ├── login/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── style.css
│   ├── news/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── style.css
│   ├── notes/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── style.css
│   ├── order/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── style.css
│   ├── orders/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── style.css
│   ├── pay/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── style.css
│   ├── policy/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── style.css
│   ├── product/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── style.css
│   ├── products/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── style.css
│   ├── profile/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── style.css
│   ├── register/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── style.css
│   ├── search/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── style.css
│   ├── seller/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── style.css
│   ├── seller-register/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── style.css
│   ├── sellers/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── style.css
│   ├── store/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── style.css
│   ├── store-reviews/
│   │   ├── index.html
│   │   ├── script.js
│   │   └── style.css
│   └── thai-policy/
│       ├── index.html
│       ├── script.js
│       └── style.css
├── shared/
│   ├── css/
│   │   ├── components.css
│   │   ├── layout.css
│   │   ├── reset.css
│   │   └── tokens.css
│   └── js/
│       ├── components/
│       │   ├── account-layout.js
│       │   ├── account-menu.js
│       │   ├── assistant.js
│       │   ├── auth.js
│       │   ├── categories.js
│       │   ├── delivery-options.js
│       │   ├── dialog.js
│       │   ├── footer.js
│       │   ├── forms.js
│       │   ├── header.js
│       │   ├── icons.js
│       │   ├── order-detail.js
│       │   ├── order-summary.js
│       │   ├── policy.js
│       │   ├── product-card.js
│       │   ├── product-grid.js
│       │   ├── review.js
│       │   └── shop-profile.js
│       ├── data/
│       │   ├── catalog.js
│       │   ├── contentCache.js
│       │   ├── coupons.js
│       │   └── reviews.js
│       ├── services/
│       │   ├── addresses.js
│       │   ├── chat.js
│       │   ├── checkout.js
│       │   ├── feed.js
│       │   ├── marketplace-events.js
│       │   ├── marketplace.js
│       │   ├── member.js
│       │   ├── orders.js
│       │   ├── reviews.js
│       │   └── state.js
│       ├── utils/
│       │   ├── images.js
│       │   └── pagination.js
│       ├── application.js
│       ├── bootstrap.js
│       ├── context.js
│       ├── events.js
│       ├── navigation.js
│       ├── router.js
│       └── styles.js
├── MARKETPLACE.md
├── README.md
├── accounts.py
├── index.html
└── package-lock.json
````

## สารบัญไฟล์

- [index.html](../index.html)
- [pages/addresses/index.html](../pages/addresses/index.html)
- [pages/addresses/script.js](../pages/addresses/script.js)
- [pages/addresses/style.css](../pages/addresses/style.css)
- [pages/benefits/index.html](../pages/benefits/index.html)
- [pages/benefits/script.js](../pages/benefits/script.js)
- [pages/benefits/style.css](../pages/benefits/style.css)
- [pages/bestsellers/index.html](../pages/bestsellers/index.html)
- [pages/bestsellers/script.js](../pages/bestsellers/script.js)
- [pages/bestsellers/style.css](../pages/bestsellers/style.css)
- [pages/cart/index.html](../pages/cart/index.html)
- [pages/cart/script.js](../pages/cart/script.js)
- [pages/cart/style.css](../pages/cart/style.css)
- [pages/checkout/index.html](../pages/checkout/index.html)
- [pages/checkout/script.js](../pages/checkout/script.js)
- [pages/checkout/style.css](../pages/checkout/style.css)
- [pages/coupons/index.html](../pages/coupons/index.html)
- [pages/coupons/script.js](../pages/coupons/script.js)
- [pages/coupons/style.css](../pages/coupons/style.css)
- [pages/farm/index.html](../pages/farm/index.html)
- [pages/farm/script.js](../pages/farm/script.js)
- [pages/farm/style.css](../pages/farm/style.css)
- [pages/forgot/index.html](../pages/forgot/index.html)
- [pages/forgot/script.js](../pages/forgot/script.js)
- [pages/forgot/style.css](../pages/forgot/style.css)
- [pages/home/script.js](../pages/home/script.js)
- [pages/home/style.css](../pages/home/style.css)
- [pages/login/index.html](../pages/login/index.html)
- [pages/login/script.js](../pages/login/script.js)
- [pages/login/style.css](../pages/login/style.css)
- [pages/news/index.html](../pages/news/index.html)
- [pages/news/script.js](../pages/news/script.js)
- [pages/news/style.css](../pages/news/style.css)
- [pages/notes/index.html](../pages/notes/index.html)
- [pages/notes/script.js](../pages/notes/script.js)
- [pages/notes/style.css](../pages/notes/style.css)
- [pages/order/index.html](../pages/order/index.html)
- [pages/order/script.js](../pages/order/script.js)
- [pages/order/style.css](../pages/order/style.css)
- [pages/orders/index.html](../pages/orders/index.html)
- [pages/orders/script.js](../pages/orders/script.js)
- [pages/orders/style.css](../pages/orders/style.css)
- [pages/pay/index.html](../pages/pay/index.html)
- [pages/pay/script.js](../pages/pay/script.js)
- [pages/pay/style.css](../pages/pay/style.css)
- [pages/policy/index.html](../pages/policy/index.html)
- [pages/policy/script.js](../pages/policy/script.js)
- [pages/policy/style.css](../pages/policy/style.css)
- [pages/product/index.html](../pages/product/index.html)
- [pages/product/script.js](../pages/product/script.js)
- [pages/product/style.css](../pages/product/style.css)
- [pages/products/index.html](../pages/products/index.html)
- [pages/products/script.js](../pages/products/script.js)
- [pages/products/style.css](../pages/products/style.css)
- [pages/profile/index.html](../pages/profile/index.html)
- [pages/profile/script.js](../pages/profile/script.js)
- [pages/profile/style.css](../pages/profile/style.css)
- [pages/register/index.html](../pages/register/index.html)
- [pages/register/script.js](../pages/register/script.js)
- [pages/register/style.css](../pages/register/style.css)
- [pages/search/index.html](../pages/search/index.html)
- [pages/search/script.js](../pages/search/script.js)
- [pages/search/style.css](../pages/search/style.css)
- [pages/seller/index.html](../pages/seller/index.html)
- [pages/seller/script.js](../pages/seller/script.js)
- [pages/seller/style.css](../pages/seller/style.css)
- [pages/seller-register/index.html](../pages/seller-register/index.html)
- [pages/seller-register/script.js](../pages/seller-register/script.js)
- [pages/seller-register/style.css](../pages/seller-register/style.css)
- [pages/sellers/index.html](../pages/sellers/index.html)
- [pages/sellers/script.js](../pages/sellers/script.js)
- [pages/sellers/style.css](../pages/sellers/style.css)
- [pages/store/index.html](../pages/store/index.html)
- [pages/store/script.js](../pages/store/script.js)
- [pages/store/style.css](../pages/store/style.css)
- [pages/store-reviews/index.html](../pages/store-reviews/index.html)
- [pages/store-reviews/script.js](../pages/store-reviews/script.js)
- [pages/store-reviews/style.css](../pages/store-reviews/style.css)
- [pages/thai-policy/index.html](../pages/thai-policy/index.html)
- [pages/thai-policy/script.js](../pages/thai-policy/script.js)
- [pages/thai-policy/style.css](../pages/thai-policy/style.css)
- [shared/css/components.css](../shared/css/components.css)
- [shared/css/layout.css](../shared/css/layout.css)
- [shared/css/reset.css](../shared/css/reset.css)
- [shared/css/tokens.css](../shared/css/tokens.css)
- [shared/js/application.js](../shared/js/application.js)
- [shared/js/bootstrap.js](../shared/js/bootstrap.js)
- [shared/js/components/account-layout.js](../shared/js/components/account-layout.js)
- [shared/js/components/account-menu.js](../shared/js/components/account-menu.js)
- [shared/js/components/assistant.js](../shared/js/components/assistant.js)
- [shared/js/components/auth.js](../shared/js/components/auth.js)
- [shared/js/components/categories.js](../shared/js/components/categories.js)
- [shared/js/components/delivery-options.js](../shared/js/components/delivery-options.js)
- [shared/js/components/dialog.js](../shared/js/components/dialog.js)
- [shared/js/components/footer.js](../shared/js/components/footer.js)
- [shared/js/components/forms.js](../shared/js/components/forms.js)
- [shared/js/components/header.js](../shared/js/components/header.js)
- [shared/js/components/icons.js](../shared/js/components/icons.js)
- [shared/js/components/order-detail.js](../shared/js/components/order-detail.js)
- [shared/js/components/order-summary.js](../shared/js/components/order-summary.js)
- [shared/js/components/policy.js](../shared/js/components/policy.js)
- [shared/js/components/product-card.js](../shared/js/components/product-card.js)
- [shared/js/components/product-grid.js](../shared/js/components/product-grid.js)
- [shared/js/components/review.js](../shared/js/components/review.js)
- [shared/js/components/shop-profile.js](../shared/js/components/shop-profile.js)
- [shared/js/context.js](../shared/js/context.js)
- [shared/js/data/catalog.js](../shared/js/data/catalog.js)
- [shared/js/data/contentCache.js](../shared/js/data/contentCache.js)
- [shared/js/data/coupons.js](../shared/js/data/coupons.js)
- [shared/js/data/reviews.js](../shared/js/data/reviews.js)
- [shared/js/events.js](../shared/js/events.js)
- [shared/js/navigation.js](../shared/js/navigation.js)
- [shared/js/router.js](../shared/js/router.js)
- [shared/js/services/addresses.js](../shared/js/services/addresses.js)
- [shared/js/services/chat.js](../shared/js/services/chat.js)
- [shared/js/services/checkout.js](../shared/js/services/checkout.js)
- [shared/js/services/feed.js](../shared/js/services/feed.js)
- [shared/js/services/marketplace-events.js](../shared/js/services/marketplace-events.js)
- [shared/js/services/marketplace.js](../shared/js/services/marketplace.js)
- [shared/js/services/member.js](../shared/js/services/member.js)
- [shared/js/services/orders.js](../shared/js/services/orders.js)
- [shared/js/services/reviews.js](../shared/js/services/reviews.js)
- [shared/js/services/state.js](../shared/js/services/state.js)
- [shared/js/styles.js](../shared/js/styles.js)
- [shared/js/utils/images.js](../shared/js/utils/images.js)
- [shared/js/utils/pagination.js](../shared/js/utils/pagination.js)
- [accounts.py](../accounts.py)
- [README.md](../README.md)
- [MARKETPLACE.md](../MARKETPLACE.md)
- [package-lock.json](../package-lock.json)

## /index.html

````html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <base href="./" />
    <title>หน้าแรก | เกษตร Mall</title>
    <link rel="icon" href="assets/images/logonew.png" />
    <link rel="stylesheet" href="shared/css/tokens.css" />
    <link rel="stylesheet" href="shared/css/reset.css" />
    <link rel="stylesheet" href="shared/css/components.css" />
    <link rel="stylesheet" href="shared/css/layout.css" />
    <script type="module" src="shared/js/bootstrap.js"></script>
  </head>
  <body id="top" data-entry-page="home">
    <div id="app"></div>
    <noscript>กรุณาเปิด JavaScript เพื่อใช้งานเกษตร Mall</noscript>
  </body>
</html>
````

## /pages/addresses/index.html

````html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <base href="../../" />
    <title>ที่อยู่จัดส่ง | เกษตร Mall</title>
    <link rel="icon" href="assets/images/logonew.png" />
    <link rel="stylesheet" href="shared/css/tokens.css" />
    <link rel="stylesheet" href="shared/css/reset.css" />
    <link rel="stylesheet" href="shared/css/components.css" />
    <link rel="stylesheet" href="shared/css/layout.css" />
    <script type="module" src="shared/js/bootstrap.js"></script>
  </head>
  <body id="top" data-entry-page="addresses">
    <div id="app"></div>
    <noscript>กรุณาเปิด JavaScript เพื่อใช้งานเกษตร Mall</noscript>
  </body>
</html>
````

## /pages/addresses/script.js

````javascript
import { app } from "../../shared/js/context.js";

export function register() {
  app.addresses = function addresses() {
    const choosing = app.id === "checkout";
    const editing = app.sub !== undefined;
    const formTitle = editing ? "แก้ไขที่อยู่" : "เพิ่มที่อยู่ใหม่";
    const addressForm =
      '<form data-form="address">' +
      app.addressKeys
        .map((n, i) =>
          app.field(
            "a" + i,
            n,
            app.s.addresses[app.sub]?.split(" · ")[i] ?? ([app.s.name, app.s.phone][i] || ""),
            "text",
            i === 1
              ? 'required pattern="[0-9]{10}"'
              : i === 7
                ? 'required pattern="[0-9]{5}"'
                : [3, 8].includes(i)
                  ? ""
                  : "required",
          ),
        )
        .join("") +
      '<div class="address-actions">' +
      '<button class="cta" type="submit">' +
      (choosing ? "บันทึกและใช้ที่อยู่นี้" : "บันทึกที่อยู่") +
      "</button></div></form>";
    const list = app.s.addresses.map(app.addressChoice).join("");
    if (!choosing)
      return app.box("ที่อยู่จัดส่ง", list + "<h3>" + formTitle + "</h3>" + addressForm);
    return app.box(
      "เลือกที่อยู่จัดส่ง",
      '<div class="delivery-book">' +
        (list ? "<p>เลือกที่อยู่สำหรับคำสั่งซื้อนี้</p>" + list : "") +
        "<details " +
        (editing || !list ? "open" : "") +
        "><summary>" +
        formTitle +
        "</summary>" +
        addressForm +
        "</details></div>",
    );
  };
}
````

## /pages/addresses/style.css

````css
/* pages/addresses/style.css */
#workspace[data-page="addresses"] {
  max-width: 810px;
}
#workspace[data-page="addresses"] .narrow {
  max-width: none;
  padding: 24px 28px;
}
#workspace[data-page="addresses"] form {
  gap: 12px 18px;
}
#workspace[data-page="addresses"] form label:last-of-type {
  grid-column: 1/-1;
}
#workspace[data-page="addresses"] input {
  margin-top: 4px;
  padding: 7px 12px;
  min-height: 42px;
}
@media (max-width: 640px) {
  #workspace[data-page="addresses"] form {
    grid-template-columns: minmax(0, 1fr);
  }
}

#workspace[data-page="addresses"] form {
  scroll-margin-top: 48px;
}
````

## /pages/benefits/index.html

````html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <base href="../../" />
    <title>benefits | เกษตร Mall</title>
    <link rel="icon" href="assets/images/logonew.png" />
    <link rel="stylesheet" href="shared/css/tokens.css" />
    <link rel="stylesheet" href="shared/css/reset.css" />
    <link rel="stylesheet" href="shared/css/components.css" />
    <link rel="stylesheet" href="shared/css/layout.css" />
    <script type="module" src="shared/js/bootstrap.js"></script>
  </head>
  <body id="top" data-entry-page="benefits">
    <div id="app"></div>
    <noscript>กรุณาเปิด JavaScript เพื่อใช้งานเกษตร Mall</noscript>
  </body>
</html>
````

## /pages/benefits/script.js

````javascript
import { app } from "../../shared/js/context.js";

export function register() {
  app.benefitsPage = () => app.title("สิทธิประโยชน์") + '<div id="benefit">กำลังโหลด…</div>';
}
````

## /pages/benefits/style.css

````css
/* pages/benefits/style.css */
````

## /pages/bestsellers/index.html

````html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <base href="../../" />
    <title>bestsellers | เกษตร Mall</title>
    <link rel="icon" href="assets/images/logonew.png" />
    <link rel="stylesheet" href="shared/css/tokens.css" />
    <link rel="stylesheet" href="shared/css/reset.css" />
    <link rel="stylesheet" href="shared/css/components.css" />
    <link rel="stylesheet" href="shared/css/layout.css" />
    <script type="module" src="shared/js/bootstrap.js"></script>
  </head>
  <body id="top" data-entry-page="bestsellers">
    <div id="app"></div>
    <noscript>กรุณาเปิด JavaScript เพื่อใช้งานเกษตร Mall</noscript>
  </body>
</html>
````

## /pages/bestsellers/script.js

````javascript
import { app } from "../../shared/js/context.js";

export function register() {
  app.bestsellersPage = () => app.title("สินค้าขายดี") + app.grid(app.best);
}
````

## /pages/bestsellers/style.css

````css
/* pages/bestsellers/style.css */
````

## /pages/cart/index.html

````html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <base href="../../" />
    <title>ตะกร้าสินค้า | เกษตร Mall</title>
    <link rel="icon" href="assets/images/logonew.png" />
    <link rel="stylesheet" href="shared/css/tokens.css" />
    <link rel="stylesheet" href="shared/css/reset.css" />
    <link rel="stylesheet" href="shared/css/components.css" />
    <link rel="stylesheet" href="shared/css/layout.css" />
    <script type="module" src="shared/js/bootstrap.js"></script>
  </head>
  <body id="top" data-entry-page="cart">
    <div id="app"></div>
    <noscript>กรุณาเปิด JavaScript เพื่อใช้งานเกษตร Mall</noscript>
  </body>
</html>
````

## /pages/cart/script.js

````javascript
import { app } from "../../shared/js/context.js";

export function register() {
  app.cart = function cart() {
    const a = app.lines(),
      all = app
        .shopGroups(Object.entries(app.s.cart).map(([k, q]) => ({ ...app.product(k), q })))
        .flatMap((g) => g.items);
    if (!all.length)
      return (
        app.title("ตะกร้าสินค้า", "shop", "เลือกสินค้าเพิ่ม") +
        '<div class="order-box">ตะกร้ายังว่างอยู่</div>'
      );
    return (
      app.title("ตะกร้าสินค้า") +
      `<div class="km-cart"><section class="km-sheet"><div class="cart-selection">
  <label><input type="checkbox" id="select-cart" ${a.length === all.length ? "checked" : ""}>เลือกทั้งหมด (${a.length}/${all.length})</label>
  <button type="button" data-do="remove" ${a.length ? "" : "disabled"}>ลบที่เลือก (${a.length})</button>
</div>
<div class="km-grid km-head"><span>สินค้า</span><span>ราคา</span><span>จำนวน</span><span>รวม</span></div>
${all
  .map((p, i) => {
    const k = String(p.id);
    return `${i === 0 || all[i - 1].shopId !== p.shopId ? '<div class="store-group-head"><b>' + app.esc(p.shopName) + "</b></div>" : ""}<div class="km-grid km-item"><div class="km-product"><input type="checkbox" aria-label="เลือก ${app.esc(p.name)}" data-select="${k}" ${app.s.skip.includes(k) ? "" : "checked"}> ${app.image(p)}<div>${app.link("product/" + k, app.esc(p.name), "")}<small>${app.esc(p.subcategory || p.shopName || "")}</small><button data-do="remove" data-v="${k}"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash" viewBox="0 0 16 16">
  <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/>
  <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/>
</svg> ลบ</button></div></div><b>${app.money(p.price)}</b><div class="stepper"><button data-do="minus" data-v="${k}" aria-label="ลดจำนวน" ${p.q <= 1 ? "disabled" : ""}>−</button><input type="number" min="1" max="${p.stock}" data-qty="${k}" value="${p.q}" aria-label="จำนวน"><button data-do="plus" data-v="${k}" aria-label="เพิ่มจำนวน" ${p.q >= p.stock ? "disabled" : ""}>+</button></div><strong>${app.money(p.price * p.q)}</strong></div>`;
  })
  .join("")}
</section>
<aside class="km-sheet"><h3>สรุปรายการ</h3>
<div class="km-line">สินค้าที่เลือก<b>${a.length} รายการ · ${a.reduce((n, item) => n + item.q, 0)} ชิ้น</b></div>
<div class="km-line km-sum">ยอดสินค้า<strong>${app.money(app.total(a))}</strong></div>
<p>ยังไม่รวมค่าจัดส่งและส่วนลด เลือกวิธีจัดส่งและคูปองในขั้นตอนถัดไป</p>
${a.length ? app.link("checkout", "ตรวจสอบรายการ →", "cta") : "กรุณาเลือกสินค้า"}${app.link("shop", "← เลือกซื้อสินค้าต่อ")}</aside></div>`
    );
  };
}
````

## /pages/cart/style.css

````css
/* pages/cart/style.css */
#workspace[data-page="cart"] .split {
  grid-template-columns: minmax(0, 1fr) clamp(280px, 30%, 340px);
  gap: 22px;
}
#workspace[data-page="cart"] .rowx {
  margin: 0 0 12px;
  gap: 8px;
}
#workspace[data-page="cart"] .soft {
  font-size: 14px;
  min-height: 36px;
  padding: 7px 13px;
}
#workspace[data-page="cart"] [data-do="remove"] {
  color: #a3392b;
  background: #fff4ef;
}
#workspace[data-page="cart"] .cartline {
  display: grid;
  grid-template-columns: 20px 64px minmax(0, 1fr) 66px 84px auto;
  gap: 12px;
  padding: 14px 16px;
  margin: 0 0 12px;
}
#workspace[data-page="cart"] .cartline .thumb {
  width: 64px;
  height: 64px;
}
#workspace[data-page="cart"] .cartline b {
  min-width: 0;
  font-size: 15px;
}
#workspace[data-page="cart"] .cartline input[type="checkbox"] {
  margin: 0;
}
#workspace[data-page="cart"] .cartline input[type="number"] {
  min-height: 38px;
  width: 100%;
  padding: 6px;
  text-align: center;
}
#workspace[data-page="cart"] aside.panel {
  padding: 20px;
}
@media (max-width: 980px) {
  #workspace[data-page="cart"] .split {
    grid-template-columns: minmax(0, 1fr);
    gap: 4px;
  }
}

@media (max-width: 640px) {
  #workspace[data-page="cart"] .cartline {
    grid-template-columns: 18px 54px minmax(0, 1fr) auto;
    gap: 10px 8px;
    padding: 12px;
  }
  #workspace[data-page="cart"] .cartline .thumb {
    width: 54px;
    height: 54px;
  }
  #workspace[data-page="cart"] .cartline b {
    grid-column: 3/5;
  }
  #workspace[data-page="cart"] .cartline input[type="number"] {
    grid-column: 2;
  }
  #workspace[data-page="cart"] .cartline .subtotal {
    padding-right: 6px;
  }
}

.stepper {
  display: flex;
  align-items: center;
  border-radius: 10px;
  border: 1px solid #dce7dd;
  overflow: hidden;
}
.stepper button {
  font-size: 19px;
  flex: none;
  width: 32px;
  height: 36px;
  color: #276e3c;
  background: #f3f8f2;
}
#workspace .stepper input[type="number"] {
  margin: 0;
  border: none;
  min-height: 36px;
  width: 40px;
  text-align: center;
  padding: 0;
  appearance: textfield;
}
@media (max-width: 710px) {
  .purchase-row .stepper {
    grid-column: 2/4;
    grid-row: 2;
    justify-self: start;
  }
}

.km-cart {
  grid-template-columns: minmax(0, 2fr) minmax(305px, 1fr);
}
.km-cart .km-sheet {
  background: linear-gradient(90deg, var(--primary), var(--mint)) top/100% 4px no-repeat white;
}
.km-cart aside.km-sheet {
  background-image: linear-gradient(270deg, var(--primary), var(--mint));
}
.km-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 13% 108px 15%;
  align-items: center;
  text-align: center;
  gap: 10px;
  font-size: 15px;
  padding: 18px 12px;
}
.km-grid > :first-child {
  text-align: left;
}
.km-product {
  gap: 9px;
}
.km-product img {
  width: clamp(54px, 5vw, 82px);
  height: auto;
  aspect-ratio: 1;
  box-shadow: 0 4px 12px #123a2010;
}
.km-product small {
  font-size: 12px;
  padding: 2px 6px;
  margin: 6px 0;
}
#workspace .km-product button {
  background: none;
  color: var(--muted);
  padding: 0;
  font-size: 13px;
}
.km-product svg {
  vertical-align: middle;
}
.km-grid .stepper {
  border-radius: 30px;
  background: white;
}
.km-grid .stepper button {
  background: white;
  border-radius: 50%;
}
.km-grid .stepper button:hover {
  background: var(--soft);
}
.km-bottom {
  border-top: 1px solid var(--line);
  padding-top: 20px;
  margin-top: 20px;
}
#workspace .km-bottom select {
  flex: 1 1 160px;
  border-radius: 30px;
}
#workspace .km-cart h3 {
  margin: 0 0 22px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--line);
  background: linear-gradient(var(--primary), var(--primary)) bottom left/46px 2px no-repeat;
  font-size: 21px;
}
#workspace .km-product input {
  width: 17px;
  height: 17px;
  min-height: 0;
  margin: 0;
  flex: none;
  accent-color: var(--primary);
}
#workspace .km-cart aside > a {
  display: flex;
  justify-content: center;
  width: 100%;
  border-radius: 32px;
  margin-top: 12px;
}
@media (max-width: 1060px) {
  .km-cart {
    grid-template-columns: 100%;
  }
}

@media (max-width: 680px) {
  .km-grid.km-head {
    display: none;
  }
  .km-grid.km-item {
    grid-template-columns: 1fr 108px 1fr;
    gap: 12px 4px;
    font-size: 13px;
    padding: 14px 8px;
  }
  .km-product {
    grid-column: 1/-1;
  }
  .km-grid b:after {
    content: " / ชิ้น";
    font-size: 11px;
  }
  .km-bottom > * {
    flex: auto;
  }
  .km-product img {
    width: 60px;
  }
  .km-cart .km-sheet {
    padding: 12px;
  }
}

.cart-selection {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  padding-bottom: 14px;
}
#workspace .cart-selection label {
  display: flex;
  align-items: center;
  gap: 9px;
  min-height: 40px;
  cursor: pointer;
  font-size: 15px;
}
#workspace .cart-selection button {
  font-size: 14px;
  color: #a33930;
  background: transparent;
  padding: 9px 10px;
  border-radius: 9px;
}
#workspace .cart-selection button:hover:not(:disabled) {
  background: #fff2ef;
}
#workspace .cart-selection button:disabled {
  color: #757575;
  cursor: not-allowed;
}
@media (max-width: 420px) {
  #workspace .cart-selection label {
    font-size: 14px;
    gap: 6px;
  }
  #workspace .cart-selection button {
    padding-inline: 4px;
  }
  .cart-selection {
    padding-bottom: 0;
  }
}
````

## /pages/checkout/index.html

````html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <base href="../../" />
    <title>ยืนยันคำสั่งซื้อ | เกษตร Mall</title>
    <link rel="icon" href="assets/images/logonew.png" />
    <link rel="stylesheet" href="shared/css/tokens.css" />
    <link rel="stylesheet" href="shared/css/reset.css" />
    <link rel="stylesheet" href="shared/css/components.css" />
    <link rel="stylesheet" href="shared/css/layout.css" />
    <script type="module" src="shared/js/bootstrap.js"></script>
  </head>
  <body id="top" data-entry-page="checkout">
    <div id="app"></div>
    <noscript>กรุณาเปิด JavaScript เพื่อใช้งานเกษตร Mall</noscript>
  </body>
</html>
````

## /pages/checkout/script.js

````javascript
import { app } from "../../shared/js/context.js";

export function register() {
  app.checkout = function checkout() {
    const a = app.checkoutItems();
    if (!a.length) return app.cart();
    if (!app.quote(a, app.fee, app.s.coupons[app.chosen]).eligible) app.chosen = -1;
    const q = app.marketplaceQuote(a, app.fee, app.s.coupons[app.chosen]),
      ic = app.checkoutIcons;
    const count = a.reduce((n, x) => n + x.q, 0);
    const heading = (key, label) => `<h3><i>${ic[key]}</i>${label}</h3>`;
    const address = app
      .shippingCard("checkout")
      .replace("<h3>ที่อยู่จัดส่งหลัก</h3>", heading("geo-alt", "ที่อยู่จัดส่ง"));
    return `<div class="checkout-bar"><h2>ยืนยันคำสั่งซื้อ</h2>
 <div class="checkout-progress" aria-label="ขั้นตอนการสั่งซื้อ"><span>${ic["check-circle-fill"]} เลือกสินค้า</span><b aria-current="step">2　ตรวจสอบรายการ</b><span>3　ชำระเงิน</span></div></div>
 <div class="purchase checkout-grid">
 <div class="purchase-left">
 <section class="order-box destination">${address}</section>
 <section class="order-box basket-review"><div class="order-head">${heading("bag-check", "รายการสินค้า")}</div>
 ${app.shopOrderSummary(a)}</section>
 <section class="order-box">${heading("truck", "วิธีจัดส่ง")}<p>ค่าส่งต่อร้าน · ${app.shopGroups(a).length} ร้าน · แยกคำสั่งซื้อและพัสดุตามร้าน</p>${app.deliveryOptions()}</section>
 </div>
 <aside class="order-box checkout-bill">
 ${heading("receipt", "สรุปคำสั่งซื้อ")}
 <div class="bill-coupon"><div class="order-head"><label for="coupon">${ic["ticket-perforated"]} คูปองส่วนลด</label>${app.link("coupons", "เก็บคูปอง", "manage")}</div>
 <select id="coupon"><option value="-1">ไม่ใช้คูปอง</option>${app.s.coupons.map((c, i) => `<option value="${i}" ${i === app.chosen ? "selected" : ""} ${app.quote(a, app.fee, c).eligible ? "" : "disabled"}>${app.esc(c.name)} · ${app.esc(c.discount)}</option>`).join("")}</select></div>
 <div class="bill-lines" aria-live="polite">${app
   .summary(q)
   .replace("ราคาสินค้า", "ราคาสินค้า (" + count + " ชิ้น)")
   .replace("ยอดรวม", "ยอดชำระทั้งหมด")}</div>
 <div class="pay-method">${ic["qr-code"]} QR Code <span>ไม่มีค่าธรรมเนียม</span></div>
 ${app.s.addresses.length ? app.btn("order", "ยืนยันและแสดง QR Code") : app.link("addresses/checkout", "เพิ่มที่อยู่จัดส่ง", "cta")}
 <div class="bill-note">รายการนี้อยู่ในเครื่องเท่านั้น ไม่มีการโอนเงินหรือจัดส่งจริง</div>
 </aside></div>`;
  };
}
````

## /pages/checkout/style.css

````css
/* pages/checkout/style.css */
#workspace[data-page="checkout"] h2 {
  font-size: 23px;
}
#workspace[data-page="checkout"] .checkout-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin: 3px 0 22px;
}
#workspace[data-page="checkout"] .checkout-bar h2 {
  font-size: 28px;
  margin: 0;
}
.checkout-progress {
  color: #627467;
  font-size: 14px;
}
.checkout-progress span:first-child {
  color: var(--g);
}
.checkout-progress b {
  padding: 6px 14px;
  border-radius: 30px;
  background: #dff1e2;
  color: #185e32;
}
.checkout-grid.purchase {
  grid-template-columns: minmax(0, 1.8fr) minmax(340px, 1fr);
  gap: 24px;
}
.checkout-grid .order-box {
  padding: 21px 24px;
  border-color: #e0eae2;
  box-shadow: 0 4px 14px #17442b05;
}
.checkout-grid h3 i {
  display: grid;
  place-items: center;
  background: #edf7ed;
  color: #24783d;
  border-radius: 11px;
  width: 36px;
  height: 36px;
  font-size: 16px;
}
.checkout-grid .manage {
  padding: 5px 10px;
  border-radius: 8px;
  background: #f1f7f1;
  font-size: 14px;
}
.checkout-grid .ship-card > .order-head {
  margin-bottom: 14px;
}
.checkout-grid .ship-card > b {
  font-size: 17px;
}
.checkout-grid .ship-card > div:last-child {
  color: #596b61;
  font-size: 15px;
}
.checkout-grid .purchase-row .thumb {
  background: #f7f9f6;
  border-radius: 12px;
  padding: 4px;
}
.checkout-grid .purchase-row .units {
  background: #f3f6f3;
  padding: 3px 10px;
  border-radius: 8px;
  font-size: 14px;
}
.checkout-grid .purchase-row strong {
  font-size: 18px;
}
#workspace .checkout-bill {
  border-top: 4px solid #26753d;
}
.bill-coupon {
  margin: 18px 0;
  padding: 16px 0;
  border-block: 1px solid #e8eee7;
}
.bill-coupon svg {
  color: var(--g);
  margin-right: 5px;
}
#workspace .bill-coupon select {
  font-size: 15px;
  margin-top: 10px;
}
#workspace .bill-coupon select:focus {
  border-color: #287a39;
  outline: 2px solid #287a39;
  outline-offset: 2px;
}
#workspace .bill-lines p {
  font-size: 15px;
  color: #526258;
  margin: 10px 0;
}
.bill-lines b {
  color: #183d2a;
  font-variant-numeric: tabular-nums;
}
#workspace .bill-lines p:last-child {
  border-top: 1px dashed #bed0c2;
  margin-top: 16px;
  padding-top: 15px;
  font-size: 17px;
  font-weight: 500;
  color: #183d2a;
}
.bill-lines p:last-child b {
  font-size: 29px;
  color: #196937;
}
.pay-method {
  margin: 16px 0;
  padding: 12px;
  background: #f6f8f6;
  border-radius: 10px;
  font-weight: 500;
}
.bill-note {
  text-align: center;
  margin-top: 10px;
}
#workspace .checkout-bill .cta {
  width: 100%;
  min-height: 48px;
  font-size: 16px;
  background: #206d37;
}
#workspace .checkout-bill .cta:hover {
  background: #15552a;
}
@media (min-width: 941px) {
  .checkout-bill {
    position: sticky;
    top: 80px;
  }
}

@media (max-width: 940px) {
  .checkout-grid.purchase {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }
  .checkout-grid {
    padding-bottom: 52px;
  }
}

@media (max-width: 700px) {
  #workspace[data-page="checkout"] .checkout-bar {
    align-items: start;
    flex-direction: column;
    margin-bottom: 16px;
  }
  .checkout-progress {
    font-size: 12px;
    gap: 5px;
  }
  .checkout-progress b {
    padding: 5px 8px;
  }
  .checkout-grid .order-box {
    padding: 16px;
  }
  .checkout-grid .purchase-row .units {
    justify-self: start;
  }
  .checkout-grid .manage {
    font-size: 13px;
  }
  #workspace[data-page="checkout"] .checkout-bar h2 {
    font-size: 24px;
  }
}

@media (max-width: 370px) {
  .checkout-progress {
    flex-wrap: wrap;
  }
  .checkout-grid h3 i {
    display: none;
  }
}

@media (max-width: 700px) {
  body:has(#workspace:is([data-page="checkout"], .checkout-address)) #assistant:not([hidden]) {
    position: static;
    display: flex;
    align-items: center;
    justify-content: center;
    width: fit-content;
    height: auto;
    margin: 0 auto 20px;
    border-radius: 30px;
    padding: 4px 12px;
    gap: 6px;
  }
  body:has(#workspace:is([data-page="checkout"], .checkout-address)) #assistant img {
    width: 34px;
  }
  body:has(#workspace:is([data-page="checkout"], .checkout-address)) #assistant b {
    position: static;
  }
  .checkout-grid {
    padding-bottom: 12px;
  }
}

#workspace .bill-coupon select {
  border-radius: 10px;
  appearance: none;
  padding-right: 42px;
  text-overflow: ellipsis;
  background: white
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpath d='M3 6l5 5 5-5' fill='none' stroke='%23193a29' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")
    no-repeat right 14px center;
}
@media (forced-colors: active) {
  #workspace .bill-coupon select {
    appearance: auto;
    background-image: none;
  }
}

body:has(#workspace:is([data-page="checkout"], .checkout-address)) #assistant {
  transition: none;
}
````

## /pages/coupons/index.html

````html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <base href="../../" />
    <title>คูปองวันนี้ | เกษตร Mall</title>
    <link rel="icon" href="assets/images/logonew.png" />
    <link rel="stylesheet" href="shared/css/tokens.css" />
    <link rel="stylesheet" href="shared/css/reset.css" />
    <link rel="stylesheet" href="shared/css/components.css" />
    <link rel="stylesheet" href="shared/css/layout.css" />
    <script type="module" src="shared/js/bootstrap.js"></script>
  </head>
  <body id="top" data-entry-page="coupons">
    <div id="app"></div>
    <noscript>กรุณาเปิด JavaScript เพื่อใช้งานเกษตร Mall</noscript>
  </body>
</html>
````

## /pages/coupons/script.js

````javascript
import { app } from "../../shared/js/context.js";

export function register() {
  app.couponTicket = function couponTicket(c, i) {
    const owned = i === undefined || app.s.coupons.some((x) => x.name === c.name);
    return `<div class="voucher"><div class="voucher-value">${app.accountIcons["ticket-perforated"]}<strong>${app.esc(c.discount)}</strong></div><div class="voucher-info"><b>${app.esc(c.name)}</b><div>${c.minimumOrderTotal ? "ซื้อขั้นต่ำ " + app.money(c.minimumOrderTotal) : "ไม่มีขั้นต่ำ"}</div>${c.eligibleKeywords.length ? `<div>${app.esc(c.eligibleKeywords.join(" · "))}</div>` : ""}</div>${owned ? "<span>✓ " + (i === undefined ? "เก็บแล้ว" : "มีแล้ว") + "</span>" : app.btn("collect", "เก็บ", "cta", i)}</div>`;
  };

  app.coupons = function coupons() {
    const claimed = app.s.last === app.date(),
      done = claimed ? app.s.days : app.s.days % app.dailyRewards.length;
    const current = claimed ? done - 1 : done;
    const today = app.dailyRewards[current];
    return `<div class="coupon-page"><h2>คูปองวันนี้</h2>
<section class="reward-week"><div class="reward-top"><div><strong>${claimed ? "รับแล้ววันนี้" : "เช็กอินรับ"} · ${today.discount}</strong><div>วันที่ ${current + 1} จาก 7 วัน · ${today.minimumOrderTotal ? "ซื้อขั้นต่ำ " + app.money(today.minimumOrderTotal) : "ไม่มีขั้นต่ำ"}</div></div>
${claimed ? "<span>✓ เช็กอินแล้ว</span>" : app.btn("claim", "เช็กอินวันนี้")}</div>
<div class="reward-days">${app.dailyRewards.map((r, i) => `<div class="${i < done ? "earned" : i === current ? "today" : ""}"><span>${i === current ? "วันนี้" : "วันที่ " + (i + 1)}</span>${i < done ? app.checkoutIcons["check-circle-fill"] : i === 2 ? app.checkoutIcons.truck : app.accountIcons["ticket-perforated"]}<b>${r.discount}</b></div>`).join("")}</div></section>
<h3>คูปองของฉัน <span>${app.s.coupons.length}</span></h3>
${app.s.coupons.length ? `<div class="voucher-list">${app.s.coupons.map((c) => app.couponTicket(c)).join("")}</div>` : '<div class="voucher-empty">ยังไม่มีคูปอง เช็กอินหรือเลือกเก็บคูปองด้านล่างได้เลย</div>'}
<h3>เก็บคูปอง</h3><div class="voucher-list">${app.offers.map(app.couponTicket).join("")}</div></div>`;
  };
}
````

## /pages/coupons/style.css

````css
/* pages/coupons/style.css */
@media (max-width: 600px) {
  #workspace[data-page="coupons"] .grid {
    grid-template-columns: 1fr;
  }
}

.coupon-page {
  container-type: inline-size;
}
#workspace .coupon-page h2 {
  margin: 0 0 16px;
}
#workspace .coupon-page h3 {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  margin: 26px 0 12px;
}
.coupon-page h3 span {
  background: var(--soft);
  color: var(--dark);
  border-radius: 18px;
  font-size: 14px;
  padding: 1px 10px;
}
.reward-week {
  background: linear-gradient(120deg, #ebf7eb, #f9fbef);
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 20px;
}
.reward-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
  color: #496751;
  font-size: 14px;
}
.reward-top strong {
  color: var(--dark);
  font-size: 21px;
}
.reward-days {
  display: grid;
  grid-template-columns: repeat(7, minmax(0, 1fr));
  gap: 8px;
  margin-top: 18px;
}
.reward-days > div {
  padding: 11px 0;
  border-radius: 12px;
  background: white;
  color: #59715e;
  font-size: 13px;
}
.reward-days b {
  font-size: 16px;
}
.reward-days .today {
  background: var(--primary);
  color: white;
  box-shadow: 0 4px 10px #216a2424;
}
.reward-days .today svg {
  color: white;
}
.reward-days .earned {
  background: var(--mint);
  color: var(--dark);
}
.voucher-empty {
  padding: 20px;
  text-align: center;
  color: var(--muted);
  border: 1px dashed #cddfcc;
  border-radius: 12px;
  font-size: 14px;
}
.voucher-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 330px), 1fr));
  gap: 14px;
}
.voucher {
  display: grid;
  grid-template-columns: 80px 1fr auto;
  align-items: center;
  gap: 12px;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid var(--line);
  padding-right: 12px;
  font-size: 13px;
  color: #5c7061;
}
.voucher-value {
  align-self: stretch;
  background: var(--soft);
  min-height: 98px;
  border-right: 1px dashed #afcfb2;
  color: var(--dark);
  font-size: 19px;
}
.voucher-info {
  padding: 14px 0;
  line-height: 1.6;
}
.voucher-info b {
  font-size: 15px;
  color: #193a29;
}
#workspace .voucher .cta {
  min-width: 0;
  min-height: 36px;
  padding: 6px 14px;
  font-size: 14px;
  border-radius: 20px;
}
@container (max-width:540px) {
  .reward-week {
    padding: 12px;
  }
  .reward-days {
    grid-template-columns: repeat(4, 1fr);
    gap: 6px;
  }
  .reward-days > div:last-child {
    grid-column: span 2;
  }
  .reward-top strong {
    font-size: 18px;
  }
  #workspace .reward-top button {
    width: 100%;
  }
  .voucher {
    grid-template-columns: 60px 1fr auto;
    gap: 7px;
    padding-right: 6px;
  }
  .voucher-value {
    font-size: 16px;
  }
  #workspace .voucher .cta {
    padding: 6px 10px;
  }
}
````

## /pages/farm/index.html

````html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <base href="../../" />
    <title>รับปุ๋ยฟรี | เกษตร Mall</title>
    <link rel="icon" href="assets/images/logonew.png" />
    <link rel="stylesheet" href="shared/css/tokens.css" />
    <link rel="stylesheet" href="shared/css/reset.css" />
    <link rel="stylesheet" href="shared/css/components.css" />
    <link rel="stylesheet" href="shared/css/layout.css" />
    <script type="module" src="shared/js/bootstrap.js"></script>
  </head>
  <body id="top" data-entry-page="farm">
    <div id="app"></div>
    <noscript>กรุณาเปิด JavaScript เพื่อใช้งานเกษตร Mall</noscript>
  </body>
</html>
````

## /pages/farm/script.js

````javascript
import { app } from "../../shared/js/context.js";

export function register() {
  app.farm = function farm() {
    return app.box(
      "รับปุ๋ยฟรี",
      app.s.farm
        ? `<div class="farm-result"><div class="farm-estimate"><span>จำนวนปุ๋ยโดยประมาณ</span><strong>${Math.min(10, app.s.farm.area)} <small>กระสอบ</small></strong></div><dl>${Object.entries(
            {
              kind: "ประเภทการเกษตร",
              crop: "ผลผลิตหลัก",
              area: "พื้นที่ (ไร่)",
              trend: "แนวโน้มการผลิต",
              reason: "เหตุผล",
            },
          )
            .map(
              ([key, label]) =>
                `<div><dt>${label}</dt><dd>${app.esc(app.s.farm[key] || "—")}</dd></div>`,
            )
            .join(
              "",
            )}</dl><div class="farm-address"><b>ที่อยู่จัดส่ง</b><p>${app.esc(app.s.addresses[0] || "ยังไม่ได้เพิ่มที่อยู่จัดส่ง")}</p></div><div class="farm-actions">${app.link("addresses", "จัดการที่อยู่")}${app.btn("recalc", "คำนวณใหม่")}</div></div>`
        : app.form(
            "farm",
            app.field("kind", "ประเภทการเกษตร") +
              app.field("crop", "ผลผลิตหลัก") +
              app.field(
                "area",
                "พื้นที่ (ไร่) • 1 กระสอบต่อไร่ สูงสุด 10",
                1,
                "number",
                'min="1" required',
              ) +
              app.field("trend", "แนวโน้มการผลิต") +
              app.field("reason", "เหตุผล"),
            "คำนวณจำนวนกระสอบ",
          ),
    );
  };
}
````

## /pages/farm/style.css

````css
/* pages/farm/style.css */
.farm-estimate {
  padding: 20px 24px;
  border-radius: 14px;
  background: #edf6ed;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.farm-estimate strong {
  font-size: 32px;
  color: #287a39;
}
.farm-estimate small {
  font-size: 16px;
}
.farm-result dl {
  margin: 22px 0;
}
.farm-result dl > div {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 20px;
  padding: 12px 0;
  border-bottom: 1px solid #edf1ed;
}
.farm-result dt {
  color: #637367;
}
.farm-result dd {
  margin: 0;
  overflow-wrap: anywhere;
}
.farm-address {
  padding-top: 6px;
}
.farm-actions {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-top: 24px;
}
@media (max-width: 540px) {
  .farm-estimate {
    flex-wrap: wrap;
  }
}
````

## /pages/forgot/index.html

````html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <base href="../../" />
    <title>forgot | เกษตร Mall</title>
    <link rel="icon" href="assets/images/logonew.png" />
    <link rel="stylesheet" href="shared/css/tokens.css" />
    <link rel="stylesheet" href="shared/css/reset.css" />
    <link rel="stylesheet" href="shared/css/components.css" />
    <link rel="stylesheet" href="shared/css/layout.css" />
    <script type="module" src="shared/js/bootstrap.js"></script>
  </head>
  <body id="top" data-entry-page="forgot">
    <div id="app"></div>
    <noscript>กรุณาเปิด JavaScript เพื่อใช้งานเกษตร Mall</noscript>
  </body>
</html>
````

## /pages/forgot/script.js

````javascript
import { app } from "../../shared/js/context.js";

export function register() {
  app.forgotPage = () => app.auth();
}
````

## /pages/forgot/style.css

````css
/* pages/forgot/style.css */
````

## /pages/home/script.js

````javascript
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
````

## /pages/home/style.css

````css
/* pages/home/style.css */
.hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  padding-block: clamp(52px, 6.9vw, 100px);
}
.hero > div:first-child {
  animation: up 0.8s;
}
.floating:hover {
  scale: 1.06;
}
.floating img {
  width: 48px;
  height: 56px;
  object-fit: contain;
}
.floating strong {
  display: block;
}
.floating:first-of-type {
  top: 20%;
  left: 0;
}
.floating:nth-of-type(2) {
  bottom: 15%;
  right: 0;
  animation-delay: -2s;
}
@media (max-width: 1100px) {
  .floating {
    padding: 7px;
    font-size: 12px;
  }
  .floating img {
    width: 32px;
    height: 38px;
  }
}

@media (max-width: 900px) {
  .hero {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 40px;
  }
}

@media (max-width: 620px) {
  .hero {
    padding: 34px 0;
  }
  .hero p {
    font-size: 15px;
  }
  .floating {
    font-size: 10px;
    gap: 4px;
  }
  .floating:first-of-type {
    top: 30%;
  }
}

.best-slider {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 12px;
}
.best-slider button {
  border: 1px solid var(--line);
  background: var(--soft);
  color: var(--g);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  font:
    28px/1 Arial,
    sans-serif;
  cursor: pointer;
}
.best-slider button:hover {
  background: var(--g);
  color: white;
}
#best-track {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc((100% - 48px) / 4);
  gap: 16px;
  padding-block: 8px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}
#best-track .product {
  scroll-snap-align: start;
}
@media (prefers-reduced-motion: no-preference) {
  #best-track {
    scroll-behavior: smooth;
  }
}

@media (max-width: 1000px) {
  #best-track {
    grid-auto-columns: calc((100% - 32px) / 3);
  }
}

@media (max-width: 760px) {
  #best-track {
    grid-auto-columns: calc((100% - 10px) / 2);
    gap: 10px;
  }
  .best-slider {
    gap: 5px;
  }
  .best-slider button {
    width: 32px;
    height: 32px;
  }
}

@media (max-width: 440px) {
  #best-track {
    grid-auto-columns: 100%;
  }
}

@scope (:is(#workspace,#chatRoot)) {
  .hero {
    border-radius: 24px;
    padding: clamp(30px, 5vw, 70px);
    color: white;
  }
  .hero h1 {
    font-size: clamp(32px, 4vw, 58px);
    font-weight: 600;
    line-height: 1.22;
    margin: 16px 0;
  }
  .hero span {
    color: var(--gold);
  }
  .hero p {
    margin-bottom: 24px;
  }
  .hero .cta {
    background: var(--accent);
    color: var(--ink);
  }
  .hero .cta:hover {
    background: var(--gold);
  }
  @media (max-width: 720px) {
    .hero {
      background-position: 63% center;

      padding: 30px 18px;
    }
    .hero p {
      max-width: 200px;
    }
    .hero h1 {
      font-size: 30px;
    }
  }

  .hero {
    display: flex;
    position: relative;
    align-items: center;
    overflow: hidden;
    background:
      radial-gradient(circle at 79% 55%, #e5efac 0 17%, #b9dd822b 17.1% 24%, transparent 24.1%),
      linear-gradient(115deg, #073e32, #236841 59%, #7eaf57);
  }
  @media (max-width: 720px) {
    .hero {
      background: linear-gradient(120deg, #073e32, #45854b);
    }
    .hero h1 {
      font-size: clamp(24px, 6.5vw, 34px);
    }
    .hero p {
      font-size: 14px;
      max-width: 56%;
    }
    .hero .cta {
      font-size: 14px;
      padding: 10px 14px;
    }
  }
}
````

## /pages/login/index.html

````html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <base href="../../" />
    <title>เข้าสู่ระบบ | เกษตร Mall</title>
    <link rel="icon" href="assets/images/logonew.png" />
    <link rel="stylesheet" href="shared/css/tokens.css" />
    <link rel="stylesheet" href="shared/css/reset.css" />
    <link rel="stylesheet" href="shared/css/components.css" />
    <link rel="stylesheet" href="shared/css/layout.css" />
    <script type="module" src="shared/js/bootstrap.js"></script>
  </head>
  <body id="top" data-entry-page="login">
    <div id="app"></div>
    <noscript>กรุณาเปิด JavaScript เพื่อใช้งานเกษตร Mall</noscript>
  </body>
</html>
````

## /pages/login/script.js

````javascript
import { app } from "../../shared/js/context.js";

export function register() {
  app.loginPage = () => app.auth();
}
````

## /pages/login/style.css

````css
/* pages/login/style.css */
#workspace[data-page="login"] .access {
  display: block;
  max-width: 490px;
}
#workspace[data-page="login"] .access-body {
  padding: clamp(22px, 4vw, 38px);
}
#workspace[data-page="login"] .seal {
  display: block;
  width: 108px;
  margin: 0 auto 12px;
}
#workspace[data-page="login"] .access-body > :is(h2, p) {
  text-align: center;
}
````

## /pages/news/index.html

````html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <base href="../../" />
    <title>news | เกษตร Mall</title>
    <link rel="icon" href="assets/images/logonew.png" />
    <link rel="stylesheet" href="shared/css/tokens.css" />
    <link rel="stylesheet" href="shared/css/reset.css" />
    <link rel="stylesheet" href="shared/css/components.css" />
    <link rel="stylesheet" href="shared/css/layout.css" />
    <script type="module" src="shared/js/bootstrap.js"></script>
  </head>
  <body id="top" data-entry-page="news">
    <div id="app"></div>
    <noscript>กรุณาเปิด JavaScript เพื่อใช้งานเกษตร Mall</noscript>
  </body>
</html>
````

## /pages/news/script.js

````javascript
import { app } from "../../shared/js/context.js";

export function register() {
  app.newsPage = () => app.title("ข่าวกรมส่งเสริมการเกษตร") + '<div id="feed">กำลังโหลด…</div>';
}
````

## /pages/news/style.css

````css
/* pages/news/style.css */
````

## /pages/notes/index.html

````html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <base href="../../" />
    <title>การแจ้งเตือน | เกษตร Mall</title>
    <link rel="icon" href="assets/images/logonew.png" />
    <link rel="stylesheet" href="shared/css/tokens.css" />
    <link rel="stylesheet" href="shared/css/reset.css" />
    <link rel="stylesheet" href="shared/css/components.css" />
    <link rel="stylesheet" href="shared/css/layout.css" />
    <script type="module" src="shared/js/bootstrap.js"></script>
  </head>
  <body id="top" data-entry-page="notes">
    <div id="app"></div>
    <noscript>กรุณาเปิด JavaScript เพื่อใช้งานเกษตร Mall</noscript>
  </body>
</html>
````

## /pages/notes/script.js

````javascript
import { app } from "../../shared/js/context.js";

export function register() {
  app.notices = function notices() {
    const unread = app.s.notes.filter((n) => !n.read).length;
    const date = new Intl.DateTimeFormat("th-TH", { dateStyle: "medium", timeStyle: "short" });
    const rows = app.s.notes
      .map((n, i) => {
        const coupon = n.t.includes("คูปอง");
        const order = n.t.includes("KM");
        const icon = coupon ? "ticket-perforated" : order ? "box-seam" : "bell";
        const label = coupon ? "คูปอง" : order ? "คำสั่งซื้อ" : "ทั่วไป";
        const message = app.esc(n.t.replace(/ \(ในเครื่อง\)$/, ""));
        const tag = n.read ? "div" : "button";
        return `<li class="notice-row ${n.read ? "" : "fresh"}">
      <${tag} class="notice-body" ${n.read ? "" : 'type="button" data-do="seen" data-v="' + i + '" title="ทำเครื่องหมายว่าอ่านแล้ว"'}>
        <span class="notice-icon ${coupon ? "voucher-icon" : ""}">${app.accountIcons[icon]}</span>
        <span class="notice-text"><span class="notice-meta">${label}${n.read ? "" : "<b>ใหม่</b>"}
        ${n.createdAt ? "<time>" + date.format(n.createdAt) + "</time>" : ""}</span>${message}</span>
      </${tag}>
      <button type="button" class="notice-delete" data-do="delnote" data-v="${i}" aria-label="ลบการแจ้งเตือน ${message}" title="ลบการแจ้งเตือน">
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/></svg>
      </button></li>`;
      })
      .join("");
    return `<section class="notice-center">
    <div class="notice-top"><h2>การแจ้งเตือน</h2>
    ${unread ? '<button type="button" data-do="read">อ่านทั้งหมด</button>' : ""}</div>
    ${
      rows
        ? `<div class="notice-summary" role="status">${app.accountIcons.bell}${unread ? "ยังไม่ได้อ่าน " + unread + " รายการ" : "อ่านครบแล้ว"}</div><ul>${rows}</ul>`
        : `<div class="notice-empty"><span class="notice-icon">${app.accountIcons.bell}</span><strong>ยังไม่มีการแจ้งเตือน</strong>เมื่อมีความเคลื่อนไหวของคำสั่งซื้อหรือคูปองใหม่ คุณจะเห็นที่นี่</div>`
    }
  </section>`;
  };
}
````

## /pages/notes/style.css

````css
/* pages/notes/style.css */
.notice-center {
  max-width: 860px;
  margin: auto;
  color: #193a29;
}
.notice-top {
  justify-content: space-between;
  margin-bottom: 18px;
}
#workspace .notice-top h2 {
  margin: 0;
}
#workspace .notice-center button {
  font: inherit;
  border: 0;
  cursor: pointer;
  background: transparent;
  color: inherit;
  padding: 0;
}
#workspace .notice-top button {
  background: #edf7ed;
  color: #226d34;
  border-radius: 12px;
  padding: 10px 16px;
  font-size: 14px;
  font-weight: 600;
}
.notice-center ul {
  list-style: none;
  margin: 0;
  padding: 0;
  border: 1px solid #dcebdc;
  border-top: none;
  border-radius: 0 0 16px 16px;
  overflow: hidden;
  box-shadow: 0 8px 30px #163d2408;
}
.notice-row {
  padding-right: 14px;
  gap: 0;
}
.notice-row + .notice-row {
  border-top: 1px solid #e7eee7;
}
.notice-row.fresh {
  background: #f9fdf8;
  box-shadow: inset 3px 0 #2e8038;
}
#workspace .notice-row .notice-body {
  display: flex;
  flex: 1;
  min-width: 0;
  text-align: left;
  gap: 16px;
  padding: 19px 22px;
  white-space: normal;
  line-height: 1.6;
  font-size: 15px;
  border-radius: 0;
}
#workspace .fresh .notice-body {
  font-weight: 600;
}
.notice-icon {
  background: #e7f4e9;
  color: #247239;
}
.notice-icon svg {
  width: 22px;
  height: 22px;
}
.notice-text {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}
.notice-meta {
  flex-wrap: wrap;
  gap: 5px 9px;
  font-size: 13px;
  color: #576e60;
  margin-bottom: 4px;
  font-weight: 400;
}
.notice-meta b {
  font-size: 12px;
  color: #237032;
  background: #def2dd;
  border-radius: 16px;
  padding: 1px 9px;
}
.notice-meta time {
  margin-left: auto;
  font-size: 12px;
}
#workspace .notice-delete {
  color: #718078;
}
#workspace .notice-delete:hover {
  background: #fff1ee;
  color: #b63323;
}
.notice-empty {
  flex-direction: column;
  text-align: center;
  padding: 54px 22px;
  background: white;
  border-radius: 16px;
  color: #607266;
}
.notice-empty strong {
  font-size: 18px;
  color: #193a29;
}
.notice-empty .notice-icon {
  width: 68px;
  height: 68px;
  margin-bottom: 6px;
}
.notice-empty svg {
  width: 32px;
  height: 32px;
}
@media (max-width: 540px) {
  .notice-row {
    padding-right: 4px;
  }
  #workspace .notice-row .notice-body {
    padding: 16px 4px 16px 12px;
    gap: 10px;
    align-items: flex-start;
  }
  .notice-meta time {
    width: 100%;
  }
  .notice-row .notice-icon {
    width: 36px;
    height: 36px;
  }
  #workspace .notice-top button {
    padding: 10px;
    font-size: 13px;
  }
}

.notice-center {
  max-width: 1100px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 18px;
  padding: 28px;
  box-shadow: 0 5px 24px #163d2108;
}
.notice-top {
  margin-bottom: 8px;
}
.notice-summary {
  border: 0;
  background: transparent;
  padding: 0 0 22px;
  border-radius: 0;
  color: #68766c;
}
.notice-summary > svg {
  display: none;
}
.notice-center ul {
  border: 0;
  border-radius: 0;
  box-shadow: none;
  border-top: 1px solid #e7eee7;
}
.notice-row.fresh {
  background: white;
  box-shadow: none;
}
#workspace .notice-row .notice-body {
  padding: 22px 12px 22px 0;
  font-weight: 400;
}
.notice-row .notice-icon {
  border-radius: 12px;
  background: #f0f6ef;
}
.notice-row {
  padding-right: 0;
}
.notice-meta time {
  margin-left: 0;
}
.notice-meta {
  gap: 10px;
}
#workspace .notice-delete {
  color: #87958b;
}
.notice-empty {
  border: 0;
}
@media (max-width: 540px) {
  .notice-center {
    padding: 18px;
  }
  .notice-top {
    gap: 8px;
  }
  #workspace .notice-top h2 {
    font-size: 22px;
  }
}
````

## /pages/order/index.html

````html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <base href="../../" />
    <title>รายละเอียดคำสั่งซื้อ | เกษตร Mall</title>
    <link rel="icon" href="assets/images/logonew.png" />
    <link rel="stylesheet" href="shared/css/tokens.css" />
    <link rel="stylesheet" href="shared/css/reset.css" />
    <link rel="stylesheet" href="shared/css/components.css" />
    <link rel="stylesheet" href="shared/css/layout.css" />
    <script type="module" src="shared/js/bootstrap.js"></script>
  </head>
  <body id="top" data-entry-page="order">
    <div id="app"></div>
    <noscript>กรุณาเปิด JavaScript เพื่อใช้งานเกษตร Mall</noscript>
  </body>
</html>
````

## /pages/order/script.js

````javascript
import { app } from "../../shared/js/context.js";
export function register() {
  app.order = () => app.orderDetail();
}
````

## /pages/order/style.css

````css
/* pages/order/style.css */
````

## /pages/orders/index.html

````html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <base href="../../" />
    <title>คำสั่งซื้อของฉัน | เกษตร Mall</title>
    <link rel="icon" href="assets/images/logonew.png" />
    <link rel="stylesheet" href="shared/css/tokens.css" />
    <link rel="stylesheet" href="shared/css/reset.css" />
    <link rel="stylesheet" href="shared/css/components.css" />
    <link rel="stylesheet" href="shared/css/layout.css" />
    <script type="module" src="shared/js/bootstrap.js"></script>
  </head>
  <body id="top" data-entry-page="orders">
    <div id="app"></div>
    <noscript>กรุณาเปิด JavaScript เพื่อใช้งานเกษตร Mall</noscript>
  </body>
</html>
````

## /pages/orders/script.js

````javascript
import { app } from "../../shared/js/context.js";

export function register() {
  app.orders = function orders() {
    return `<section class="km-sheet"><div class="km-tools"><h2>คำสั่งซื้อของฉัน</h2><label><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-search" viewBox="0 0 16 16">
  <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>
</svg><input type="search" id="orderQuery" aria-label="ค้นหาคำสั่งซื้อ" placeholder="เลขคำสั่งซื้อหรือสินค้า"></label><select aria-label="กรองสถานะ" id="orderFilter"><option value="">ทุกสถานะ</option>${app.steps.map((x, i) => `<option value="${i}" ${app.id == i ? "selected" : ""}>${x}</option>`).join("")}</select></div>
${app.s.orders
  .map((o) => {
    const live = o.deadline && !o.returned;
    return `<section class="km-record" data-stage="${live ? o.stage : "other"}" data-query="${app.esc(app.orderRef(o) + " " + (o.shopName || "") + " " + o.items.map((p) => p.name).join(" "))}" ${app.id !== undefined && (!live || app.id != o.stage) ? "hidden" : ""}>
<div class="km-ref">เลขคำสั่งซื้อ <b>#${app.orderRef(o)}</b><time>${new Date(+o.id).toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "numeric" })}</time></div>
<p class="store-group-head"><b>${app.esc(o.shopName || "เกษตร Mall")}</b>${o.paymentId ? "<small>เลขซื้อรวม #" + app.purchaseRef(o) + "</small>" : ""}${o.mock ? "<small>ข้อมูลตัวอย่าง</small>" : ""}</p><div class="km-images">${o.items.map((p) => app.image(p)).join("")}</div>
<div class="km-line">สถานะ<div class="km-status"><small>${app.orderStatus(o)}</small></div></div><div class="km-line">จำนวนสินค้า<b>${o.items.reduce((n, p) => n + p.q, 0)} ชิ้น</b></div><div class="km-line">ยอดรวม<b>${app.money(o.sum)}</b></div>
<div class="km-buttons">${live ? `<button class="cta" aria-expanded="false" data-track>ติดตามคำสั่งซื้อ</button>` : ""}${app.link("order/" + o.id, "ดูรายละเอียด")}</div>
<ol class="order-track" hidden>${app.steps.map((x, i) => `<li class="${i <= o.stage ? "passed" : ""}">${x}${o.timestamps?.[i] ? " · " + new Date(o.timestamps[i]).toLocaleString("th-TH") : ""}</li>`).join("")}</ol></section>`;
  })
  .join("")}
<p id="noOrders" ${app.s.orders.some((o) => app.id === undefined || (o.deadline && !o.returned && app.id == o.stage)) ? "hidden" : ""}>ไม่พบคำสั่งซื้อ</p></section>`;
  };

  app.filterOrders = function filterOrders(e) {
    if (!["orderQuery", "orderFilter"].includes(e.target.id)) return;
    const key = document.getElementById("orderQuery").value.trim().toLowerCase().replace(/^#/, "");
    const stage = document.getElementById("orderFilter").value;
    document
      .querySelectorAll(".km-record")
      .forEach(
        (el) =>
          (el.hidden =
            !!(stage && stage !== el.dataset.stage) ||
            !el.dataset.query.toLowerCase().includes(key)),
      );
    document.getElementById("noOrders").hidden = !!document.querySelector(
      ".km-record:not([hidden])",
    );
  };
}
````

## /pages/orders/style.css

````css
/* pages/orders/style.css */
#workspace[data-page="orders"] a.panel {
  display: block;
}
.km-side {
  text-align: center;
}
.km-side small {
  margin: 8px auto 20px;
}
#workspace .km-tools h2 {
  margin: 0 auto 0 0;
  font-size: 23px;
}
.km-tools label {
  position: relative;
  min-width: 0;
}
.km-tools svg {
  position: absolute;
  top: 14px;
  left: 12px;
}
#workspace .km-tools input {
  padding-left: 36px;
  width: 218px;
  max-width: 100%;
}
.km-ref {
  padding-bottom: 16px;
  border-bottom: 1px dashed var(--line);
  font-size: 14px;
  color: var(--muted);
}
.km-ref time {
  margin-left: auto;
}
.km-images {
  margin: 18px 0;
}
.km-buttons {
  margin-top: 20px;
}
#workspace .km-buttons > * {
  flex: 1;
  padding: 9px 4px;
  text-align: center;
  font-size: 14px;
}
@media (max-width: 1060px) {
  .km-tools h2 {
    width: 100%;
  }
}

@media (max-width: 800px) {
  .km-orders {
    grid-template-columns: 100%;
  }
  .km-side {
    order: 2;
  }
  .km-side .km-links {
    grid-template-columns: 1fr 1fr;
  }
  .km-side .km-links a {
    padding: 8px;
    gap: 5px;
    font-size: 13px;
  }
}

@media (max-width: 680px) {
  .km-record {
    padding: 13px;
  }
  .km-ref {
    gap: 5px;
  }
  .km-buttons {
    gap: 6px;
  }
}

.km-status {
  display: flex;
  align-items: center;
  gap: 5px;
}
#workspace .km-status button {
  background: transparent;
  color: #687969;
  border-radius: 50%;
  padding: 0;
  width: 28px;
  height: 28px;
  font: bold 18px/1 sans-serif;
}
````

## /pages/pay/index.html

````html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <base href="../../" />
    <title>ชำระเงิน | เกษตร Mall</title>
    <link rel="icon" href="assets/images/logonew.png" />
    <link rel="stylesheet" href="shared/css/tokens.css" />
    <link rel="stylesheet" href="shared/css/reset.css" />
    <link rel="stylesheet" href="shared/css/components.css" />
    <link rel="stylesheet" href="shared/css/layout.css" />
    <script type="module" src="shared/js/bootstrap.js"></script>
  </head>
  <body id="top" data-entry-page="pay">
    <div id="app"></div>
    <noscript>กรุณาเปิด JavaScript เพื่อใช้งานเกษตร Mall</noscript>
  </body>
</html>
````

## /pages/pay/script.js

````javascript
import { app } from "../../shared/js/context.js";

export function register() {
  app.payPage = () => app.orderDetail();
}
````

## /pages/pay/style.css

````css
/* pages/pay/style.css */
````

## /pages/policy/index.html

````html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <base href="../../" />
    <title>policy | เกษตร Mall</title>
    <link rel="icon" href="assets/images/logonew.png" />
    <link rel="stylesheet" href="shared/css/tokens.css" />
    <link rel="stylesheet" href="shared/css/reset.css" />
    <link rel="stylesheet" href="shared/css/components.css" />
    <link rel="stylesheet" href="shared/css/layout.css" />
    <script type="module" src="shared/js/bootstrap.js"></script>
  </head>
  <body id="top" data-entry-page="policy">
    <div id="app"></div>
    <noscript>กรุณาเปิด JavaScript เพื่อใช้งานเกษตร Mall</noscript>
  </body>
</html>
````

## /pages/policy/script.js

````javascript
import { app } from "../../shared/js/context.js";

export function register() {
  app.policyPage = () => app.usagePolicy();
}
````

## /pages/policy/style.css

````css
/* pages/policy/style.css */
#workspace[data-page="policy"] .terms {
  max-height: none;
  overflow: visible;
}
````

## /pages/product/index.html

````html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <base href="../../" />
    <title>รายละเอียดสินค้า | เกษตร Mall</title>
    <link rel="icon" href="assets/images/logonew.png" />
    <link rel="stylesheet" href="shared/css/tokens.css" />
    <link rel="stylesheet" href="shared/css/reset.css" />
    <link rel="stylesheet" href="shared/css/components.css" />
    <link rel="stylesheet" href="shared/css/layout.css" />
    <script type="module" src="shared/js/bootstrap.js"></script>
  </head>
  <body id="top" data-entry-page="product">
    <div id="app"></div>
    <noscript>กรุณาเปิด JavaScript เพื่อใช้งานเกษตร Mall</noscript>
  </body>
</html>
````

## /pages/product/script.js

````javascript
import { app } from "../../shared/js/context.js";

export function register() {
  app.detail = function detail(p) {
    if (!p) return app.listing();
    return (
      app.title(p.subcategory) +
      '<div class="split"><div class="panel">' +
      app.image(p, "detail") +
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
        : "สินค้าหมด") +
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
````

## /pages/product/style.css

````css
/* pages/product/style.css */
#workspace[data-page="product"] .split {
  grid-template-columns: minmax(0, 45fr) minmax(0, 55fr);
  align-items: stretch;
  gap: 20px;
  margin-bottom: 24px;
}
#workspace[data-page="product"] .split .panel {
  margin: 0;
  padding: 22px;
}
#workspace[data-page="product"] .split .panel:first-child {
  display: grid;
  place-items: center;
}
#workspace[data-page="product"] img.detail {
  width: 100%;
  height: clamp(240px, 24vw, 310px);
  object-fit: contain;
}
#workspace[data-page="product"] .panel h2 {
  margin: 10px 0 4px;
}
#workspace[data-page="product"] .panel p {
  margin: 8px 0;
  font-size: 15px;
}
#workspace[data-page="product"] .panel .price {
  font-size: 25px;
  color: var(--g);
  margin: 4px 0;
}
#workspace[data-page="product"] form[data-form="add"] {
  gap: 12px;
  margin-top: 14px;
}
#workspace[data-page="product"] form[data-form="add"] label {
  display: flex;
  align-items: center;
  gap: 16px;
  max-width: none;
}
#workspace[data-page="product"] input[name="q"] {
  margin: 0;
  width: 88px;
  min-height: 38px;
  padding: 6px 10px;
}
#workspace[data-page="product"] .split + .heading h2 {
  font-size: 19px;
}
@media (max-width: 760px) {
  #workspace[data-page="product"] .split {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }
  #workspace[data-page="product"] img.detail {
    height: 190px;
  }
  #workspace[data-page="product"] form[data-form="add"] {
    gap: 8px;
  }
  #workspace[data-page="product"] form button {
    padding: 9px 5px;
  }
}

@media (max-width: 640px) {
  #workspace[data-page="product"] .panel h2 {
    font-size: 20px;
  }
}

#workspace .stock-count {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border-radius: 10px;
  background: var(--soft);
  color: var(--dark);
  padding: 6px 12px;
  font-size: 15px;
}
#workspace .stock-count[data-empty="true"] {
  background: #fff2ee;
  color: #a53826;
}
.product-shop-link {
  text-decoration: underline;
  text-underline-offset: 3px;
}
````

## /pages/products/index.html

````html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <base href="../../" />
    <title>สินค้าทั้งหมด | เกษตร Mall</title>
    <link rel="icon" href="assets/images/logonew.png" />
    <link rel="stylesheet" href="shared/css/tokens.css" />
    <link rel="stylesheet" href="shared/css/reset.css" />
    <link rel="stylesheet" href="shared/css/components.css" />
    <link rel="stylesheet" href="shared/css/layout.css" />
    <script type="module" src="shared/js/bootstrap.js"></script>
  </head>
  <body id="top" data-entry-page="products">
    <div id="app"></div>
    <noscript>กรุณาเปิด JavaScript เพื่อใช้งานเกษตร Mall</noscript>
  </body>
</html>
````

## /pages/products/script.js

````javascript
import { app } from "../../shared/js/context.js";

export function register() {
  app.listing = function listing() {
    // Older links indexed subcategories across the entire catalog.
    if (!app.id && app.sub) {
      const name = [...new Set(app.products.map((p) => p.subcategory))][Number(app.sub) - 1];
      const match = app.products.find((p) => p.subcategory === name);
      if (match) {
        app.id = match.type;
        const names = [
          ...new Set(app.products.filter((p) => p.type === app.id).map((p) => p.subcategory)),
        ];
        app.sub = String(names.indexOf(name) + 1);
        app.navigation.replaceState(history.state, "", "#products/" + app.id + "/" + app.sub);
      }
    }
    const category = app.cat(app.id);
    const items = category ? app.products.filter((p) => p.type === category.id) : app.products;
    const names = [...new Set(items.map((p) => p.subcategory))];
    const selected = category && names[Number(app.sub) - 1];
    const visible = selected ? items.filter((p) => p.subcategory === selected) : items;
    const base = "products/" + category?.id;
    const filters = category
      ? '<div class="subfilters" role="group" aria-label="หมวดหมู่ย่อย">' +
        app.link(base, "ทั้งหมด", selected ? "soft" : "cta") +
        names
          .map((name, i) =>
            app.link(base + "/" + (i + 1), name, selected === name ? "cta" : "soft"),
          )
          .join("") +
        "</div>"
      : "";
    return (
      app.title(category?.name || "สินค้าทั้งหมด") +
      app.cats() +
      filters +
      '<div class="result-count">' +
      app.esc(selected || category?.name || "สินค้าทั้งหมด") +
      " · " +
      visible.length +
      " รายการ</div>" +
      app.grid(
        visible.slice(
          app.pageFor("listing/" + app.id + "/" + app.sub, visible.length),
          app.catalogPage * app.catalogPageSize,
        ),
      ) +
      app.catalogPagination(visible.length)
    );
  };
}
````

## /pages/products/style.css

````css
/* pages/products/style.css */
````

## /pages/profile/index.html

````html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <base href="../../" />
    <title>บัญชีของฉัน | เกษตร Mall</title>
    <link rel="icon" href="assets/images/logonew.png" />
    <link rel="stylesheet" href="shared/css/tokens.css" />
    <link rel="stylesheet" href="shared/css/reset.css" />
    <link rel="stylesheet" href="shared/css/components.css" />
    <link rel="stylesheet" href="shared/css/layout.css" />
    <script type="module" src="shared/js/bootstrap.js"></script>
  </head>
  <body id="top" data-entry-page="profile">
    <div id="app"></div>
    <noscript>กรุณาเปิด JavaScript เพื่อใช้งานเกษตร Mall</noscript>
  </body>
</html>
````

## /pages/profile/script.js

````javascript
import { app } from "../../shared/js/context.js";

export function register() {
  app.profile = function profile() {
    const avatar = app.s.avatar
      ? '<img src="' + app.esc(app.s.avatar) + '" alt="">'
      : app.esc(Array.from(app.s.name.trim())[0] || "K");
    return `<section class="account-card">
 <form data-form="profile">
 <div class="account-person"><label class="avatar-picker"><span id="avatarPreview">${avatar}</span><i>${app.accountIcons.camera}</i><input type="file" name="avatar" aria-label="เปลี่ยนรูปโปรไฟล์" accept="image/jpeg,image/png,image/webp"></label>
 <div><strong>${app.esc(app.s.name)}</strong><div>กรมส่งเสริมการเกษตร</div>
 <span class="identity">${app.s.temporary ? "โปรไฟล์ชั่วคราว" : "บัญชีอีเมล"}</span></div></div>
 <div class="account-details"><h2>ข้อมูลส่วนตัว</h2>
 ${app.s.temporary ? '<div class="temp-note">หากต้องการเก็บข้อมูล ให้กรอกอีเมลและตั้งรหัสผ่านด้านล่างก่อนออกจากระบบ</div>' : ""}
 <div class="account-fields">
 ${app.field("name", "ชื่อและนามสกุล", app.s.name, "text", 'required maxlength="80" autocomplete="name"')}
 ${app.field("email", "อีเมล", app.s.email, "email", app.s.temporary ? 'placeholder="ระบุอีเมล" autocomplete="email"' : "readonly")}
 ${app.field("phone", "เบอร์โทรศัพท์", app.s.phone, "tel", 'pattern="[0-9]{10}" maxlength="10" autocomplete="tel" placeholder="เบอร์โทรศัพท์ 10 หลัก"')}
 ${app.field("birth", "วันเกิด", app.s.birth, "date", 'max="' + app.date() + '"')}
 </div>
 ${app.s.temporary ? `<fieldset class="keep-profile"><legend>สร้างบัญชีด้วยอีเมล</legend><div class="account-fields">${app.field("localPass", "ตั้งรหัสผ่าน", "", "password", 'minlength="8" placeholder="อย่างน้อย 8 ตัวอักษร" autocomplete="new-password"')}${app.field("localRepeat", "ยืนยันรหัสผ่าน", "", "password", 'autocomplete="new-password"')}</div><p>ครั้งต่อไปเข้าใช้ด้วยอีเมลและรหัสผ่าน หากเว้นว่างจะใช้ได้เฉพาะครั้งนี้</p></fieldset>` : ""}
 <div class="account-buttons"><button type="reset" class="soft">ยกเลิก</button><button type="submit" class="cta">บันทึกการเปลี่ยนแปลง</button></div></div>
 </form><div class="profile-shipping">${app.shippingCard("profile")}</div></section>
 ${app.s.temporary ? "" : '<details class="account-delete"><summary>จัดการบัญชี</summary><button data-do="clear">ลบบัญชีนี้</button></details>'}`;
  };
}
````

## /pages/profile/style.css

````css
/* pages/profile/style.css */
#workspace[data-page="profile"] .rowx {
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin-bottom: 0;
}
#workspace[data-page="profile"] {
  max-width: 1160px;
  padding-top: 22px;
}
.account-person {
  background: linear-gradient(115deg, #edf7ed, #f7fbef);
  display: flex;
  gap: 22px;
  align-items: center;
  padding: 28px 34px;
  color: #516655;
  font-size: 15px;
}
.account-person strong {
  display: block;
  color: var(--ink);
  font-size: 23px;
  line-height: 1.35;
  margin-bottom: 3px;
}
.avatar-picker {
  position: relative;
  cursor: pointer;
  flex: none;
}
.avatar-picker i {
  position: absolute;
  right: 0;
  bottom: 0;
  border-radius: 50%;
  background: white;
  color: var(--g);
  width: 34px;
  height: 34px;
  box-shadow: 0 2px 10px #0002;
  display: grid;
  place-items: center;
}
#workspace .avatar-picker input {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
  height: 100%;
  margin: 0;
}
.avatar-picker:focus-within {
  outline: 2px solid var(--g);
  border-radius: 50%;
}
.account-details {
  padding: 28px 34px;
}
#workspace .account-details h2 {
  font-size: 21px;
  margin-bottom: 18px;
}
.account-fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}
@media (max-width: 560px) {
  .account-fields {
    grid-template-columns: minmax(0, 1fr);
    gap: 13px;
  }
  .account-person {
    gap: 14px;
  }
  .account-person strong {
    font-size: 19px;
  }
  .account-details {
    padding: 16px;
  }
}

.profile-shipping {
  border-top: 1px solid var(--line);
  padding: 20px 32px;
  background: #f9fcf8;
}
#workspace[data-page="profile"] .member-content {
  padding: 0;
}
````

## /pages/register/index.html

````html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <base href="../../" />
    <title>สมัครสมาชิก | เกษตร Mall</title>
    <link rel="icon" href="assets/images/logonew.png" />
    <link rel="stylesheet" href="shared/css/tokens.css" />
    <link rel="stylesheet" href="shared/css/reset.css" />
    <link rel="stylesheet" href="shared/css/components.css" />
    <link rel="stylesheet" href="shared/css/layout.css" />
    <script type="module" src="shared/js/bootstrap.js"></script>
  </head>
  <body id="top" data-entry-page="register">
    <div id="app"></div>
    <noscript>กรุณาเปิด JavaScript เพื่อใช้งานเกษตร Mall</noscript>
  </body>
</html>
````

## /pages/register/script.js

````javascript
import { app } from "../../shared/js/context.js";

export function register() {
  app.registerPage = () => app.auth();
}
````

## /pages/register/style.css

````css
/* pages/register/style.css */
@media (max-width: 850px) {
  #workspace[data-page="register"] .seal {
    display: none;
  }
}
````

## /pages/search/index.html

````html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <base href="../../" />
    <title>search | เกษตร Mall</title>
    <link rel="icon" href="assets/images/logonew.png" />
    <link rel="stylesheet" href="shared/css/tokens.css" />
    <link rel="stylesheet" href="shared/css/reset.css" />
    <link rel="stylesheet" href="shared/css/components.css" />
    <link rel="stylesheet" href="shared/css/layout.css" />
    <script type="module" src="shared/js/bootstrap.js"></script>
  </head>
  <body id="top" data-entry-page="search">
    <div id="app"></div>
    <noscript>กรุณาเปิด JavaScript เพื่อใช้งานเกษตร Mall</noscript>
  </body>
</html>
````

## /pages/search/script.js

````javascript
import { app } from "../../shared/js/context.js";
export function register() {
  app.searchPage = function searchPage() {
    let term = "";
    try {
      term = decodeURIComponent(app.id || "");
    } catch {}
    const matches = app.products.filter((p) =>
      [p.name, p.subcategory, p.shopName, app.cat(p.type)?.name].some((n) =>
        n?.toLowerCase().includes(term.toLowerCase()),
      ),
    );
    return (
      app.title(
        "ค้นหา “" + app.esc(term) + "” · " + matches.length + " รายการ",
        "shop",
        "สินค้าทั้งหมด",
      ) + (matches.length ? app.grid(matches) : "ไม่พบสินค้า ลองใช้คำอื่น")
    );
  };
}
````

## /pages/search/style.css

````css
/* pages/search/style.css */
````

## /pages/seller/index.html

````html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <base href="../../" />
    <title>ศูนย์ผู้ขาย | เกษตร Mall</title>
    <link rel="icon" href="assets/images/logonew.png" />
    <link rel="stylesheet" href="shared/css/tokens.css" />
    <link rel="stylesheet" href="shared/css/reset.css" />
    <link rel="stylesheet" href="shared/css/components.css" />
    <link rel="stylesheet" href="shared/css/layout.css" />
    <script type="module" src="shared/js/bootstrap.js"></script>
  </head>
  <body id="top" data-entry-page="seller">
    <div id="app"></div>
    <noscript>กรุณาเปิด JavaScript เพื่อใช้งานเกษตร Mall</noscript>
  </body>
</html>
````

## /pages/seller/script.js

````javascript
import { app } from "../../shared/js/context.js";

export function register() {
  app.sellerCenter = function sellerCenter() {
    const shops = app.allShops();
    const current = shops.find((x) => x.id === app.id) || shops[0];
    const orders = app.s.orders.filter((o) => o.shopId === current.id && !o.returned);
    return (
      app.title("ศูนย์ผู้ขาย") +
      '<p class="seller-intro">พื้นที่ทดสอบร้านค้าตัวอย่าง · ยังไม่มีการส่งข้อมูลไปยังร้านค้าจริง</p><div class="seller-toolbar"><label>เลือกร้านค้า<select id="sellerShop">' +
      shops
        .map(
          (x) =>
            '<option value="' +
            x.id +
            '" ' +
            (x.id === current.id ? "selected" : "") +
            ">" +
            app.esc(app.storeCode(x.id) + " · " + x.name) +
            "</option>",
        )
        .join("") +
      "</select></label>" +
      app.link("seller-register", "สมัครร้านค้าใหม่") +
      app.btn("seedStores", "เพิ่มคำสั่งซื้อตัวอย่าง", "soft") +
      "</div>" +
      '<div class="seller-stats"><div>คำสั่งซื้อทั้งหมด<strong>' +
      orders.length +
      "</strong></div><div>เตรียมสินค้า<strong>" +
      orders.filter((o) => o.stage === 1).length +
      "</strong></div><div>กำลังจัดส่ง<strong>" +
      orders.filter((o) => o.stage === 2).length +
      "</strong></div></div>" +
      (current.status === "pending"
        ? '<section class="order-box"><h3>ได้รับใบสมัครแล้ว</h3><p>สถานะร้าน · รอตรวจสอบข้อมูล</p></section>'
        : "") +
      orders
        .map(
          (o) =>
            '<section class="order-box seller-order"><div class="store-group-head"><h3>' +
            app.esc(app.orderRef(o)) +
            '</h3><span class="seller-label">' +
            app.orderStatus(o) +
            "</span></div><p>เลขซื้อรวม #" +
            app.purchaseRef(o) +
            (o.mock ? " · ข้อมูลตัวอย่าง" : "") +
            "</p>" +
            o.items.map((p) => app.orderRow(p, false)).join("") +
            "<p><b>ที่อยู่จัดส่ง</b> " +
            app.esc(o.address) +
            '</p><div class="store-group-head"><span>ยอดรวม ' +
            app.money(o.sum) +
            "</span>" +
            app.link("order/" + o.id, "ดูรายละเอียด") +
            "</div>" +
            (o.stage === 1
              ? '<form data-form="seller-ship" data-order="' +
                o.id +
                '"><div class="seller-grid">' +
                app.field("carrier", "บริษัทขนส่ง") +
                app.field("tracking", "เลขพัสดุ") +
                '</div><button class="cta">บันทึกและเริ่มจัดส่ง</button></form>'
              : o.stage === 2
                ? "<p>" +
                  app.esc(o.carrier) +
                  " · " +
                  app.esc(o.trackingNumber) +
                  "</p>" +
                  app.btn("seller-delivered", "แจ้งส่งถึงปลายทางแล้ว", "soft", o.id)
                : o.stage === 0
                  ? "<p>รอผู้ซื้อชำระเงิน</p>"
                  : "<p>อัปเดตการจัดส่งแล้ว</p>") +
            "</section>",
        )
        .join("") +
      (!orders.length
        ? '<section class="order-box"><h3>ยังไม่มีคำสั่งซื้อ</h3><p>เมื่อซื้อสินค้าจากร้านนี้ รายการจะปรากฏที่นี่ หรือกดเพิ่มคำสั่งซื้อตัวอย่างเพื่อทดสอบ</p></section>'
        : "")
    );
  };
}

export function installSellerActions() {
  document.addEventListener("click", (event) => {
    const b = event.target.closest("[data-do]");
    if (!b) return;
    if (b.dataset.do === "seller-delivered") {
      const o = app.s.orders.find((x) => x.id == b.dataset.v);
      if (!o || o.stage !== 2) return;
      o.stage = 3;
      o.timestamps[3] = Date.now();
      app.note(o.shopName + " · ส่งถึงปลายทางแล้ว " + app.orderRef(o));
      app.update("อัปเดตการจัดส่งแล้ว");
    }
    if (b.dataset.do === "seedStores") {
      if (app.s.orders.some((o) => o.mock)) return app.toast("มีคำสั่งซื้อตัวอย่างแล้ว");
      const items = app.mockShops
        .slice(0, 3)
        .map((shop) => ({ ...app.products.find((p) => p.shopId === shop.id), q: 1 }));
      const orders = app.splitStoreOrders(
        items,
        30,
        null,
        "ผู้รับตัวอย่าง · 0800000000 · 99 ถนนเกษตร กรุงเทพฯ 10200",
      );
      orders.forEach((o, i) => {
        o.mock = true;
        o.stage = i + 1;
        o.timestamps[o.stage] = Date.now();
        if (i) {
          o.carrier = "ขนส่งตัวอย่าง";
          o.trackingNumber = "DEMO" + o.id;
        }
      });
      app.s.orders.unshift(...orders);
      app.update("เพิ่มคำสั่งซื้อตัวอย่างแล้ว");
    }
  });
}

export function installShopSelection() {
  document.addEventListener("change", (event) => {
    if (event.target.id === "sellerShop") app.go("seller/" + event.target.value);
  });
}
````

## /pages/seller/style.css

````css
/* pages/seller/style.css */
.seller-toolbar {
  padding: 20px;
  background: #f5f9f4;
  border-radius: 16px;
}
.seller-toolbar label {
  flex: 1;
  min-width: 180px;
}
.seller-toolbar select {
  display: block;
  width: 100%;
  margin-top: 8px;
}
.seller-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin: 24px 0;
}
.seller-stats > div {
  padding: 20px;
  border: 1px solid #dce8dc;
  border-radius: 16px;
  color: #607367;
}
.seller-stats strong {
  display: block;
  font-size: 28px;
  color: #247036;
  margin-top: 8px;
}
.seller-order {
  margin-bottom: 20px;
}
.seller-order form {
  border-top: 1px solid #e4ede4;
  margin-top: 20px;
  padding-top: 20px;
}
.seller-order form button {
  margin-top: 16px;
}
@media (max-width: 640px) {
  .seller-stats {
    gap: 8px;
  }
  .seller-stats > div {
    padding: 12px;
    font-size: 13px;
  }
}
````

## /pages/seller-register/index.html

````html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <base href="../../" />
    <title>สมัครเป็นผู้ขาย | เกษตร Mall</title>
    <link rel="icon" href="assets/images/logonew.png" />
    <link rel="stylesheet" href="shared/css/tokens.css" />
    <link rel="stylesheet" href="shared/css/reset.css" />
    <link rel="stylesheet" href="shared/css/components.css" />
    <link rel="stylesheet" href="shared/css/layout.css" />
    <script type="module" src="shared/js/bootstrap.js"></script>
  </head>
  <body id="top" data-entry-page="seller-register">
    <div id="app"></div>
    <noscript>กรุณาเปิด JavaScript เพื่อใช้งานเกษตร Mall</noscript>
  </body>
</html>
````

## /pages/seller-register/script.js

````javascript
import { app } from "../../shared/js/context.js";

export function register() {
  app.sellerRegister = function sellerRegister() {
    return (
      app.title("สมัครเป็นผู้ขาย") +
      '<section class="order-box seller-registration"><p>สร้างข้อมูลร้านและส่งใบสมัครเพื่อเตรียมเปิดขายบนเกษตร Mall</p>' +
      app.form(
        "seller-register",
        app.field("name", "ชื่อร้านค้า") +
          app.field("contact", "ชื่อผู้ติดต่อ") +
          app.field(
            "phone",
            "เบอร์โทรศัพท์",
            "",
            "tel",
            'required pattern="[0-9]{10}" maxlength="10"',
          ) +
          app.field("email", "อีเมล", "", "email") +
          app.field("description", "รายละเอียดร้าน") +
          app.field("address", "ที่อยู่ร้าน"),
        "ส่งใบสมัครร้านค้า",
      ) +
      "</section>"
    );
  };
}
````

## /pages/seller-register/style.css

````css
/* pages/seller-register/style.css */
.seller-registration {
  max-width: 760px;
  margin: auto;
}
.seller-registration form {
  display: grid;
  gap: 16px;
}
````

## /pages/sellers/index.html

````html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <base href="../../" />
    <title>ร้านค้า | เกษตร Mall</title>
    <link rel="icon" href="assets/images/logonew.png" />
    <link rel="stylesheet" href="shared/css/tokens.css" />
    <link rel="stylesheet" href="shared/css/reset.css" />
    <link rel="stylesheet" href="shared/css/components.css" />
    <link rel="stylesheet" href="shared/css/layout.css" />
    <script type="module" src="shared/js/bootstrap.js"></script>
  </head>
  <body id="top" data-entry-page="sellers">
    <div id="app"></div>
    <noscript>กรุณาเปิด JavaScript เพื่อใช้งานเกษตร Mall</noscript>
  </body>
</html>
````

## /pages/sellers/script.js

````javascript
import { app } from "../../shared/js/context.js";

export function register() {
  app.sellers = function sellers() {
    return (
      app.title("ร้านค้าบนเกษตร Mall") +
      '<p class="seller-intro">เลือกซื้อสินค้าจากร้านค้าเกษตร และติดตามการจัดส่งแยกตามร้าน</p><div class="seller-links">' +
      app.link("seller-register", "สมัครเป็นผู้ขาย", "cta") +
      app.link("seller", "ศูนย์ผู้ขาย") +
      '</div><div class="seller-grid">' +
      app.mockShops
        .map(
          (shop) =>
            '<section class="order-box"><span class="seller-label">ร้านค้าตัวอย่าง</span><h3>' +
            app.esc(shop.name) +
            "</h3><p>" +
            app.esc(shop.description) +
            "</p><p>" +
            app.products.filter((p) => p.shopId === shop.id).length +
            " สินค้า</p>" +
            app.link("store/" + shop.id, "เข้าชมร้าน") +
            "</section>",
        )
        .join("") +
      "</div>"
    );
  };
}
````

## /pages/sellers/style.css

````css
/* pages/sellers/style.css */
````

## /pages/store/index.html

````html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <base href="../../" />
    <title>หน้าร้าน | เกษตร Mall</title>
    <link rel="icon" href="assets/images/logonew.png" />
    <link rel="stylesheet" href="shared/css/tokens.css" />
    <link rel="stylesheet" href="shared/css/reset.css" />
    <link rel="stylesheet" href="shared/css/components.css" />
    <link rel="stylesheet" href="shared/css/layout.css" />
    <script type="module" src="shared/js/bootstrap.js"></script>
  </head>
  <body id="top" data-entry-page="store">
    <div id="app"></div>
    <noscript>กรุณาเปิด JavaScript เพื่อใช้งานเกษตร Mall</noscript>
  </body>
</html>
````

## /pages/store/script.js

````javascript
import { app } from "../../shared/js/context.js";

export function register() {
  app.storefront = function storefront() {
    const shop = app.allShops().find((x) => x.id === app.id);
    if (!shop) return app.sellers();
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
````

## /pages/store/style.css

````css
/* pages/store/style.css */
.shop-catalog-header {
  justify-content: space-between;
}
#workspace .shop-catalog-header h2 {
  margin: 0;
}
.shop-catalog-header form {
  margin: 0;
}
.shop-catalog-header input {
  width: 240px;
}
.shop-filters {
  margin: 24px 0 12px;
}
.shop-filters label {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #65766a;
  font-size: 14px;
}
#workspace .shop-filters select {
  width: auto;
  min-width: 160px;
  padding-right: 32px;
}
@media (max-width: 640px) {
  .shop-catalog-header form {
    width: 100%;
    flex-wrap: nowrap;
  }
  .shop-catalog-header input {
    min-width: 0;
    width: 100%;
  }
  .shop-filters label {
    width: 100%;
    justify-content: space-between;
  }
  #workspace .shop-filters select {
    width: 65%;
    min-width: 0;
  }
}

#workspace .shop-products {
  padding-top: 4px;
}
#workspace .shop-catalog-header {
  gap: 18px;
  margin-bottom: 20px;
}
#workspace .shop-catalog-header h2 {
  font-size: 22px;
}
#workspace .shop-catalog-header form {
  display: flex;
  gap: 6px;
  background: #f6f8f4;
  border: 1px solid #dfe7da;
  border-radius: 12px;
  padding: 5px;
  max-width: 400px;
}
#workspace .shop-catalog-header input {
  width: 250px;
  background: transparent;
  border: 0;
  padding: 8px 10px;
  min-height: 36px;
  font-size: 14px;
  box-shadow: none;
}
#workspace .shop-catalog-header button {
  padding: 8px 16px;
  min-height: 36px;
  border-radius: 8px;
  background: #2e7e32;
  color: #fff;
  font-size: 14px;
  white-space: nowrap;
}
#workspace .shop-filters {
  margin: 0 0 16px;
  justify-content: space-between;
  gap: 14px;
  padding: 16px 20px;
  border-radius: 12px;
  background: #f6f8f4;
}
#workspace .shop-filters label {
  font-size: 13px;
  gap: 12px;
  margin: 0;
}
#workspace .shop-filters select {
  border-radius: 8px;
  background-color: white;
  min-height: 40px;
  font-size: 14px;
  padding: 8px 36px 8px 12px;
}
#workspace .shop-products .result-count {
  font-size: 13px;
  color: #74816e;
  margin: 14px 0;
}
@media (max-width: 540px) {
  #workspace .shop-catalog-header form {
    width: 100%;
    max-width: none;
  }
  #workspace .shop-catalog-header input {
    width: 100%;
    min-width: 0;
  }
  #workspace .shop-filters {
    padding: 12px;
  }
  #workspace .shop-filters label {
    width: 100%;
    justify-content: space-between;
  }
  #workspace .shop-filters select {
    width: 65%;
  }
}

#workspace[data-page="store"] .shop-profile {
  padding: 22px 24px;
  margin-bottom: 24px;
  gap: 20px;
  border-radius: 14px;
}
#workspace[data-page="store"] .shop-identity {
  gap: 14px;
}
#workspace[data-page="store"] .shop-avatar {
  width: 52px;
  height: 52px;
  border-radius: 14px;
}
#workspace[data-page="store"] .shop-avatar svg {
  width: 28px;
  height: 28px;
}
#workspace[data-page="store"] .shop-identity small {
  display: block;
  background: none;
  padding: 0;
  border-radius: 0;
  font-size: 12px;
}
#workspace[data-page="store"] .shop-identity h2 {
  font-size: 21px;
  margin: 3px 0;
  line-height: 1.5;
}
#workspace[data-page="store"] .shop-identity p {
  font-size: 13px;
  margin: 0;
  line-height: 1.5;
}
#workspace[data-page="store"] .shop-metrics > div {
  min-width: 110px;
  padding: 2px 18px;
  gap: 4px;
}
#workspace[data-page="store"] .shop-metrics strong {
  font-size: 22px;
}
#workspace[data-page="store"] .shop-metrics strong small {
  background: none;
  padding: 0;
  border-radius: 0;
  display: inline;
}
#workspace .shop-products {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 14px 20px;
}
#workspace .shop-catalog-header {
  display: contents;
}
#workspace .shop-catalog-header h2 {
  font-size: 20px;
  align-self: center;
}
#workspace .shop-catalog-header form {
  margin: 0;
  max-width: 330px;
}
#workspace .shop-filters {
  grid-column: 1/-1;
  justify-content: flex-start;
  padding: 12px 0;
  margin: 0;
  border-top: 1px solid #e4ebe1;
  border-bottom: 1px solid #e4ebe1;
  border-radius: 0;
  background: none;
  gap: 24px;
}
#workspace .shop-filters label {
  display: flex !important;
  gap: 10px;
}
#workspace .shop-filters select {
  min-width: 160px;
  height: 38px;
  min-height: 38px;
  font-size: 13px;
}
#workspace .shop-products .result-count {
  grid-column: 1/-1;
  margin: 0;
}
#workspace .shop-products .product-results {
  grid-column: 1/-1;
  gap: 18px;
  margin: 0;
}
#workspace .shop-products .catalog-pagination {
  grid-column: 1/-1;
}
#workspace .shop-products > .order-box {
  grid-column: 1/-1;
}
#workspace .shop-products .product {
  display: flex;
  flex-direction: column;
  border-radius: 12px;
}
#workspace .shop-products .pic {
  aspect-ratio: 1.15;
  padding: 20px;
  width: 100%;
}
#workspace .shop-products .meta {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 14px 16px 18px;
  font-size: 12px;
  line-height: 1.5;
}
#workspace .shop-products .meta h3 {
  font-size: 16px;
  line-height: 1.6;
  margin: 6px 0 10px;
  min-height: 3.2em;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
}
#workspace .shop-products .meta strong {
  margin-top: auto;
  font-size: 20px;
  line-height: 1.4;
}
@media (max-width: 640px) {
  #workspace[data-page="store"] .shop-profile {
    padding: 18px;
    gap: 14px;
    margin-bottom: 20px;
  }
  #workspace[data-page="store"] .shop-identity h2 {
    font-size: 18px;
  }
  #workspace[data-page="store"] .shop-metrics > div {
    padding: 0 12px;
  }
  #workspace .shop-products {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  #workspace .shop-catalog-header form {
    max-width: none;
    width: 100%;
  }
  #workspace .shop-filters {
    gap: 12px;
  }
  #workspace .shop-filters label {
    width: 100%;
    justify-content: space-between;
  }
  #workspace .shop-products .product-results {
    gap: 12px;
  }
  #workspace .shop-products .pic {
    padding: 12px;
  }
  #workspace .shop-products .meta {
    padding: 10px 12px 14px;
  }
  #workspace .shop-products .meta h3 {
    font-size: 14px;
  }
  #workspace .shop-products .meta strong {
    font-size: 18px;
  }
}

#workspace .shop-catalog-header form {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  width: 330px;
}
#workspace .shop-catalog-header form input {
  flex: 1;
  width: 0;
  min-width: 0;
}
#workspace .shop-catalog-header form button {
  flex: none;
}
@media (max-width: 640px) {
  #workspace .shop-catalog-header form {
    width: 100%;
  }
}

#workspace .shop-products {
  grid-template-columns: minmax(220px, 1fr) minmax(320px, auto);
  gap: 16px;
}
#workspace .shop-catalog-header h2 {
  grid-column: 1/-1;
  margin: 0 0 2px;
}
#workspace .shop-catalog-header form {
  grid-column: 1;
  grid-row: 2;
  align-self: stretch;
  max-width: none;
  width: auto;
  display: flex;
  flex-wrap: nowrap;
  gap: 6px;
  padding: 5px;
  background: #fff;
  border: 1px solid #d9e4d7;
  border-radius: 12px;
  box-shadow: 0 2px 6px #15372204;
}
#workspace .shop-catalog-header form:focus-within {
  border-color: #388346;
  box-shadow: 0 0 0 3px #e9f3e5;
}
#workspace .shop-catalog-header form input {
  min-width: 0;
  width: 0;
  flex: 1;
  min-height: 38px;
  padding: 8px 12px;
  font-size: 14px;
  outline: none;
}
#workspace .shop-catalog-header form button {
  min-height: 38px;
  padding: 8px 18px;
  border-radius: 8px;
  flex: none;
}
#workspace .shop-filters {
  grid-column: 2;
  grid-row: 2;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0;
  margin: 0;
  background: none;
  border: 0;
}
#workspace .shop-filters label {
  position: relative;
  display: flex !important;
  align-items: center;
  gap: 8px;
  padding: 0 12px;
  height: 50px;
  width: auto;
  min-width: 0;
  border: 1px solid #d9e4d7;
  border-radius: 12px;
  background: #fff;
  color: #768172;
  font-size: 12px;
  white-space: nowrap;
}
#workspace .shop-filters label:focus-within {
  border-color: #388346;
  box-shadow: 0 0 0 3px #e9f3e5;
}
#workspace .shop-filters select {
  appearance: none;
  min-width: 125px;
  width: auto;
  height: 46px;
  min-height: 0;
  border: 0;
  padding: 8px 26px 8px 0;
  background: transparent;
  color: #234731;
  font-size: 14px;
  outline: none;
  box-shadow: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 16 16'%3E%3Cpath d='m4 6 4 4 4-4' fill='none' stroke='%23546959' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right center;
}
@media (max-width: 1000px) {
  #workspace .shop-products {
    grid-template-columns: 1fr;
  }
  #workspace .shop-catalog-header form {
    grid-column: 1;
    grid-row: 2;
  }
  #workspace .shop-filters {
    grid-column: 1;
    grid-row: 3;
  }
  #workspace .shop-filters label {
    flex: 1;
  }
  #workspace .shop-filters select {
    flex: 1;
    min-width: 0;
    width: 0;
  }
}

@media (max-width: 480px) {
  #workspace .shop-filters {
    gap: 8px;
  }
  #workspace .shop-filters label {
    display: block !important;
    height: auto;
    padding: 8px 10px;
    white-space: normal;
  }
  #workspace .shop-filters select {
    display: block;
    width: 100%;
    height: 30px;
    padding-top: 2px;
    padding-bottom: 2px;
    font-size: 13px;
  }
}

@media (forced-colors: active) {
  #workspace .shop-filters select {
    appearance: auto;
    background-image: none;
  }
}

#workspace .shop-catalog-header h2 {
  grid-column: 1;
  grid-row: 1;
}
#workspace .shop-catalog-header form {
  grid-column: 2;
  grid-row: 1;
  width: 100%;
  max-width: 380px;
  justify-self: end;
}
@media (max-width: 640px) {
  #workspace .shop-products {
    grid-template-columns: 1fr;
  }
  #workspace .shop-catalog-header h2 {
    grid-column: 1;
    grid-row: 1;
  }
  #workspace .shop-catalog-header form {
    grid-column: 1;
    grid-row: 2;
    max-width: none;
  }
}

#workspace .shop-products {
  grid-template-columns: 1fr;
}
#workspace .shop-catalog-header h2 {
  grid-column: 1;
  grid-row: 1;
}
#workspace .shop-catalog-header form {
  grid-column: 1;
  grid-row: 2;
  width: 100%;
  max-width: none;
}
````

## /pages/store-reviews/index.html

````html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <base href="../../" />
    <title>รีวิวจากลูกค้า | เกษตร Mall</title>
    <link rel="icon" href="assets/images/logonew.png" />
    <link rel="stylesheet" href="shared/css/tokens.css" />
    <link rel="stylesheet" href="shared/css/reset.css" />
    <link rel="stylesheet" href="shared/css/components.css" />
    <link rel="stylesheet" href="shared/css/layout.css" />
    <script type="module" src="shared/js/bootstrap.js"></script>
  </head>
  <body id="top" data-entry-page="store-reviews">
    <div id="app"></div>
    <noscript>กรุณาเปิด JavaScript เพื่อใช้งานเกษตร Mall</noscript>
  </body>
</html>
````

## /pages/store-reviews/script.js

````javascript
import { app } from "../../shared/js/context.js";

export function register() {
  app.storeReviewsPage = function storeReviewsPage() {
    const shop = app.allShops().find((x) => x.id === app.id);
    if (!shop) return app.sellers();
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
````

## /pages/store-reviews/style.css

````css
/* pages/store-reviews/style.css */
.store-reviews-page {
  max-width: 1040px;
  margin: auto;
}
.reviews-page-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 24px;
}
#workspace .reviews-page-heading p {
  margin: 0 0 6px;
  color: #6c7b6c;
  font-size: 14px;
}
#workspace .reviews-page-heading h2 {
  margin: 0;
  font-size: 26px;
}
.reviews-page-heading > .soft {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 10px 16px;
  font-size: 14px;
}
.reviews-layout {
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  align-items: start;
  gap: 24px;
}
.reviews-summary {
  padding: 24px;
  border: 1px solid #e0e9dc;
  border-radius: 16px;
  background: #f7faf5;
}
.review-score {
  font-size: 48px;
  color: #256f37;
  font-weight: 700;
  line-height: 1.3;
  margin-top: 16px;
}
.review-score small {
  font-size: 16px;
  font-weight: 400;
  color: #73806f;
  margin-left: 8px;
}
.reviews-summary > p {
  font-size: 13px;
  color: #73806f;
  margin: 4px 0 20px;
}
.review-distribution > div {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 9px 0;
  font-size: 13px;
  color: #817044;
}
.review-distribution meter {
  flex: 1;
  min-width: 0;
  height: 12px;
  accent-color: #3a8143;
}
.review-distribution small {
  min-width: 18px;
  text-align: right;
  color: #71816d;
}
.reviews-feed {
  border: 1px solid #e0e9dc;
  border-radius: 16px;
  overflow: hidden;
  background: white;
}
.reviews-feed-heading {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: center;
  padding: 20px 24px;
  background: #fafcf8;
}
.reviews-feed-heading > span {
  font-size: 13px;
  color: #72806f;
}
#workspace .reviews-feed .shop-review {
  padding: 24px;
  margin: 0;
  border: 0;
  border-top: 1px solid #e6ede2;
  border-radius: 0;
}
@media (max-width: 700px) {
  .reviews-layout {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .reviews-summary {
    padding: 20px;
  }
  .review-distribution {
    max-width: 400px;
  }
  #workspace .reviews-page-heading h2 {
    font-size: 22px;
  }
  .reviews-page-heading {
    gap: 12px;
  }
}
````

## /pages/thai-policy/index.html

````html
<!doctype html>
<html lang="th">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width,initial-scale=1" />
    <base href="../../" />
    <title>thai-policy | เกษตร Mall</title>
    <link rel="icon" href="assets/images/logonew.png" />
    <link rel="stylesheet" href="shared/css/tokens.css" />
    <link rel="stylesheet" href="shared/css/reset.css" />
    <link rel="stylesheet" href="shared/css/components.css" />
    <link rel="stylesheet" href="shared/css/layout.css" />
    <script type="module" src="shared/js/bootstrap.js"></script>
  </head>
  <body id="top" data-entry-page="thai-policy">
    <div id="app"></div>
    <noscript>กรุณาเปิด JavaScript เพื่อใช้งานเกษตร Mall</noscript>
  </body>
</html>
````

## /pages/thai-policy/script.js

````javascript
import { app } from "../../shared/js/context.js";

export function register() {
  app.thai_policyPage = () => app.usagePolicy();
}
````

## /pages/thai-policy/style.css

````css
/* pages/thai-policy/style.css */
````

## /shared/css/components.css

````css
/* shared/css/components.css */
body:has(#cat2:target) .listing a:not(.t2) {
  display: none;
}
body:has(#cat4:target) .listing a:not(.t4) {
  display: none;
}
body:has(#cat3:target) .listing a:not(.t3) {
  display: none;
}
body:has(#cat1:target) .listing a:not(.t1) {
  display: none;
}
body:has(#cat3:target) .tabs [href="#cat3"] {
  color: white;
  background: var(--g);
}
body:has(#cat2:target) .tabs [href="#cat2"] {
  color: white;
  background: var(--g);
}
body:has(#cat4:target) .tabs [href="#cat4"] {
  color: white;
  background: var(--g);
}
body:has(#cat1:target) .tabs [href="#cat1"] {
  color: white;
  background: var(--g);
}
@font-face {
  font-family: K;
  src: url(../../assets/fonts/Kanit-Regular.ttf);
}
@font-face {
  font-family: K;
  font-weight: 500 900;
  src: url(../../assets/fonts/Kanit-SemiBold.ttf);
}
* {
  box-sizing: border-box;
}
html {
  scroll-behavior: smooth;
  scroll-padding-top: 78px;
}
body {
  --g: #287837;
  --mint: #eff8ef;
  --ink: #18392b;
  --line: #e6ede6;
  margin: 0;
  color: var(--ink);
  font:
    16px/1.55 K,
    sans-serif;
}
a,
button,
summary {
  color: inherit;
  text-decoration: none;
  cursor: pointer;
  transition: 0.25s;
}
button {
  font: inherit;
  border: none;
  background: none;
  padding: 0;
}
a:hover,
button:hover,
nav a:first-child,
strong,
em {
  color: var(--g);
}
em {
  font-style: normal;
  color: #de901d;
}
.wrap {
  width: min(90%, 1296px);
  margin: auto;
}
.row,
nav .wrap,
.actions,
.features,
.buttons,
.tabs {
  display: flex;
  align-items: center;
  gap: 28px;
}
.row {
  justify-content: space-between;
}
.strip,
.tint,
small,
.cats a:hover {
  background: var(--mint);
}
.strip {
  font-size: 14px;
  padding: 9px 0;
}
.strip .row {
  position: relative;
}
.ticker {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  height: 24px;
  overflow: hidden;
  text-align: center;
  color: var(--g);
}
.ticker a {
  display: block;
  height: 24px;
}
.ticker div {
  animation: tick 12s infinite;
}
.ticker:hover div {
  animation-play-state: paused;
}
@keyframes tick {
  0%,
  28%,
  100% {
    transform: translateY(0);
  }
  33%,
  61% {
    transform: translateY(-24px);
  }
  66%,
  95% {
    transform: translateY(-48px);
  }
}
svg {
  width: 1.2em;
  height: 1.2em;
  vertical-align: middle;
}
header .row {
  height: 90px;
}
.brand {
  display: flex;
  align-items: center;
  gap: 6px;
  font: bold 28px K;
}
.brand img {
  width: 48px;
}
.actions a {
  position: relative;
  font-size: 19px;
}
.actions span {
  position: absolute;
  opacity: 0;
  pointer-events: none;
  top: 100%;
  right: 0;
  white-space: nowrap;
  font-size: 12px;
}
.actions a:hover span {
  opacity: 1;
}
.search {
  width: 400px;
  margin-right: 6%;
  position: relative;
  z-index: 8;
}
summary {
  list-style: none;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid var(--line);
  box-shadow: 0 3px 12px #1232;
  border-radius: 35px;
  color: #6b796e;
  padding: 3px 4px 3px 18px;
  font-size: 14px;
}
summary::-webkit-details-marker {
  display: none;
}
summary i {
  background: var(--g);
  padding: 8px 24px;
  color: white;
  border-radius: 30px;
}
.search > div,
.drop div {
  position: absolute;
  background: white;
  box-shadow: 0 8px 30px #1323;
  padding: 12px;
  border-radius: 10px;
  min-width: 220px;
  width: 100%;
  animation: up 0.25s;
}
.search div a,
.drop a,
footer a {
  display: block;
  padding: 7px;
}
.drop {
  position: relative;
}
.drop svg {
  width: 12px;
}
.drop div {
  display: none;
}
.drop:hover div,
.drop:focus-within div {
  display: block;
}
nav {
  border-block: 1px solid var(--line);
  background: white;
  position: sticky;
  top: 0;
  z-index: 6;
}
nav .wrap {
  min-height: 60px;
}
nav a:hover {
  transform: translateY(-2px);
}
small {
  display: inline-block;
  color: var(--g);
  font-size: 14px;
  font-weight: bold;
  padding: 7px 15px;
  border-radius: 25px;
}
h1 {
  font-size: clamp(38px, 4.2vw, 62px);
  line-height: 1.23;
  margin: 24px 0;
  letter-spacing: -0.02em;
}
h1 span {
  color: var(--g);
  box-shadow: inset 0 -8px #d2eacc;
}
p {
  color: #526359;
  margin: 0 0 30px;
  font-size: 18px;
}
.buttons {
  gap: 16px;
}
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 12px 28px;
  background: var(--g);
  color: white;
  border: 1px solid transparent;
  border-radius: 6px;
  font-weight: bold;
}
.pale {
  background: white;
  border-color: #cad6ce;
  color: var(--ink);
}
.btn:hover {
  background: #195c29;
  color: white;
  transform: translateY(-3px);
}
.features {
  font-size: 14px;
  margin-top: 40px;
}
.features svg,
.services svg {
  color: var(--g);
  margin-right: 5px;
}
.portrait {
  position: relative;
  height: min(44vw, 630px);
  animation: enter 0.9s;
}
.portrait > img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.floating,
.disc {
  position: absolute;
  display: flex;
  align-items: center;
  box-shadow: 0 8px 35px #16341b1c;
  background: white;
  padding: 12px 18px;
  gap: 14px;
  font-size: 14px;
  border-radius: 10px;
  animation: float 4s ease-in-out infinite;
}
.disc {
  top: 9%;
  right: 9%;
  width: 84px;
  height: 84px;
  border-radius: 100%;
  background: var(--g);
  color: white;
  flex-direction: column;
  justify-content: center;
  gap: 0;
  padding: 0;
  animation-delay: -1s;
}
.disc:hover {
  color: white;
}
.disc b {
  font-size: 18px;
}
@keyframes float {
  50% {
    transform: translateY(-13px);
  }
}
@keyframes up {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
}
@keyframes enter {
  from {
    opacity: 0;
    transform: scale(0.92);
  }
}
.four,
.news {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 24px;
}
.services,
.cats,
footer.wrap,
#news,
#shop {
  padding-block: 65px;
}
.services,
.cats,
#news,
h2,
.copyright {
  text-align: center;
}
.services a,
.cats a,
.meta,
.copyright,
footer {
  font-size: 14px;
  color: #54645b;
}
.services svg {
  display: block;
  margin: auto;
  width: 36px;
  height: 36px;
}
.services a:hover svg {
  transform: translateY(-6px);
}
h3 {
  color: var(--ink);
  margin: 10px 0 5px;
  font-size: 18px;
}
h2 {
  font-size: 34px;
  margin: 0 0 32px;
}
.cats img {
  width: 132px;
  height: 132px;
  background: var(--mint);
  padding: 18px;
  border-radius: 50%;
  object-fit: contain;
}
.cats a {
  padding: 22px;
  border-radius: 16px;
}
img,
svg {
  transition: 0.45s;
}
.cats a:hover img,
.product:hover img {
  transform: scale(1.09);
}
.product {
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: white;
}
.product:hover {
  box-shadow: 0 10px 30px #183a2919;
  transform: translateY(-4px);
}
.pic {
  position: relative;
  overflow: hidden;
  padding: 24px;
  aspect-ratio: 1;
}
.pic img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.pic small {
  position: absolute;
  top: 12px;
  left: 12px;
  color: white;
  background: var(--g);
  padding: 3px 12px;
}
.product .pic span {
  position: absolute;
  bottom: 10px;
  left: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  width: max-content;
  white-space: nowrap;
  padding: 7px 16px;
  border-radius: 999px;
  background: #196435;
  color: white;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.5;
  box-shadow: 0 4px 12px #16492330;
  opacity: 0;
  transform: translate(-50%, 8px);
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}
.product .pic span svg {
  width: 16px;
  height: 16px;
}
.product:is(:hover, :focus-visible) .pic span {
  opacity: 1;
  transform: translate(-50%, 0);
}
@media (max-width: 620px) {
  .product .pic span {
    font-size: 12px;
    padding: 5px 10px;
    bottom: 6px;
    gap: 5px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .product .pic span {
    transition: none;
  }
}

.meta {
  padding: 16px;
}
.meta h3 {
  margin: 4px 0;
}
.meta strong,
article strong {
  font-size: 21px;
}
.tabs {
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 28px;
  gap: 8px;
}
.tabs a {
  padding: 8px 18px;
  border-radius: 30px;
  background: var(--mint);
}
body:not(:has(.anchor:target)) .tabs a:first-child,
.tabs a:hover {
  background: var(--g);
  color: white;
}
.anchor {
  display: block;
}
.news {
  grid-template-columns: repeat(3, 1fr);
  text-align: left;
}
.news img {
  width: 100%;
  border-radius: 12px;
}
.news h3 {
  font-size: 16px;
}
.copyright {
  border-top: 1px solid var(--line);
  padding: 20px;
}
footer p {
  font-size: 14px;
}
.modal {
  display: none;
  position: fixed;
  inset: 0;
  background: #0c201a99;
  z-index: 12;
  place-items: center;
}
.modal:target {
  display: grid;
}
.modal > a {
  position: absolute;
  inset: 0;
}
article {
  width: min(92%, 780px);
  max-height: 90dvh;
  overflow: auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  align-items: center;
  position: relative;
  background: white;
  padding: 40px;
  border-radius: 18px;
  animation: up 0.35s;
}
article img {
  width: 100%;
  max-height: 300px;
  object-fit: contain;
}
.close {
  position: absolute;
  right: 16px;
  top: 6px;
  font-size: 32px;
}
body:has(.modal:target) {
  overflow: hidden;
}
@supports (animation-timeline: view()) {
  .four > a,
  .news a,
  h2 {
    animation: up both;
    animation-timeline: view();
    animation-range: entry 0% entry 45%;
  }
}

@media (max-width: 1100px) {
  nav .wrap {
    gap: 16px;
    font-size: 14px;
  }
  .features {
    gap: 12px;
  }
  .disc {
    right: 0;
  }
  .search {
    margin: 0;
    width: 34%;
  }
}

@media (max-width: 900px) {
  nav .wrap {
    overflow: auto;
    white-space: nowrap;
    min-height: 48px;
  }
  .drop {
    display: none;
  }
  .four {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .portrait {
    height: min(90vw, 490px);
    width: min(100%, 540px);
    margin: auto;
  }
  .buttons,
  .features {
    justify-content: center;
  }
  .ticker {
    position: static;
    transform: none;
    width: 100%;
  }
  .strip .row > :not(.ticker) {
    display: none;
  }
  .news {
    grid-template-columns: 1fr;
  }
  .features {
    margin-top: 24px;
  }
  .services,
  .cats,
  footer.wrap,
  #news,
  #shop {
    padding-block: 36px;
  }
}

@media (max-width: 620px) {
  header .row {
    height: auto;
    flex-wrap: wrap;
    gap: 12px;
    padding: 12px 0;
  }
  .search {
    order: 3;
    width: 100%;
  }
  .actions {
    gap: 18px;
  }
  .brand {
    font-size: 21px;
  }
  .brand img {
    width: 38px;
  }
  .btn {
    padding: 10px 14px;
    font-size: 14px;
  }
  .features {
    font-size: 12px;
    flex-wrap: wrap;
  }
  .disc {
    width: 64px;
    height: 64px;
    font-size: 11px;
  }
  .disc b {
    font-size: 14px;
  }
  .four {
    gap: 12px;
  }
  .cats a,
  .meta,
  .pic {
    padding: 10px;
  }
  .cats img {
    width: 95px;
    height: 95px;
  }
  .tabs a,
  h3,
  .meta h3 {
    font-size: 14px;
  }
  .tabs a {
    padding: 6px 10px;
  }
  article {
    grid-template-columns: 1fr;
    padding: 26px;
  }
  article img {
    max-height: 25vh;
  }
  h1 {
    font-size: clamp(31px, 9vw, 40px);
  }
  .buttons {
    gap: 8px;
  }
  .meta strong {
    font-size: 17px;
  }
}

@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}

article.info {
  display: block;
  max-width: 680px;
}
.info p {
  white-space: pre-line;
  font-size: 16px;
}
.info h3 {
  margin: 12px 0 18px;
}
.info img {
  margin: 12px auto;
  display: block;
}
.info .close {
  position: sticky;
  float: right;
  top: 0;
  background: white;
  border-radius: 50%;
  padding: 0 10px;
}
.portrait > img {
  padding: 9%;
}
#front .list-heading {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  margin-bottom: 16px;
}
#front .list-heading h2 {
  margin: 0;
  font-size: clamp(20px, 2vw, 28px);
}
:root {
  --primary: #2e7d32;
  --dark: #1b5e20;
  --hover: #43a047;
  --accent: #e8992b;
  --gold: #fbe7c9;
  --bg: #fff;
  --ink: #1c1c1a;
  --muted: #6e6c61;
  --line: #e1ebe0;
  --soft: #eef7ee;
  --mint: #dcefdd;
}
@scope (:is(#workspace,#chatRoot)) {
  a,
  button {
    font: inherit;
  }
  button {
    cursor: pointer;
  }
  svg,
  img {
    vertical-align: middle;
  }
  sup {
    line-height: 0;
  }
  hr {
    border: 0;
    border-top: 1px solid var(--line);
  }
  @font-face {
    font-family: Kanit;
    src: url(../../assets/fonts/Kanit-Regular.ttf);
  }
  @font-face {
    font-family: Kanit;
    font-weight: 500 900;
    src: url(../../assets/fonts/Kanit-SemiBold.ttf);
  }
  :root {
    --primary: #2e7d32;
    --dark: #1b5e20;
    --hover: #43a047;
    --accent: #e8992b;
    --gold: #fbe7c9;
    --bg: #fff;
    --ink: #1c1c1a;
    --muted: #6e6c61;
    --line: #e1ebe0;
    --soft: #eef7ee;
    --mint: #dcefdd;
  }
  body {
    font:
      16px/1.55 Kanit,
      sans-serif;
    color: var(--ink);
    background: var(--bg);
    overflow-wrap: anywhere;
  }
  a,
  button {
    color: inherit;
    text-decoration: none;
    transition: 0.18s;
  }
  a:hover,
  button:hover,
  nav .active {
    color: var(--primary);
  }
  button {
    background: none;
    border: 0;
    padding: 0;
  }
  img {
    max-width: 100%;
    object-fit: contain;
  }
  .wrap,
  main {
    width: min(92%, 1240px);
    margin: auto;
  }
  .wrap,
  .rowx,
  nav,
  .brand,
  .between,
  .actions {
    display: flex;
    align-items: center;
    gap: 18px;
  }
  .between,
  .wrap {
    justify-content: space-between;
  }
  .top,
  footer {
    background: var(--dark);
    color: white;
    font-size: 13px;
    padding: 8px 0;
  }
  .top a:hover,
  footer a:hover {
    color: var(--gold);
  }
  .brand {
    font-size: 27px;
    color: var(--dark);
    font-weight: 600;
    gap: 8px;
    white-space: nowrap;
  }
  .brand img {
    width: 65px;
  }
  .brand em {
    font-style: normal;
    color: var(--accent);
  }
  .bar {
    padding: 13px 0;
  }
  nav {
    gap: 25px;
    font-size: 16px;
  }
  nav a.active {
    box-shadow: 0 3px var(--primary);
  }
  .actions {
    font-size: 22px;
    gap: 22px;
  }
  .actions a {
    position: relative;
  }
  .actions sup {
    position: absolute;
    top: 0;
    right: -10px;
    background: var(--accent);
    color: var(--ink);
    padding: 8px 5px;
    border-radius: 15px;
    font-size: 11px;
  }
  header {
    border-bottom: 1px solid var(--line);
  }
  main {
    min-height: 70vh;
    padding: 24px 0 60px;
  }
  .cta,
  .soft,
  .chip {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    border-radius: 12px;
    padding: 11px 18px;
    background: var(--primary);
    color: white;
    font-weight: 500;
  }
  .cta:hover {
    background: var(--dark);
    color: white;
  }
  .soft,
  .chip {
    color: var(--dark);
    background: var(--soft);
  }
  .soft:hover,
  .chip:hover {
    background: var(--mint);
  }
  .grid,
  .cats,
  .quick {
    display: grid;
    gap: 18px;
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  .quick {
    grid-template-columns: repeat(3, 1fr);
    margin-top: 20px;
  }
  .tile,
  .panel,
  .item {
    display: block;
    border: 1px solid var(--line);
    border-radius: 18px;
    background: white;
    padding: 20px;
    min-width: 0;
  }
  .tile {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 14px 16px;
  }
  .tile img,
  .tile > i:first-child {
    width: 62px;
    height: 62px;
    border-radius: 15px;
    flex-shrink: 0;
  }
  .tile > i:first-child {
    font-size: 30px;
    display: grid;
    place-items: center;
    background: var(--soft);
    color: var(--primary);
  }
  .tile > i:last-child {
    margin-left: auto;
  }
  .tile b,
  .item b {
    display: block;
    font-size: 17px;
  }
  .quick a:nth-child(2) {
    background: #fffcf5;
  }
  .quick a:last-child,
  .cats a {
    background: var(--soft);
  }
  .cats img {
    width: 75px;
    height: 75px;
  }
  .tile:hover,
  .item:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 24px #1b5e2014;
    border-color: var(--primary);
  }
  small,
  .muted {
    color: var(--muted);
    font-size: 14px;
  }
  h2 {
    font-size: 27px;
    font-weight: 600;
    margin: 0;
  }
  h3 {
    font-size: 20px;
    margin: 0 0 12px;
  }
  .heading {
    margin: 34px 0 16px;
  }
  .heading a,
  .price {
    color: var(--primary);
    font-weight: 600;
  }
  .price {
    font-size: 22px;
  }
  .item img {
    width: 100%;
    height: 180px;
    margin-bottom: 14px;
  }
  .item {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
  .item .between {
    margin-top: auto;
  }
  .item i {
    background: var(--soft);
    padding: 6px 10px;
    border-radius: 10px;
    color: var(--primary);
  }
  .panel {
    margin-bottom: 16px;
  }
  .split {
    display: grid;
    grid-template-columns: minmax(0, 1.6fr) minmax(300px, 1fr);
    gap: 24px;
    align-items: start;
  }
  .detail {
    width: 100%;
    height: 380px;
  }
  .narrow {
    max-width: 580px;
    margin: 22px auto;
  }
  .rowx {
    flex-wrap: wrap;
    gap: 10px;
    margin: 12px 0;
  }
  .between {
    flex-wrap: wrap;
    gap: 10px;
  }
  input:not([type="checkbox"]),
  select,
  textarea {
    width: 100%;
    border: 1px solid var(--line);
    border-radius: 10px;
    padding: 11px;
    background: var(--bg);
    color: var(--ink);
  }
  label {
    display: block;
    margin: 12px 0;
  }
  input[type="checkbox"] {
    accent-color: var(--primary);
    width: 18px;
    height: 18px;
    vertical-align: middle;
  }
  button:disabled {
    opacity: 0.55;
  }
  .thumb {
    width: 76px;
    height: 76px;
  }
  .cartline {
    display: flex;
    align-items: center;
    gap: 16px;
    flex-wrap: wrap;
  }
  .cartline b {
    flex: 1;
    min-width: 120px;
  }
  .cartline input[type="number"] {
    width: 78px;
  }
  .flag {
    background: var(--gold);
    padding: 10px 14px;
    border-radius: 10px;
    margin: 12px 0;
  }
  footer {
    padding: 34px 0;
  }
  footer .wrap {
    flex-wrap: wrap;
  }
  output:not(:empty) {
    position: fixed;
    bottom: 25px;
    left: 50%;
    transform: translateX(-50%);
    background: var(--dark);
    color: white;
    padding: 12px 22px;
    border-radius: 40px;
    z-index: 10;
  }
  .article img {
    display: block;
    max-height: 470px;
    margin: 18px auto;
  }
  .article {
    max-width: 840px;
    margin: auto;
  }
  .bubble {
    white-space: pre-wrap;
    padding: 16px;
    border-radius: 16px;
    background: var(--soft);
    margin: 10px 0;
  }
  .night {
    background: var(--ink);
    color: white;
  }
  .night .bubble {
    color: var(--ink);
  }
  @media (max-width: 1050px) {
    .bar {
      flex-wrap: wrap;
    }
    nav {
      order: 3;
      width: 100%;
      overflow: auto;
      white-space: nowrap;
      padding: 0 0 5px;
    }
    .grid,
    .cats {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .quick .tile {
      flex-wrap: wrap;
    }
    .quick .tile > i:last-child {
      display: none;
    }
  }

  @media (max-width: 720px) {
    .split,
    .quick {
      grid-template-columns: 1fr;
    }
    .quick .tile {
      flex-wrap: nowrap;
    }
    .tile {
      padding: 10px;
      gap: 8px;
    }
    .cats .tile {
      display: block;
    }
    .cats img {
      width: 54px;
      height: 54px;
    }
    .brand {
      font-size: 20px;
    }
    .brand img {
      width: 44px;
    }
    .actions {
      gap: 16px;
      font-size: 19px;
    }
    .top {
      font-size: 11px;
    }
    .grid,
    .cats,
    .quick {
      gap: 10px;
    }
    .item {
      padding: 10px;
    }
    .item img {
      height: 120px;
    }
    .tile b,
    .item b {
      font-size: 15px;
    }
    .price {
      font-size: 17px;
    }
    .detail {
      height: 240px;
    }
    .panel {
      padding: 14px;
    }
    .heading h2 {
      font-size: 22px;
    }
    .bar {
      gap: 10px;
    }
    .wrap {
      flex-wrap: wrap;
    }
    .top .wrap {
      gap: 4px;
    }
  }

  .ku {
    width: 78px;
    height: 42px;
    object-fit: cover;
  }
  .visual {
    position: absolute;
    right: 3%;
    width: 37%;
    bottom: 6%;
    height: 88%;
    display: grid;
    place-items: center;
  }
  .visual img {
    width: 100%;
    height: 100%;
    position: absolute;
    filter: drop-shadow(0 16px 12px #16382040);
    transition: 0.3s;
  }
  .visual:hover img {
    transform: translateY(-5px);
  }
  #feed,
  #benefit:has(.story) {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 20px;
  }
  #feed:has(article) {
    display: block;
  }
  .story {
    border-radius: 18px;
    border: 1px solid var(--line);
    overflow: hidden;
  }
  .story img {
    width: 100%;
    aspect-ratio: 16/9;
    object-fit: cover;
  }
  .story b {
    display: block;
    padding: 16px;
    font-weight: 500;
  }
  @media (min-width: 1100px) {
    .quick ~ .grid {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  @media (max-width: 1150px) {
    .ku {
      display: none;
    }
  }

  @media (max-width: 720px) {
    #feed,
    #benefit:has(.story) {
      grid-template-columns: 1fr;
    }
    .visual {
      bottom: 3%;
      height: 49%;
      right: 1%;
    }
    .actions {
      gap: 12px;
    }
  }

  .member {
    text-align: center;
    max-width: 490px;
    padding: clamp(20px, 4vw, 38px);
    box-shadow: 0 12px 40px #16492b0d;
  }
  .member-logo {
    width: 85px;
    margin-bottom: 8px;
  }
  .member h2,
  .switch-member a,
  .forgot-link {
    color: var(--dark);
    font-weight: 600;
  }
  .member small {
    display: block;
    color: var(--muted);
    margin: 10px 0;
  }
  .member form {
    text-align: left;
  }
  .member input {
    margin-top: 6px;
  }
  .forgot-link {
    display: block;
    text-align: right;
    font-size: 14px;
  }
  .member .cta,
  .thaid {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 52px;
    gap: 10px;
    font-weight: 600;
    border-radius: 14px;
  }
  .member .cta,
  .switch-member {
    margin-top: 18px;
  }
  .thaid {
    border: 1px solid var(--line);
    background: white;
  }
  .thaid:hover {
    border-color: var(--primary);
  }
  .thaid img {
    width: 66px;
  }
  .or {
    display: flex;
    gap: 14px;
    align-items: center;
    margin: 15px 0;
    color: var(--muted);
  }
  .or:before,
  .or:after {
    content: "";
    flex: 1;
    border-top: 1px solid var(--line);
  }
  body {
    min-height: 100dvh;
    display: flex;
    flex-direction: column;
    font-size: 15px;
  }
  .wrap,
  main {
    width: min(92%, 1160px);
  }
  main {
    flex: 1;
    min-height: 0;
    padding: 24px 0 56px;
  }
  .bar {
    padding: 10px 0;
  }
  .brand img {
    width: 54px;
  }
  .brand {
    font-size: 24px;
  }
  .heading {
    margin: 32px 0 14px;
  }
  .heading h2 {
    font-size: 24px;
  }
  .showcase {
    display: grid;
    grid-template-columns: 2.55fr 1fr;
    gap: 18px;
  }
  .campaign {
    position: relative;
    border-radius: 22px;
    overflow: hidden;
    background:
      radial-gradient(ellipse at 65% 120%, #40864b, transparent 68%),
      linear-gradient(116deg, #063e32, #176748);
    color: white;
  }
  .promotion {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    height: 100%;
    padding: 20px;
  }
  .promotion:hover {
    color: white;
  }
  .promotion > div {
    padding: 0 0 30px 4%;
    flex: 1;
  }
  .promotion span {
    color: #d2f6bc;
  }
  .promotion h1 {
    font-size: clamp(26px, 2.65vw, 38px);
    line-height: 1.28;
    margin: 12px 0 20px;
    text-wrap: balance;
  }
  .promotion strong {
    display: inline-flex;
    gap: 14px;
    align-items: center;
    background: #ffca69;
    color: #173f2b;
    padding: 9px 18px;
    border-radius: 99px;
  }
  .promotion img {
    width: min(40%, 280px);
    border-radius: 16px;
  }
  .pager {
    position: absolute;
    bottom: 14px;
    left: 6%;
    display: flex;
  }
  .pager button {
    padding: 9px 4px;
  }
  .pager [data-do="slide"]:after {
    display: block;
    content: "";
    background: #ffffff70;
    width: 8px;
    height: 8px;
    border-radius: 30px;
  }
  .pager [aria-pressed="true"]:after {
    width: 26px;
    background: white;
  }
  .showcase .quick {
    margin: 0;
    grid-template-columns: 1fr;
    gap: 14px;
  }
  .quick .tile {
    background: #edf7ec;
    flex-wrap: nowrap;
    border: none;
  }
  .quick .tile:nth-child(2) {
    background: #fff3da;
  }
  .quick .tile:first-child i:first-child,
  .quick .tile:nth-child(2) i:first-child {
    background: #ffffffb0;
    width: 52px;
    height: 52px;
  }
  .quick .tile:nth-child(2) i:first-child {
    color: #aa691a;
  }
  .quick small {
    display: block;
    font-size: 13px;
  }
  .cats .tile {
    background: white;
    gap: 10px;
    padding: 13px;
  }
  .cats img {
    background: #f4f7ef;
    padding: 5px;
  }
  .tile b,
  .item b {
    font-size: 16px;
  }
  .popular .grid {
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 12px;
  }
  .item {
    padding: 14px;
    gap: 5px;
  }
  .item img {
    height: 150px;
    margin-bottom: 8px;
  }
  .popular img {
    height: 128px;
  }
  .price {
    font-size: 19px;
  }
  .story b {
    padding: 0;
    margin: 14px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  #benefit .story img {
    aspect-ratio: 1;
    object-fit: contain;
  }
  footer {
    background: #103e33;
    padding: 36px 0 20px;
  }
  footer .foot {
    display: grid;
    grid-template-columns: 1.5fr repeat(3, 1fr);
    align-items: start;
  }
  .foot > div {
    display: grid;
    gap: 7px;
  }
  .foot b {
    font-size: 16px;
    margin-bottom: 6px;
  }
  .foot a {
    color: #d1e5da;
    font-size: 14px;
  }
  .foot .footlogo {
    font-size: 21px;
    color: white;
    font-weight: 600;
  }
  .footlogo img {
    width: 46px;
    border-radius: 50%;
    margin-right: 8px;
  }
  .legal {
    border-top: 1px solid #ffffff30;
    padding: 18px 80px 0 0;
    margin-top: 28px;
    color: #cbded4;
  }
  #assistant,
  #dock {
    position: fixed;
    right: 22px;
    bottom: 22px;
    z-index: 8;
    box-shadow: 0 10px 40px #002a2533;
  }
  #assistant {
    background: white;
    border-radius: 50%;
    width: 66px;
    height: 66px;
    border: 3px solid white;
  }
  #assistant img {
    width: 100%;
    border-radius: 50%;
  }
  #assistant b {
    position: absolute;
    bottom: -3px;
    right: -3px;
    background: #176448;
    color: white;
    border-radius: 20px;
    padding: 1px 8px;
    font-size: 12px;
  }
  #dock:not([hidden]) {
    display: flex;
    flex-direction: column;
    width: min(390px, 94vw);
    height: min(560px, 90dvh);
    border-radius: 22px;
    overflow: hidden;
    background: white;
    border: 1px solid var(--line);
  }
  #dock.night {
    background: #15332d;
  }
  .chatbar,
  .tools,
  #dock form {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 16px;
  }
  .chatbar {
    background: #126047;
    color: white;
    font-size: 17px;
  }
  .chatbar img {
    width: 42px;
    border-radius: 50%;
  }
  .chatbar button {
    margin-left: auto;
    font-size: 28px;
    color: white;
    width: 35px;
  }
  .tools {
    justify-content: space-around;
    font-size: 13px;
    border-bottom: 1px solid #80808038;
  }
  .messages {
    flex: 1;
    overflow: auto;
    padding: 16px;
    overscroll-behavior: contain;
  }
  .messages button {
    font-size: 13px;
    margin: 5px 4px 0 0;
    padding: 7px 10px;
    max-width: 100%;
  }
  .messages .user,
  .pending:not(:empty) {
    background: #176448;
    color: white;
    width: fit-content;
    margin-left: auto;
    padding: 12px;
    border-radius: 14px;
  }
  #dock form {
    border-top: 1px solid #80808035;
  }
  #dock form button {
    white-space: nowrap;
  }
  output:not(:empty) {
    z-index: 20;
    pointer-events: none;
  }
  @media (max-width: 1050px) {
    .popular .grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
    .showcase {
      grid-template-columns: 1fr;
    }
    .showcase .quick {
      grid-template-columns: 1fr 1fr;
    }
    .promotion img {
      width: 225px;
    }
    .bar {
      gap: 10px;
    }
    nav {
      justify-content: center;
    }
  }

  @media (max-width: 720px) {
    main {
      padding: 14px 0 32px;
    }
    .brand img {
      width: 40px;
    }
    .brand {
      font-size: 19px;
    }
    nav {
      justify-content: flex-start;
      gap: 20px;
      font-size: 14px;
    }
    .heading h2 {
      font-size: 19px;
    }
    .heading {
      margin: 24px 0 12px;
    }
    .heading a {
      font-size: 13px;
    }
    .showcase,
    .showcase .quick {
      gap: 10px;
    }
    .promotion {
      padding: 12px;
      min-height: 214px;
      gap: 6px;
    }
    .promotion > div {
      padding: 0 0 22px 2%;
    }
    .promotion span {
      font-size: 11px;
    }
    .promotion h1 {
      font-size: clamp(17px, 4.6vw, 24px);
      margin: 8px 0 12px;
    }
    .promotion strong {
      padding: 6px 10px;
      font-size: 12px;
    }
    .promotion img {
      width: 43%;
    }
    .pager {
      bottom: 4px;
      left: 4%;
    }
    .quick .tile {
      display: block;
      padding: 12px;
    }
    .quick .tile > i:first-child {
      display: none;
    }
    .quick small {
      font-size: 11px;
    }
    .tile b,
    .item b {
      font-size: 14px;
    }
    .popular .grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .item {
      padding: 10px;
    }
    .item img {
      height: 110px;
    }
    .price {
      font-size: 17px;
    }
    .cats i {
      display: none;
    }
    .cats .tile {
      text-align: center;
    }
    .cats img {
      display: block;
      margin: 0 auto 6px;
    }
    footer .foot {
      grid-template-columns: 1fr 1fr;
      gap: 22px 10px;
    }
    .foot a {
      font-size: 13px;
    }
    .foot .footlogo {
      font-size: 16px;
    }
    .footlogo img {
      width: 30px;
      margin-right: 1px;
    }
    .legal {
      padding-right: 68px;
      gap: 4px;
      font-size: 12px;
    }
    #dock,
    #assistant {
      bottom: 12px;
      right: 3vw;
    }
    #assistant {
      width: 54px;
      height: 54px;
    }
    #dock input {
      font-size: 16px;
    }
  }

  .cats .tile.selected {
    border-color: var(--primary);
    background: var(--soft);
    color: var(--dark);
  }
  .subfilters {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-top: 18px;
  }
  .subfilters a {
    padding: 7px 14px;
    border-radius: 24px;
    font-size: 14px;
  }
  .result-count {
    margin: 18px 0 12px;
    color: var(--muted);
    font-size: 14px;
  }
  .showcase {
    grid-template-columns: minmax(0, 1fr);
  }
  .showcase .quick {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .campaign {
    height: clamp(180px, 31vw, 390px);
    background: #173d31;
  }
  .news-track {
    display: flex;
    height: 100%;
    transition: transform 0.65s ease;
  }
  .news-track a {
    flex: 0 0 100%;
    position: relative;
    overflow: hidden;
  }
  .news-track img {
    width: 100%;
    height: 100%;
    position: absolute;
    inset: 0;
  }
  .news-track .backdrop {
    filter: blur(18px) brightness(0.77);
    object-fit: cover;
    transform: scale(1.12);
  }
  .campaign .pager {
    left: auto;
    right: 12px;
    bottom: 10px;
    align-items: center;
    background: #09241daa;
    padding: 0 8px;
    border-radius: 30px;
  }
  .pager [data-do="autoplay"] {
    color: white;
    font: bold 12px sans-serif;
    width: 26px;
  }
  @media (max-width: 720px) {
    .campaign {
      height: auto;
      aspect-ratio: 1.9;
      border-radius: 14px;
    }
    .campaign .pager {
      bottom: auto;
      top: 6px;
      right: 6px;
      transform: scale(0.82);
      transform-origin: top right;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .news-track {
      transition: none;
    }
  }
}

[hidden] {
  display: none !important;
}
#workspace {
  display: block;
  min-height: 56vh;
  padding-block: 24px;
  overflow-wrap: anywhere;
}
#workspace article {
  display: block;
  max-height: none;
  overflow: visible;
}
#workspace p {
  font-size: 16px;
  margin: 12px 0;
}
#workspace .panel {
  box-shadow: 0 5px 24px #163d2310;
}
#workspace .cta,
#workspace .soft,
#dock button {
  margin: 3px;
}
#workspace input,
#workspace select,
#dock input {
  font: inherit;
}
#workspace .thumb {
  object-fit: contain;
}
#workspace .detail {
  object-fit: contain;
}
#workspace .heading {
  justify-content: space-between;
}
#workspace .cartline {
  flex-wrap: wrap;
}
#workspace .cartline b {
  flex: 1;
  min-width: 110px;
}
#workspace .article img {
  width: auto;
  max-width: 100%;
}
#assistant,
#dock {
  z-index: 30;
}
#dock .messages {
  overflow-wrap: anywhere;
}
#dock button {
  font: inherit;
}
#dock .tools button {
  color: inherit;
}
#dock .chatbar button {
  font-size: 24px;
  color: white;
}
#dock .bubble.user {
  color: white;
}
#assistant img {
  display: block;
}
output:not(:empty) {
  z-index: 50;
}
.actions a[data-count]:not([data-count=""])::after {
  content: attr(data-count);
  position: absolute;
  top: -8px;
  right: -11px;
  background: var(--g);
  color: white;
  font: 12px K;
  padding: 0 5px;
  border-radius: 15px;
}
.search {
  display: flex;
  border: 1px solid var(--line);
  padding: 3px;
  border-radius: 28px;
  box-shadow: 0 3px 12px #1231;
}
.search input {
  font: inherit;
  border: none;
  min-width: 0;
  padding: 4px 14px;
  flex: 1;
  border-radius: 24px;
}
.search button {
  background: var(--g);
  color: white;
  padding: 7px 20px;
  border-radius: 24px;
}
#assistant,
#dock {
  position: fixed;
  right: min(3vw, 22px);
  bottom: 18px;
}
#workspace {
  width: min(92%, 1160px);
}
#workspace .panel {
  min-width: 0;
}
#workspace .story img {
  width: 100%;
  object-fit: cover;
}
#workspace .story b {
  font-size: 15px;
}
#workspace .cta,
#workspace .soft {
  font-family: K, sans-serif;
}
#workspace .item img {
  object-fit: contain;
}
#workspace .item {
  min-width: 0;
}
#workspace .panel,
#dock {
  overflow-wrap: anywhere;
}
#workspace .article img {
  display: block;
  max-width: 100%;
  margin: auto;
}
#workspace .member-logo {
  width: 82px;
}
#workspace .member input {
  box-sizing: border-box;
}
#workspace .between {
  display: flex;
  justify-content: space-between;
}
#workspace .item small {
  padding: 4px 8px;
}
#workspace .item img {
  max-width: 100%;
}
#workspace .cta:disabled {
  opacity: 0.6;
}
#dock form input {
  min-width: 0;
}
#workspace .panel form button {
  margin-top: 10px;
}
#workspace .article p {
  line-height: 1.85;
}
@media (max-width: 720px) {
  #workspace .grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  #workspace .panel {
    padding: 12px;
  }
  #workspace .split {
    grid-template-columns: minmax(0, 1fr);
  }
}

#workspace {
  padding: 32px 0 60px;
  max-width: 1100px;
}
#workspace .heading {
  margin: 22px 0 16px;
  align-items: center;
}
#workspace > .heading:first-child {
  margin-top: 0;
}
#workspace h2 {
  font-size: clamp(21px, 2vw, 27px);
  line-height: 1.35;
  text-align: left;
  margin: 0 0 14px;
}
#workspace .heading h2 {
  margin: 0;
}
#workspace .panel {
  padding: 24px;
  border-radius: 18px;
  margin: 0 0 18px;
}
#workspace .narrow {
  margin: 0 auto;
  max-width: 720px;
}
#workspace .split {
  grid-template-columns: minmax(0, 1.35fr) minmax(315px, 1fr);
  align-items: start;
}
#workspace :is(.cta, .soft),
#dock :is(.cta, .soft),
.buttons .btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  font:
    500 15px/1.35 K,
    sans-serif;
  padding: 10px 18px;
  min-height: 44px;
  border-radius: 11px;
  margin: 0;
  transition:
    background 0.2s,
    box-shadow 0.2s;
}
#workspace .cta:hover {
  box-shadow: 0 4px 12px #17644829;
}
#workspace .rowx {
  gap: 10px;
  margin: 16px 0;
}
#workspace label,
.access label {
  display: block;
  font-size: 15px;
  margin: 0;
}
#workspace form {
  display: grid;
  gap: 16px;
}
#workspace :is(input:not([type="checkbox"]), select) {
  font: 16px K;
  width: 100%;
  min-width: 0;
  border: 1px solid #d8e3da;
  padding: 10px 13px;
  border-radius: 10px;
  margin: 6px 0 0;
  min-height: 46px;
}
#workspace input:focus {
  outline: 3px solid #2e7d321c;
  border-color: var(--g);
}
#workspace input[readonly] {
  background: #f4f7f4;
  color: #647568;
}
#workspace
  form:is([data-form="address"], [data-form="profile"], [data-form="add"], [data-form="farm"]) {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
#workspace form :is(button.cta, label:has(input[type="file"])) {
  grid-column: 1/-1;
}
#workspace form[data-form="add"] label {
  grid-column: 1/-1;
  max-width: 140px;
}
#workspace form[data-form="add"] .cta {
  grid-column: auto;
}
#workspace .panel form button {
  margin: 0;
}
#workspace aside .cta,
#workspace .grid .cta {
  width: 100%;
}
#workspace .grid .panel {
  margin: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}
#workspace .grid .panel hr {
  margin-top: auto;
  width: 100%;
}
#workspace .grid {
  gap: 16px;
}
#workspace .chip {
  font-size: 14px;
  padding: 9px 12px;
}
#workspace .cartline {
  display: flex;
  gap: 12px;
  padding: 16px;
  align-items: center;
}
#workspace .cartline input[type="number"] {
  width: 76px;
  margin: 0;
}
#workspace [data-do="clear"] {
  background: #fff2ee;
  color: #923f32;
}
#workspace .access {
  max-width: 960px;
  margin: auto;
  border-radius: 24px;
  border: 1px solid var(--line);
  display: grid;
  grid-template-columns: 45% 55%;
  overflow: hidden;
  box-shadow: 0 12px 45px #123c2410;
}
.access-art {
  background:
    radial-gradient(circle at 50% 50%, #fffde6 0 32%, transparent 32.2%),
    linear-gradient(145deg, #f3f9ed, #badbb8);
  position: relative;
}
.access-art img {
  position: absolute;
  inset: 6%;
  width: 88%;
  height: 88%;
  object-fit: contain;
}
.access-body {
  padding: clamp(24px, 4vw, 50px);
  min-width: 0;
}
.access-body .seal {
  width: 62px;
  margin-bottom: 14px;
}
#workspace .access h2 {
  font-size: 29px;
  margin: 0;
}
#workspace .access p {
  color: #68776c;
  margin: 6px 0 22px;
}
.access .passline {
  position: relative;
}
#workspace .passline input {
  padding-right: 68px;
}
.passline button {
  position: absolute;
  right: 12px;
  bottom: 11px;
  color: var(--g);
}
.access a {
  color: var(--g);
  font-weight: 500;
}
.access .forgot-link {
  text-align: right;
  margin: 0;
  font-size: 14px;
}
.access [role="alert"] {
  color: #aa392d;
}
.access [role="alert"]:empty {
  display: none;
}
.access .switch-member {
  text-align: center;
  margin: 18px 0;
}
#dock .chatbar button {
  margin-left: auto;
}
#dock .messages .soft {
  font-size: 13px;
  padding: 7px 10px;
  min-height: 36px;
  margin: 3px;
}
#workspace .article {
  margin: 0 auto 20px;
}
@media (max-width: 850px) {
  #workspace .split {
    grid-template-columns: minmax(0, 1fr);
  }
  #workspace .access {
    display: block;
    max-width: 510px;
  }
  .access-art {
    height: 156px;
  }
  #workspace .panel {
    padding: 18px;
  }
  #workspace .detail {
    height: 240px;
  }
}

@media (max-width: 600px) {
  #workspace {
    padding: 18px 0 36px;
  }
  #workspace form:is([data-form="address"], [data-form="profile"], [data-form="farm"]) {
    grid-template-columns: 1fr;
  }
  #workspace :is(.cta, .soft),
  .buttons .btn {
    font-size: 14px;
    padding: 10px 12px;
  }
  #workspace .panel {
    padding: 14px;
  }
  #workspace .grid {
    gap: 10px;
  }
  #workspace .access h2 {
    font-size: 24px;
  }
  .access-body {
    padding: 20px;
  }
  #workspace .cartline b {
    min-width: 45%;
  }
  #workspace .heading a {
    font-size: 13px;
  }
  #workspace .chip {
    font-size: 12px;
    padding: 7px 9px;
  }
  #workspace .grid .panel {
    padding: 16px;
  }
  #workspace .item .price {
    font-size: 17px;
  }
  #workspace .heading {
    flex-wrap: wrap;
  }
}

#workspace .access .thaid {
  display: flex;
  width: 100%;
  justify-content: center;
  align-items: center;
  gap: 10px;
  height: 46px;
  border: 1px solid #cdded2;
  border-radius: 11px;
  background: white;
  font: 500 15px K;
}
#workspace .access .thaid:hover {
  background: #f3faf4;
  border-color: var(--g);
}
.access .thaid img {
  width: 58px;
  height: 30px;
  object-fit: contain;
}
#thai-info {
  text-align: center;
  font-size: 13px;
  color: #57695d;
  margin-top: 8px;
}
#workspace .access .thaid,
#workspace .thai-policy :is(.cta, .soft) {
  display: flex;
  width: 100%;
  height: 52px;
  gap: 8px;
  border-radius: 14px;
  padding: 0 16px;
  font: 600 15px K;
}
#workspace .access .thaid img {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  object-fit: cover;
}
#workspace .access .thaid:disabled {
  opacity: 0.65;
}
.thai-wait {
  padding: 24px 26px;
  border: 0;
  border-radius: 22px;
  box-shadow: 0 10px 24px #0002;
  font: 14px K;
}
.thai-wait::backdrop {
  background: #0006;
}
.thai-wait div:before {
  content: "";
  display: block;
  margin: 0 auto 14px;
  width: 32px;
  height: 32px;
  border: 3px solid #e2eee4;
  border-top-color: var(--g);
  border-radius: 50%;
  animation: thaiSpin 0.7s linear infinite;
}
@keyframes thaiSpin {
  to {
    transform: rotate(360deg);
  }
}
#workspace .terms {
  max-height: 48dvh;
  overflow: auto;
  padding-right: 12px;
  margin-bottom: 16px;
}
#workspace .terms p {
  font-size: 14px;
  line-height: 1.65;
  color: #53665b;
}
#workspace .terms h3 {
  font-size: 16px;
  margin-top: 14px;
}
#workspace .terms small:first-of-type {
  background: #ffefd3;
  color: #8a500c;
}
#workspace .thai-policy .soft {
  margin-top: 10px;
  background: white;
  border: 1px solid var(--line);
}
.account-head {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #526758;
  font-size: 14px;
  margin-bottom: 20px;
}
.account-head svg {
  width: 11px;
}
.account-layout {
  display: grid;
  grid-template-columns: 270px minmax(0, 1fr);
  gap: 28px;
  align-items: start;
}
.account-menu,
.account-card {
  border-radius: 18px;
  border: 1px solid #e1ebe2;
  box-shadow: 0 5px 24px #163d2108;
  overflow: hidden;
}
.account-menu {
  padding: 20px 14px;
  display: grid;
  gap: 4px;
}
#workspace .account-menu h2 {
  font-size: 21px;
  margin: 4px 12px 14px;
}
.account-menu a,
.account-menu button {
  display: flex;
  align-items: center;
  gap: 13px;
  font-size: 15px;
  min-height: 46px;
  padding: 10px 13px;
  border-radius: 10px;
  text-align: left;
}
.account-menu a:hover,
.account-menu [aria-current] {
  background: #edf7ed;
  color: var(--g);
  font-weight: 500;
}
.account-menu svg {
  width: 19px;
  height: 19px;
  flex: none;
  color: var(--g);
}
.account-menu b {
  margin-left: auto;
  font: 14px K;
  color: #617464;
}
.account-menu button {
  margin-top: 12px;
  border-top: 1px solid var(--line);
  border-radius: 0;
  color: #975039;
}
.account-menu button svg {
  color: inherit;
}
#workspace .account-card form[data-form="profile"] {
  display: block;
}
.identity {
  display: inline-block;
  border-radius: 20px;
  padding: 3px 11px;
  color: #216237;
  background: #ffffffcc;
  font-size: 13px;
  margin-top: 7px;
}
#avatarPreview {
  display: grid;
  place-items: center;
  background: #246f43;
  color: white;
  border: 4px solid white;
  border-radius: 50%;
  overflow: hidden;
  width: 92px;
  height: 92px;
  font-size: 38px;
}
#avatarPreview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  min-height: 0;
}
.temp-note {
  color: #667368;
  font-size: 14px;
  margin: -10px 0 18px;
}
.account-buttons {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  border-top: 1px solid var(--line);
  padding-top: 22px;
  margin-top: 28px;
}
.account-delete {
  margin: 16px 0 0 auto;
  width: fit-content;
  color: #67786c;
  font-size: 14px;
}
.account-delete summary {
  border: none;
  box-shadow: none;
  display: list-item;
  list-style: disclosure-closed;
  cursor: pointer;
}
#workspace .account-delete button {
  padding: 8px 15px;
  border-radius: 8px;
}
@media (max-width: 850px) {
  .account-layout {
    grid-template-columns: minmax(0, 1fr);
    gap: 18px;
  }
  .account-card {
    grid-row: 1;
  }
  .account-menu {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding: 12px;
  }
  .account-menu h2,
  .account-menu button {
    grid-column: 1/-1;
  }
  .account-menu a {
    padding: 7px;
    gap: 6px;
    font-size: 14px;
  }
  .account-person,
  .account-details {
    padding: 20px;
  }
}

@media (max-width: 560px) {
  #avatarPreview {
    width: 74px;
    height: 74px;
  }
  .account-buttons {
    margin-top: 20px;
    padding-top: 16px;
  }
  .account-menu {
    grid-template-columns: 1fr;
  }
  .account-menu a {
    padding: 8px 12px;
    font-size: 15px;
    gap: 12px;
  }
}

#workspace .account-head {
  display: none;
}
#workspace .policy-page {
  max-width: 850px;
  margin: auto;
}
.policy-page .terms a {
  color: var(--g);
  text-decoration: underline;
}
#workspace .policy-page .terms h3 {
  margin-top: 24px;
}
#workspace .policy-page .terms p {
  font-size: 15px;
  line-height: 1.8;
}
#workspace:is([data-page="cart"], [data-page="product"], [data-page="addresses"]) {
  width: min(92%, 1080px);
  margin-inline: auto;
  padding-block: 20px 44px;
}
#workspace:is([data-page="cart"], [data-page="product"]) > .heading {
  margin: 0 0 14px;
}
#workspace:is([data-page="cart"], [data-page="product"], [data-page="addresses"]) h2 {
  font-size: 23px;
}
.subtotal {
  text-align: right;
  font-weight: 500;
}
.cart-total {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  margin-bottom: 16px;
}
.cart-total strong {
  font-size: 23px;
}
.address-actions {
  display: flex;
  grid-column: 1/-1;
  justify-content: flex-end;
  gap: 10px;
  border-top: 1px solid var(--line);
  margin-top: 6px;
  padding-top: 16px;
}
.address-actions .soft {
  min-width: 94px;
}
.address-actions .cta {
  min-width: 150px;
}
@media (max-width: 760px) {
  #workspace[data-page="product"] .split .panel,
  #workspace[data-page="addresses"] .narrow {
    padding: 16px;
  }
}

@media (max-width: 640px) {
  .address-actions .soft,
  .address-actions .cta {
    min-width: 0;
    flex: 1;
  }
}

#workspace:is([data-page="cart"], [data-page="checkout"]) {
  width: min(92%, 1136px);
  padding: 20px 0 48px;
  margin: auto;
}
#workspace:is([data-page="cart"], [data-page="checkout"]) > .heading {
  margin: 0 0 16px;
  align-items: center;
}
.purchase {
  display: grid;
  grid-template-columns: minmax(0, 2fr) minmax(295px, 1fr);
  align-items: start;
  gap: 22px;
}
.purchase-left {
  display: grid;
  gap: 16px;
  min-width: 0;
}
.order-box {
  border: 1px solid #dfeae1;
  border-radius: 16px;
  background: #fff;
  padding: 20px 22px;
  box-shadow: 0 5px 20px #173e2708;
  min-width: 0;
}
.order-head,
.purchase-summary > div,
.purchase-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
#workspace :is(.order-box, .ship-card) h3 {
  font-size: 18px;
  margin: 0;
}
.order-head button,
.manage {
  color: #236d38;
  font-size: 14px;
  font-weight: 500;
}
.purchase button[data-do="remove"] {
  color: #aa4f40;
  font-size: 14px;
}
.purchase button:disabled {
  opacity: 0.4;
  cursor: default;
}
.purchase-row {
  display: grid;
  grid-template-columns: 60px minmax(0, 1fr) auto 90px;
  border-top: 1px solid #edf1eb;
  padding: 15px 0;
  gap: 14px;
}
.purchase-row.editable {
  grid-template-columns: 18px 60px minmax(0, 1fr) 106px 85px 32px;
}
.purchase-row:first-of-type,
.order-head + .purchase-row {
  margin-top: 14px;
}
.purchase-row:last-child {
  padding-bottom: 0;
}
.purchase-row strong {
  text-align: right;
  color: #18582b;
  white-space: nowrap;
}
#workspace .purchase-row .thumb {
  width: 60px;
  height: 60px;
  object-fit: contain;
}
.purchase-row input {
  margin: 0;
}
.purchase-name a {
  font-weight: 500;
  line-height: 1.4;
}
.purchase-name span,
.purchase-summary > span {
  display: block;
  color: #66766b;
  font-size: 13px;
  margin-top: 5px;
}
.stepper input::-webkit-inner-spin-button,
.stepper input::-webkit-outer-spin-button {
  appearance: none;
}
#workspace .purchase-summary h3 {
  margin-bottom: 16px;
}
#workspace .purchase-summary p,
.purchase-summary > div {
  margin: 10px 0;
  color: #526558;
  font-size: 15px;
}
#workspace .purchase-summary p:last-of-type {
  border-top: 1px solid var(--line);
  padding-top: 14px;
  margin: 16px 0;
  font-weight: 500;
}
.purchase-summary p:last-of-type b {
  font-size: 23px;
  color: var(--g);
}
.purchase-summary .cta {
  width: 100%;
}
.purchase-summary > span {
  text-align: center;
  margin-top: 10px;
}
.ship-card {
  line-height: 1.75;
  color: #53675a;
}
.ship-card .order-head {
  margin-bottom: 8px;
}
.ship-card b {
  color: #18392b;
}
.delivery {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
.delivery > * {
  min-width: 0;
}
#workspace .delivery select {
  font-size: 15px;
  max-width: 100%;
}
.keep-profile {
  min-width: 0;
  border: 1px solid var(--line);
  border-radius: 12px;
  margin: 16px 0;
  padding: 14px;
}
#workspace .keep-profile p {
  font-size: 13px;
  color: #617264;
  margin-bottom: 0;
}
@media (min-width: 981px) {
  .purchase-summary {
    position: sticky;
    top: 85px;
  }
}

@media (max-width: 980px) {
  .purchase {
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
  }
  .purchase-summary {
    width: 100%;
  }
}

@media (max-width: 710px) {
  .order-box,
  .profile-shipping {
    padding: 15px;
  }
  .purchase-row,
  .purchase-row.editable {
    gap: 9px;
    grid-template-columns: 48px minmax(0, 1fr) auto;
  }
  .purchase-row.editable {
    grid-template-columns: 18px 48px minmax(0, 1fr) 30px;
  }
  #workspace .purchase-row .thumb {
    width: 48px;
    height: 48px;
  }
  .purchase-row.editable strong {
    grid-column: 3/5;
    grid-row: 2;
    justify-self: end;
    pointer-events: none;
  }
  .purchase-row.editable button[data-do="remove"] {
    grid-row: 1;
    grid-column: 4;
  }
  .purchase-row:not(.editable) .units {
    grid-row: 2;
    grid-column: 2;
  }
  .purchase-row:not(.editable) strong {
    grid-row: 1/3;
    grid-column: 3;
  }
  .purchase-row:not(.editable) .thumb {
    grid-row: 1/3;
  }
  .delivery {
    grid-template-columns: 1fr;
  }
  .purchase-name {
    font-size: 14px;
  }
  #workspace .purchase-summary {
    margin-bottom: 45px;
  }
}

.local-qr {
  text-align: center;
}
.qr-symbol {
  display: grid;
  place-items: center;
  background: #eaf6ea;
  width: 180px;
  height: 180px;
  margin: 16px auto;
  border-radius: 22px;
  color: #195d30;
}
.qr-symbol svg {
  width: 122px;
  height: 122px;
}
.order-track {
  padding: 0;
  list-style: none;
  color: #76817b;
  line-height: 2.2;
}
.order-track li:before {
  content: "○";
  margin-right: 10px;
}
.order-track .passed {
  color: #236e33;
}
.order-track .passed:before {
  content: "✓";
}
#workspace .local-state :is(.cta, .soft) {
  width: 100%;
  margin-top: 12px;
}
#workspace .local-state form {
  margin-top: 14px;
}
.checkout-progress,
.checkout-progress span,
.checkout-progress b,
.checkout-grid h3,
.pay-method,
.bill-coupon label {
  display: flex;
  align-items: center;
  gap: 9px;
}
.checkout-progress span:first-child:after,
.checkout-progress span:last-child:before {
  content: "";
  height: 1px;
  background: #c2d8c7;
  width: 28px;
}
.delivery-options {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-top: 16px;
}
#workspace .delivery-choice {
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px;
  border-radius: 12px;
  border: 1px solid #dce5df;
}
.delivery-choice:has(:checked) {
  background: #f1faf1;
  box-shadow: inset 0 0 0 1.5px #348348;
  color: #1d6534;
}
.delivery-choice input {
  margin: 0;
  accent-color: #26773c;
  width: 17px;
  height: 17px;
}
.delivery-choice em {
  display: block;
  font-size: 13px;
  color: #64776a;
}
.delivery-choice strong,
.pay-method span {
  margin-left: auto;
}
.pay-method span,
.bill-note {
  font: 13px K;
  color: #617365;
}
@media (max-width: 700px) {
  .checkout-progress span:first-child:after,
  .checkout-progress span:last-child:before {
    display: none;
  }
  .delivery-options {
    gap: 8px;
  }
  #workspace .delivery-choice {
    padding: 10px;
    gap: 6px;
    font-size: 14px;
  }
  .delivery-choice svg {
    display: none;
  }
}

@media (max-width: 370px) {
  .delivery-options {
    grid-template-columns: 1fr;
  }
}

#workspace .delivery-options .delivery-choice input[type="radio"] {
  width: 17px;
  height: 17px;
  min-height: 17px;
  margin: 0;
  padding: 0;
  border: none;
  flex: none;
}
#workspace .delivery-choice :is(span, strong, svg) {
  flex: none;
  white-space: nowrap;
}
@media (max-width: 1050px) {
  .delivery-choice svg {
    display: none;
  }
}

@media (max-width: 420px) {
  .delivery-options {
    grid-template-columns: 1fr;
  }
}

.actions {
  position: relative;
}
.actions a[aria-expanded="true"] span {
  display: none;
}
.km-pop,
.km-sheet {
  background: white;
  box-shadow: 0 7px 30px #123a2010;
  border-radius: 18px;
  padding: clamp(16px, 2vw, 28px);
  min-width: 0;
  overflow-wrap: anywhere;
}
.km-pop {
  position: absolute;
  right: 0;
  top: calc(100% + 14px);
  z-index: 50;
  width: min(286px, 90vw);
  max-height: 70vh;
  overflow: auto;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: 9px;
  box-shadow: 0 12px 42px #102d2326;
}
.km-greet {
  padding: 18px 20px;
  color: var(--muted);
  font-size: 14px;
}
.km-greet b {
  font-size: 17px;
  color: var(--dark);
}
.km-links,
.km-access {
  display: grid;
  gap: 6px;
  padding: 18px 0;
  border-top: 1px solid var(--line);
}
.km-pop .km-links,
.km-pop .km-access {
  padding: 14px;
}
.km-pop .km-access {
  background: #fafcfa;
}
.km-links a,
.km-access :is(a, button) {
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 10px 12px;
  border-radius: 9px;
  font-size: 15px;
  background: white;
  color: var(--ink);
}
.km-links a:hover {
  background: var(--soft);
}
.km-links b {
  margin-left: auto;
  padding: 0 8px;
  border-radius: 6px;
  background: var(--primary);
  color: white;
}
.km-links a.km-active,
.km-access a.km-login {
  background: var(--primary);
  color: white;
}
.km-active b {
  background: white;
  color: var(--primary);
}
.km-access a {
  justify-content: center;
  border: 1px solid var(--primary);
  color: var(--primary);
}
.km-access .km-out {
  color: #bb4040;
}
#workspace :is(.km-record, .km-record ol)[hidden],
.km-pop[hidden] {
  display: none;
}
.km-orders,
.km-cart {
  display: grid;
  gap: 22px;
  align-items: start;
  grid-template-columns: minmax(230px, 24%) minmax(0, 1fr);
}
.km-face {
  display: grid;
  place-items: center;
  width: 92px;
  height: 92px;
  border: 4px solid white;
  border-radius: 50%;
  overflow: hidden;
  margin: 0 auto 14px;
  background: var(--soft);
  color: var(--primary);
  box-shadow: 0 4px 16px #143c2120;
}
.km-face img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.km-face svg {
  width: 42px;
  height: 42px;
}
.km-sheet small {
  display: block;
  width: fit-content;
  padding: 4px 12px;
  background: var(--soft);
  color: var(--dark);
  border-radius: 24px;
  font-size: 13px;
}
.km-tools,
.km-ref,
.km-images,
.km-buttons,
.km-bottom,
.km-product,
.km-line {
  display: flex;
  align-items: center;
  gap: 12px;
}
.km-tools,
.km-ref,
.km-bottom,
.km-images {
  flex-wrap: wrap;
}
#workspace .km-tools :is(input, select),
#workspace .km-bottom select {
  width: auto;
  margin: 0;
  font-size: 14px;
  min-height: 42px;
  min-width: 0;
}
.km-record,
.km-item {
  margin-top: 18px;
  border: 1px solid var(--line);
  border-radius: 14px;
  padding: 20px;
  transition: 0.2s;
}
.km-record:hover,
.km-item:hover,
.km-record:focus-within {
  border-color: var(--primary);
  box-shadow: 0 8px 25px #12412410;
}
.km-ref b,
.km-line b {
  color: var(--ink);
  font-weight: 500;
}
.km-images img,
.km-product img {
  width: 64px;
  height: 64px;
  object-fit: contain;
  border-radius: 10px;
  border: 1px solid var(--line);
}
.km-line {
  justify-content: space-between;
  color: var(--muted);
  margin: 10px 0;
  font-size: 15px;
}
.km-head {
  padding-top: 0;
  border-bottom: 1px solid var(--line);
}
.km-grid strong,
.km-sum strong {
  justify-self: center;
  border-bottom: 2px solid;
  border-image: linear-gradient(90deg, var(--primary), transparent) 1;
  color: var(--dark);
}
.km-line.km-sum {
  margin: 24px 0;
  background: var(--soft);
  padding: 16px;
  border-radius: 12px;
  font-size: 17px;
  color: var(--dark);
}
.km-sum strong {
  font-size: 23px;
}
@media (max-width: 680px) {
  .km-tools label,
  #workspace .km-tools :is(input, select) {
    width: 100%;
  }
}

#workspace:has(> .account-layout) {
  width: min(90%, 1160px);
  max-width: 1160px;
  margin-inline: auto;
  padding: 22px 0 48px;
}
#workspace .member-content {
  min-width: 0;
  overflow-wrap: anywhere;
  background: white;
  border: 1px solid var(--line);
  border-radius: 18px;
  box-shadow: 0 5px 24px #163d2108;
  --inset: clamp(16px, 2.3vw, 30px);
  padding: var(--inset);
}
#workspace .member-content > :is(.account-card, .km-sheet, .narrow) {
  width: 100%;
  max-width: none;
  padding: 0;
  margin: 0;
  border: none;
  box-shadow: none;
}
#workspace .member-content .account-delete {
  margin: 16px var(--inset) 16px auto;
}
#workspace .member-content :is(.account-details, .account-person, .profile-shipping) {
  padding: var(--inset);
}
#workspace .member-content > .heading:first-child {
  margin-top: 0;
}
#workspace .member-content h2 {
  font-size: 22px;
  margin-top: 0;
}
#workspace .member-content :is(fieldset, form, label, .account-fields, .km-tools) {
  min-width: 0;
}
@media (max-width: 850px) {
  #workspace:has(> .account-layout) {
    width: 92%;
    padding-top: 16px;
  }
  .account-layout .member-content {
    grid-row: 1;
  }
  .account-layout .account-menu {
    min-width: 0;
  }
}

#workspace .km-status button:is(:hover, :focus-visible) {
  background: var(--soft);
  color: var(--primary);
}
.reward-top > span,
.voucher > span {
  color: var(--primary);
  font-weight: 500;
  white-space: nowrap;
}
.reward-days > div,
.voucher-value {
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 5px;
}
.reward-days svg,
.voucher-value svg {
  width: 23px;
  height: 23px;
  color: var(--primary);
}
.reward-days > div:last-child:not(.earned, .today) {
  background: #fff3dc;
  color: #925311;
}
.reward-days > div:last-child:not(.earned, .today) svg {
  color: var(--accent);
}
#workspace .cats {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  padding: 0;
  margin: 0;
}
#workspace .cats .tile {
  display: grid;
  grid-template-columns: 56px minmax(0, 1fr) 14px;
  align-items: center;
  gap: 10px;
  padding: 12px;
  text-align: left;
  line-height: 1.35;
}
#workspace .cats .tile img {
  width: 56px;
  height: 56px;
  object-fit: contain;
}
#workspace .cats .tile b {
  font-size: 15px;
}
#workspace .subfilters a {
  min-height: 36px;
  padding: 6px 14px;
  font-size: 14px;
  border-radius: 20px;
}
@media (max-width: 1050px) {
  #workspace .cats {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 580px) {
  #workspace .cats {
    gap: 8px;
  }
  #workspace .cats .tile {
    grid-template-columns: 40px minmax(0, 1fr);
    gap: 6px;
    padding: 8px;
  }
  #workspace .cats .tile img {
    width: 40px;
    height: 40px;
  }
  #workspace .cats .tile b {
    font-size: 13px;
  }
  #workspace .cats .tile svg {
    display: none;
  }
}

#workspace .product-results .product {
  min-width: 0;
}
#workspace .product-results .pic small {
  border-radius: 0;
  background: var(--g);
  padding: 3px 12px;
  color: white;
  margin: 0;
}
.address-option {
  margin: 12px 0;
  border: 1px solid var(--line);
  border-radius: 14px;
  overflow: hidden;
}
.address-option.selected {
  border-color: var(--primary);
  background: #f4faf3;
}
#workspace .address-pick {
  display: grid;
  grid-template-columns: 22px 1fr auto;
  width: 100%;
  align-items: start;
  gap: 12px;
  text-align: left;
  background: transparent;
  padding: 16px 18px 10px;
  color: inherit;
  font-weight: 400;
}
#workspace .address-pick:hover {
  background: var(--soft);
}
.address-mark {
  display: grid;
  place-items: center;
  border: 1px solid #93ae99;
  border-radius: 50%;
  height: 22px;
  width: 22px;
  color: white;
}
.selected .address-mark {
  background: var(--primary);
  border-color: var(--primary);
}
.address-text {
  display: block;
  color: #526658;
  margin-top: 5px;
  font-size: 14px;
}
.address-tag {
  font-size: 14px;
  color: var(--primary);
  font-weight: 500;
}
.selected .address-tag {
  background: var(--mint);
  border-radius: 18px;
  padding: 3px 12px;
}
.address-tools {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 0 18px 12px 52px;
  font-size: 14px;
}
#workspace .address-tools .remove-address {
  background: none;
  color: #a63d35;
  padding: 4px;
}
@media (max-width: 650px) {
  #workspace .address-pick {
    grid-template-columns: 22px 1fr;
    gap: 8px;
    padding: 12px;
  }
  .address-tag {
    grid-column: 2;
    justify-self: start;
  }
  .address-tools {
    padding-left: 42px;
  }
}

#workspace .delivery-book > p {
  color: #526658;
  margin: 0 0 16px;
}
#workspace .delivery-book details {
  margin-top: 18px;
}
#workspace .delivery-book summary {
  display: flex;
  width: fit-content;
  align-items: center;
  gap: 9px;
  min-height: 44px;
  margin-inline: auto;
  padding: 8px 18px;
  border: 1px solid #a6cdaa;
  border-radius: 12px;
  box-shadow: none;
  background: var(--soft);
  color: var(--dark);
  font-size: 15px;
  font-weight: 500;
  transition:
    background-color 0.18s,
    border-color 0.18s;
}
#workspace .delivery-book summary::before {
  content: "";
  width: 15px;
  height: 15px;
  background:
    linear-gradient(currentColor, currentColor) center/100% 2px no-repeat,
    linear-gradient(currentColor, currentColor) center/2px 100% no-repeat;
}
#workspace .delivery-book details[open] summary::before {
  background-size:
    100% 2px,
    0 0;
}
#workspace .delivery-book summary:hover {
  border-color: var(--primary);
  background: var(--mint);
}
#workspace .delivery-book summary:focus-visible {
  outline: 2px solid var(--primary);
  outline-offset: 3px;
}
#workspace .delivery-book form {
  margin-top: 16px;
}
.cart-shipping {
  container-type: inline-size;
  margin: 18px 0;
  color: var(--muted);
  font-size: 15px;
}
.cart-shipping .delivery-options {
  margin-top: 10px;
  gap: 10px;
  color: #193a29;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}
#workspace .cart-shipping .delivery-choice {
  display: grid;
  grid-template-columns: 18px 1fr auto;
  gap: 6px 8px;
  padding: 12px;
  font-size: 15px;
  line-height: 1.4;
}
#workspace .cart-shipping .delivery-choice svg {
  display: block;
  width: 18px;
  height: 18px;
  grid-area: 1/1;
}
#workspace .cart-shipping .delivery-choice input[type="radio"] {
  width: 16px;
  height: 16px;
  grid-area: 1/3;
  justify-self: end;
}
.cart-shipping .delivery-choice span {
  display: contents;
}
.cart-shipping .delivery-choice b {
  grid-area: 1/2;
}
.cart-shipping .delivery-choice em {
  grid-area: 2/1/3/3;
  font-style: normal;
}
.cart-shipping .delivery-choice strong {
  grid-area: 2/3;
  color: var(--primary);
}
@container (width < 300px) {
  .cart-shipping .delivery-options {
    grid-template-columns: 1fr;
  }
}

@container (width >= 390px) or (width < 300px) {
  #workspace .cart-shipping .delivery-choice {
    display: flex;
    gap: 10px;
  }
  .cart-shipping .delivery-choice span {
    display: block;
  }
}

#workspace #select-cart {
  width: 18px;
  height: 18px;
  min-height: 0;
  margin: 0;
  accent-color: var(--primary);
}
#workspace:is([data-page="addresses"], [data-page="checkout"]) h2 {
  animation: none;
}
.notice-top,
.notice-summary,
.notice-meta,
.notice-row,
.notice-body,
.notice-empty {
  display: flex;
  align-items: center;
  gap: 10px;
}
.notice-summary,
.notice-empty {
  background: #f1f8f1;
  color: #256835;
  padding: 15px 22px;
  font-size: 14px;
  border-radius: 16px 16px 0 0;
  border: 1px solid #dcebdc;
}
#workspace .fresh .notice-body:hover,
#workspace .notice-top button:hover {
  background: #e8f5e8;
}
.notice-icon,
.notice-delete {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  flex: none;
  border-radius: 50%;
}
.notice-icon.voucher-icon {
  background: #fff3dd;
  color: #a65c08;
}
.main-popup {
  border: 1px solid #dfe9df;
  border-radius: 22px;
  width: min(440px, calc(100% - 32px));
  padding: 30px;
  box-sizing: border-box;
  color: #193a29;
  background: #fff;
  box-shadow: 0 24px 80px #15392230;
}
.main-popup::backdrop {
  background: #10281c70;
  backdrop-filter: blur(3px);
}
.main-popup form {
  margin: 0;
}
.main-popup h2 {
  font-size: 22px;
  margin: 16px 0 12px;
  text-align: left;
  line-height: 1.45;
}
.main-popup p {
  font-size: 15px;
  line-height: 1.8;
  color: #617065;
  overflow-wrap: anywhere;
  margin: 0 0 26px;
}
.main-popup button {
  font: inherit;
  border: 0;
  cursor: pointer;
  border-radius: 12px;
  padding: 11px 20px;
  color: #256c36;
  background: #edf6ed;
}
.main-popup .popup-close {
  position: absolute;
  right: 14px;
  top: 10px;
  font-size: 26px;
  padding: 0;
  width: 36px;
  height: 36px;
  background: transparent;
  color: #647368;
}
.popup-symbol {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: #edf6ed;
  color: #287a39;
  font-size: 26px;
  font-weight: bold;
}
.popup-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
}
.main-popup .popup-actions button {
  min-height: 44px;
  font-weight: 600;
}
.main-popup .popup-actions button:only-child {
  margin-left: auto;
}
.main-popup .popup-actions button:last-child {
  background: #2e7e32;
  color: white;
  min-width: 104px;
}
.main-popup button:focus-visible {
  outline: 2px solid #287a39;
  outline-offset: 3px;
}
nav.catalog-pagination {
  position: static;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 6px;
  width: fit-content;
  max-width: 100%;
  margin: 28px auto 16px;
  padding: 6px;
  border: 0;
  border-radius: 999px;
  background: #f3f7f2;
  box-shadow: none;
  min-height: 0;
}
#workspace .catalog-pagination button,
.catalog-pagination button {
  display: grid;
  place-items: center;
  min-width: 36px;
  height: 36px;
  padding: 0 10px;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: #617064;
  font: 500 14px K;
  cursor: pointer;
  line-height: 1;
}
#workspace .catalog-pagination button[aria-current],
.catalog-pagination button[aria-current] {
  background: #2e7e32;
  color: white;
  box-shadow: 0 2px 6px #226d3420;
  font-weight: 700;
}
#workspace .catalog-pagination button:hover:not([aria-current]),
.catalog-pagination button:hover:not([aria-current]) {
  background: #e3efdf;
  color: #236d32;
}
.catalog-pagination button:focus-visible {
  outline: 2px solid #287a39;
  outline-offset: 2px;
}
.product-results,
.result-count,
#shop .listing {
  scroll-margin-top: 100px;
}
@keyframes km-popup-enter {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
@keyframes km-toast-enter {
  from {
    opacity: 0;
    translate: 0 8px;
  }
  to {
    opacity: 1;
    translate: 0 0;
  }
}
.main-popup[open] {
  animation: km-popup-enter 200ms ease-out;
}
output:not(:empty) {
  animation: km-toast-enter 180ms ease-out;
}
.product,
.cats a,
.tile {
  transition:
    transform 220ms ease,
    box-shadow 220ms ease,
    border-color 220ms ease;
}
.product .pic img {
  transition: transform 350ms cubic-bezier(0.2, 0.7, 0.3, 1);
}
.cta,
.soft,
.popup-actions button,
.catalog-pagination button,
.delivery-choice,
.notice-delete {
  transition:
    background-color 160ms ease,
    border-color 160ms ease,
    box-shadow 160ms ease,
    transform 160ms ease;
}
@media (hover: hover) and (pointer: fine) {
  .product:hover {
    transform: translateY(-5px);
    border-color: #b9d7bb;
    box-shadow: 0 12px 28px #1d492416;
  }
  .product:hover .pic img {
    transform: scale(1.045);
  }
  .cats a:hover,
  .tile:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 22px #1d492412;
  }
  .cta:hover,
  .popup-actions button[value="confirm"]:hover {
    box-shadow: 0 5px 14px #2e7e3226;
    filter: brightness(1.04);
  }
  .delivery-choice:hover {
    border-color: #83b88a;
  }
}

.cta:active,
.soft:active,
.popup-actions button:active,
.catalog-pagination button:active {
  transform: scale(0.97);
}
.product:focus-visible,
.tile:focus-visible,
.cta:focus-visible,
.soft:focus-visible {
  outline: 2px solid #287a39;
  outline-offset: 4px;
}
@media (hover: none) {
  .product:hover,
  .cats a:hover,
  .tile:hover,
  .product:hover img {
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto !important;
  }
  *,
  *::before,
  *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}

html {
  scrollbar-gutter: stable;
}
#workspace h2,
#front h2,
#workspace .four > a,
#front .four > a,
.news a {
  animation: none;
  animation-timeline: auto;
}
::view-transition-old(root) {
  animation-duration: 180ms;
  animation-timing-function: ease-out;
}
::view-transition-new(root) {
  animation-duration: 180ms;
  animation-timing-function: ease-out;
}
::view-transition-group(root) {
  animation-duration: 180ms;
}
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*),
  ::view-transition-old(*),
  ::view-transition-new(*) {
    animation: none !important;
  }
}

.seller-intro {
  color: #617367;
  line-height: 1.8;
}
.seller-links,
.seller-toolbar,
.store-group-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
  margin: 16px 0;
}
.seller-links {
  justify-content: flex-start;
}
.seller-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}
.seller-grid .order-box {
  margin: 0;
}
.seller-label {
  display: inline-block;
  background: #edf6ed;
  color: #28753b;
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 13px;
}
.store-group + .store-group {
  border-top: 1px solid #dfe9df;
  margin-top: 22px;
  padding-top: 16px;
}
.store-group-head b {
  color: #26723a;
}
@media (max-width: 640px) {
  .seller-grid {
    grid-template-columns: 1fr;
  }
}

.shop-profile {
  display: flex;
  align-items: center;
  gap: 28px;
  flex-wrap: wrap;
  padding: 30px;
  border: 1px solid #dfe9df;
  border-radius: 18px;
  background: linear-gradient(110deg, #f0f7ed, #fff 65%);
  margin: 16px 0 28px;
}
.shop-identity {
  display: flex;
  align-items: center;
  gap: 18px;
  flex: 1;
  min-width: 240px;
}
.shop-avatar {
  display: grid;
  place-items: center;
  width: 72px;
  height: 72px;
  flex: none;
  background: #267343;
  color: #fff;
  border-radius: 20px;
}
.shop-avatar svg {
  width: 34px;
  height: 34px;
}
#workspace .shop-identity h2 {
  font-size: 22px;
  margin: 4px 0 8px;
}
.shop-identity h2 a {
  color: inherit;
}
.shop-identity small,
.shop-identity p,
.shop-metrics span {
  color: #687a6b;
  font-size: 13px;
}
.shop-identity p {
  margin: 0;
  line-height: 1.7;
}
.shop-metrics {
  display: flex;
  gap: 28px;
}
.shop-metrics > div {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.shop-metrics strong {
  font-size: 24px;
  color: #246e38;
}
.shop-metrics strong small {
  font-size: 13px;
  font-weight: 400;
  color: #687a6b;
}
.shop-metrics .shop-stars {
  color: #af751d;
}
.shop-profile.compact {
  margin-top: 26px;
  background: #fff;
}
.shop-catalog-header,
.shop-catalog-header form,
.shop-filters {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
@media (max-width: 640px) {
  .shop-profile {
    padding: 20px;
    gap: 20px;
  }
  .shop-identity {
    min-width: 0;
    width: 100%;
  }
  .shop-avatar {
    width: 52px;
    height: 52px;
    border-radius: 14px;
  }
  #workspace .shop-identity h2 {
    font-size: 19px;
  }
  .shop-metrics {
    width: 100%;
    border-top: 1px solid #e1eadf;
    padding-top: 16px;
  }
  .shop-profile.compact > .soft {
    width: 100%;
    text-align: center;
  }
}

#workspace .shop-profile {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 24px;
  padding: 28px 32px;
  margin: 0 0 28px;
  background: #fff;
  border: 1px solid #e1e9df;
  border-radius: 18px;
  box-shadow: 0 6px 24px #1f442408;
  position: relative;
  overflow: hidden;
}
.shop-profile::before {
  content: "";
  position: absolute;
  inset: 0 auto 0 0;
  width: 4px;
  background: #2e7e32;
}
#workspace .shop-identity {
  min-width: 0;
  gap: 18px;
}
#workspace .shop-avatar {
  width: 64px;
  height: 64px;
  border-radius: 18px;
  background: #eaf4e7;
  color: #28773a;
  border: 1px solid #d9e9d4;
}
#workspace .shop-identity h2 {
  font-size: 22px;
  line-height: 1.5;
  margin: 5px 0 6px;
}
#workspace .shop-identity h2 a {
  padding: 0;
  background: none;
  border: 0;
  border-radius: 0;
  text-decoration: none;
}
#workspace .shop-identity h2 a:hover {
  color: #2e7e32;
}
#workspace .shop-identity small {
  font-size: 12px;
  color: #72816e;
}
#workspace .shop-identity p {
  font-size: 14px;
  max-width: 480px;
  color: #687568;
}
#workspace .shop-metrics {
  align-self: center;
  gap: 0;
  border: 0;
  padding: 0;
  width: auto;
}
#workspace .shop-metrics > div {
  min-width: 130px;
  padding: 6px 24px;
  text-align: center;
  gap: 5px;
}
#workspace .shop-metrics > div + div {
  border-left: 1px solid #e4ebe1;
}
#workspace .shop-metrics strong {
  font-size: 25px;
  line-height: 1.3;
  font-weight: 700;
}
#workspace .shop-metrics span {
  font-size: 12px;
  line-height: 1.6;
}
#workspace .shop-profile.compact {
  grid-template-columns: minmax(0, 1fr) auto auto;
  gap: 20px;
  padding: 24px;
  margin: 24px 0 32px;
}
#workspace .shop-profile.compact .shop-avatar {
  width: 52px;
  height: 52px;
  border-radius: 14px;
}
#workspace .shop-profile.compact h2 {
  font-size: 19px;
}
#workspace .shop-profile.compact .shop-identity p {
  display: none;
}
#workspace .shop-profile.compact .shop-metrics > div {
  min-width: 100px;
  padding-inline: 16px;
}
#workspace .shop-profile.compact > .soft {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 42px;
  padding: 10px 16px;
  border: 1px solid #cfe0c9;
  border-radius: 10px;
  background: #f3f8ef;
  font-size: 14px;
  white-space: nowrap;
}
@media (max-width: 900px) {
  #workspace .shop-profile.compact {
    grid-template-columns: minmax(0, 1fr) auto;
  }
  #workspace .shop-profile.compact .shop-metrics {
    grid-column: 1;
    grid-row: 2;
    justify-content: flex-start;
  }
  #workspace .shop-profile.compact > .soft {
    grid-column: 2;
    grid-row: 2;
  }
  #workspace .shop-profile {
    grid-template-columns: 1fr;
  }
  #workspace .shop-metrics {
    justify-content: flex-start;
    border-top: 1px solid #e4ebe1;
    padding-top: 16px;
  }
  #workspace .shop-metrics > div:first-child {
    padding-left: 0;
  }
}

@media (max-width: 540px) {
  #workspace .shop-profile,
  #workspace .shop-profile.compact {
    padding: 20px;
    gap: 16px;
    border-radius: 14px;
  }
  #workspace .shop-profile.compact {
    grid-template-columns: 1fr;
  }
  #workspace .shop-profile.compact > .soft {
    grid-column: 1;
    grid-row: 3;
    width: 100%;
  }
  #workspace .shop-identity {
    gap: 12px;
  }
  #workspace .shop-identity h2 {
    font-size: 18px;
  }
  #workspace .shop-avatar {
    width: 48px;
    height: 48px;
    border-radius: 12px;
  }
  #workspace .shop-identity p {
    font-size: 13px;
  }
  #workspace .shop-metrics {
    width: 100%;
  }
  #workspace .shop-metrics > div {
    flex: 1;
    min-width: 0;
    padding: 0 12px;
  }
  #workspace .shop-metrics strong {
    font-size: 23px;
  }
}

#workspace .shop-profile.compact {
  grid-template-columns: minmax(0, 1fr) auto;
}
#workspace .shop-view {
  display: inline-flex;
  margin-top: 10px;
  padding: 7px 14px;
  font-size: 13px;
  border: 1px solid #d5e4d0;
  border-radius: 8px;
}
#workspace .shop-stars a {
  color: inherit;
  background: none;
  padding: 0;
}
.shop-review-section {
  margin: 24px 0;
}
#workspace .shop-review-section h2 {
  font-size: 20px;
  margin: 0;
}
.shop-review-section > .between {
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}
.shop-review-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
#workspace .shop-review {
  display: block;
  margin: 0;
  padding: 20px;
  border: 1px solid #e1e9df;
  border-radius: 12px;
  background: #fff;
  animation: none;
}
.shop-review span {
  color: #ae791b;
  white-space: nowrap;
}
.shop-review p {
  font-size: 14px;
  color: #657466;
  line-height: 1.8;
  margin: 12px 0 0;
}
@media (max-width: 640px) {
  .shop-review-grid {
    grid-template-columns: 1fr;
  }
  #workspace .shop-profile.compact {
    grid-template-columns: 1fr;
  }
}

#workspace .reviews-summary h3,
#workspace .reviews-feed h3 {
  font-size: 16px;
  margin: 0;
}
.review-author {
  display: flex;
  gap: 12px;
  align-items: center;
}
.review-avatar {
  display: grid;
  place-items: center;
  flex: none;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: #edf4e8;
  color: #30783b;
  font-size: 16px;
}
.review-author b {
  font-size: 14px;
}
.review-stars {
  font-size: 14px;
  color: #b47c24;
  letter-spacing: 2px;
  margin-top: 3px;
}
#workspace .shop-review p {
  margin: 14px 0 0;
  font-size: 14px;
  line-height: 1.9;
}
.review-photos {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 16px;
}
.review-photos button {
  padding: 0;
  width: 88px;
  height: 88px;
  background: #f5f8f2;
  border: 1px solid #e0e8db;
  border-radius: 10px;
  overflow: hidden;
  cursor: zoom-in;
}
.review-photos img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.review-lightbox {
  padding: 42px 16px 16px;
  border: 0;
  border-radius: 16px;
  max-width: 90vw;
  background: white;
}
.review-lightbox::backdrop {
  background: #142219bb;
}
.review-lightbox > img {
  display: block;
  max-width: 80vw;
  max-height: 75vh;
  object-fit: contain;
}
.review-lightbox > button {
  position: absolute;
  right: 10px;
  top: 4px;
  border: 0;
  background: none;
  font-size: 28px;
  cursor: pointer;
  color: #32583a;
}
@media (max-width: 700px) {
  #workspace .reviews-feed .shop-review,
  .reviews-feed-heading {
    padding: 18px;
  }
}
````

## /shared/css/layout.css

````css
.preserve-lines {
  white-space: pre-line;
}
html {
  scrollbar-gutter: stable;
}
#page-load-error {
  margin: 32px auto;
  max-width: 760px;
  padding: 24px;
}
````

## /shared/css/reset.css

````css
*,
*::before,
*::after {
  box-sizing: border-box;
}
[hidden] {
  display: none !important;
}
img {
  max-width: 100%;
}
button,
input,
select,
textarea {
  font: inherit;
}
````

## /shared/css/tokens.css

````css
:root {
  --primary: #2e7d32;
  --dark: #1b5e20;
  --g: #2e7e32;
  --line: #e1ebe0;
  --ink: #193a29;
  --bg: #fff;
}
````

## /shared/js/application.js

````javascript
import { app } from "./context.js";

export function register() {
  app.render = function render() {
    clearInterval(app.orderTimer);
    [app.route, app.id, app.sub] = app.navigation.hash.slice(1).split("/");
    app.route = app.route || "home";
    if (!["checkout", "addresses", "coupons"].includes(app.route)) app.directPurchase = null;
    if (
      app.route !== "checkout" &&
      app.route !== "coupons" &&
      !(app.route === "addresses" && app.id === "checkout")
    )
      app.selectedShipping = null;
    if (app.route === "prefs") return app.navigation.replace("notes");
    if (app.route === "policy" && app.main.querySelector("[data-form=register]"))
      app.savedRegistration = app.main.querySelector(".access");
    if (app.route !== "register" && app.route !== "policy") app.savedRegistration = null;
    if (app.s.user && ["login", "register", "thai-policy"].includes(app.route))
      return app.replacePage("profile");
    app.main.dataset.page = app.route;
    if (
      !app.s.user &&
      [
        "coupons",
        "farm",
        "cart",
        "checkout",
        "addresses",
        "orders",
        "profile",
        "order",
        "pay",
        "notes",
        "seller",
        "seller-register",
      ].includes(app.route)
    ) {
      app.back = app.navigation.hash.slice(1);
      return app.replacePage("login");
    }
    const front = document.getElementById("front");
    const onFront = /^(top|home|shop|categories|cat[1-4]|best|ai)$/.test(app.route);
    front.hidden = !onFront;
    app.main.hidden = onFront;
    for (const [key, count] of Object.entries({
      cart: Object.values(app.s.cart).reduce((a, b) => a + b, 0),
      notes: app.s.notes.filter((n) => !n.read).length,
    })) {
      document.querySelector('.actions a[data-route="' + key + '"]').dataset.count = count || "";
    }
    if (onFront) {
      app.main.classList.remove("checkout-address");
      app.showPreview(/^cat[1-4]$/.test(app.route) ? app.route.slice(3) : null);
      app.main.innerHTML = "";
      if (app.route === "ai") app.toggleChat(true);
      if (app.route === "home" || app.route === "top") scrollTo({ top: 0, behavior: "instant" });
      else document.getElementById(app.route)?.scrollIntoView({ behavior: "instant" });
      return;
    }
    const content = (
      {
        sellers: app.sellers,
        store: app.storefront,
        "store-reviews": app.storeReviewsPage,
        seller: app.sellerCenter,
        "seller-register": app.sellerRegister,
        search: app.searchPage,
        products: app.listing,
        bestsellers: app.bestsellersPage,
        product: () => app.detail(app.product(app.id)),
        cart: app.cart,
        checkout: app.checkout,
        orders: app.orders,
        order: app.order,
        pay: app.payPage,
        "thai-policy": app.thai_policyPage,
        login: app.loginPage,

        register: app.registerPage,
        policy: app.policyPage,
        forgot: app.forgotPage,
        profile: app.profile,
        addresses: app.addresses,
        coupons: app.coupons,
        farm: app.farm,
        notes: app.notices,

        news: app.newsPage,
        benefits: app.benefitsPage,
      }[app.route] || app.listing
    )();
    const checkoutAddress = app.route === "addresses" && app.id === "checkout";
    app.main.classList.toggle("checkout-address", checkoutAddress);
    app.main.innerHTML =
      app.s.user && !checkoutAddress && app.memberMenus().some(([path]) => path === app.route)
        ? app.accountLayout(content)
        : content;
    if (app.route === "register" && app.savedRegistration) {
      app.main.replaceChildren(app.savedRegistration);
      app.savedRegistration = null;
    }
    if (app.route === "product" && history.state?.quantity) {
      const quantity = app.main.querySelector("[name=q]");
      if (quantity) quantity.value = history.state.quantity;
    }
    if (app.route === "orders" && history.state?.filters) {
      const query = app.main.querySelector("#orderQuery");
      query.value = history.state.filters.query;
      app.main.querySelector("#orderFilter").value = history.state.filters.stage;
      app.filterOrders({ target: query });
    }

    const selectCart = app.main.querySelector("#select-cart");
    if (selectCart) selectCart.indeterminate = app.lines().length > 0 && !selectCart.checked;
    app.watchOrder();
    if (document.querySelector("#feed")) app.loadFeed("feed");
    if (document.querySelector("#benefit")) app.loadFeed("benefit");
  };
}

export function initializeSavedRegistration() {
  app.savedRegistration = undefined;
}
````

## /shared/js/bootstrap.js

````javascript
import * as components_order_detail from "./components/order-detail.js";
import { app } from "./context.js";
import { installNavigation } from "./navigation.js";
import { headerMarkup } from "./components/header.js";
import { footerMarkup } from "./components/footer.js";
import { assistantMarkup } from "./components/assistant.js";
import { homeMarkup } from "../../pages/home/script.js";
import { loadPageStyles, activatePageStyles } from "./styles.js";
import * as data_catalog from "../../shared/js/data/catalog.js";
import * as data_coupons from "../../shared/js/data/coupons.js";
import * as data_contentCache from "../../shared/js/data/contentCache.js";
import * as services_state from "../../shared/js/services/state.js";
import * as utils_images from "../../shared/js/utils/images.js";
import * as utils_pagination from "../../shared/js/utils/pagination.js";
import * as events from "../../shared/js/events.js";
import * as components_product_grid from "../../shared/js/components/product-grid.js";
import * as components_categories from "../../shared/js/components/categories.js";
import * as pages_products_script from "../../pages/products/script.js";
import * as pages_product_script from "../../pages/product/script.js";
import * as components_order_summary from "../../shared/js/components/order-summary.js";
import * as components_delivery_options from "../../shared/js/components/delivery-options.js";
import * as pages_cart_script from "../../pages/cart/script.js";
import * as services_checkout from "../../shared/js/services/checkout.js";
import * as components_icons from "../../shared/js/components/icons.js";
import * as pages_checkout_script from "../../pages/checkout/script.js";
import * as services_orders from "../../shared/js/services/orders.js";
import * as pages_orders_script from "../../pages/orders/script.js";
import * as pages_order_script from "../../pages/order/script.js";
import * as services_addresses from "../../shared/js/services/addresses.js";
import * as components_forms from "../../shared/js/components/forms.js";
import * as components_auth from "../../shared/js/components/auth.js";
import * as components_account_layout from "../../shared/js/components/account-layout.js";
import * as pages_profile_script from "../../pages/profile/script.js";
import * as services_chat from "../../shared/js/services/chat.js";
import * as pages_addresses_script from "../../pages/addresses/script.js";
import * as pages_coupons_script from "../../pages/coupons/script.js";
import * as pages_farm_script from "../../pages/farm/script.js";
import * as pages_notes_script from "../../pages/notes/script.js";
import * as components_policy from "../../shared/js/components/policy.js";
import * as components_account_menu from "../../shared/js/components/account-menu.js";
import * as services_member from "../../shared/js/services/member.js";
import * as services_marketplace from "../../shared/js/services/marketplace.js";
import * as services_marketplace_events from "../../shared/js/services/marketplace-events.js";
import * as pages_sellers_script from "../../pages/sellers/script.js";
import * as components_shop_profile from "../../shared/js/components/shop-profile.js";
import * as pages_store_script from "../../pages/store/script.js";
import * as pages_seller_register_script from "../../pages/seller-register/script.js";
import * as pages_seller_script from "../../pages/seller/script.js";
import * as data_reviews from "../../shared/js/data/reviews.js";
import * as services_reviews from "../../shared/js/services/reviews.js";
import * as components_review from "../../shared/js/components/review.js";
import * as pages_store_reviews_script from "../../pages/store-reviews/script.js";
import * as components_dialog from "../../shared/js/components/dialog.js";
import * as router from "../../shared/js/router.js";
import * as application from "../../shared/js/application.js";
import * as pages_home_script from "../../pages/home/script.js";
import * as services_feed from "../../shared/js/services/feed.js";
import * as pages_pay_script from "../../pages/pay/script.js";
import * as pages_login_script from "../../pages/login/script.js";
import * as pages_register_script from "../../pages/register/script.js";
import * as pages_forgot_script from "../../pages/forgot/script.js";
import * as pages_thai_policy_script from "../../pages/thai-policy/script.js";
import * as pages_policy_script from "../../pages/policy/script.js";
import * as pages_search_script from "../../pages/search/script.js";
import * as pages_bestsellers_script from "../../pages/bestsellers/script.js";
import * as pages_news_script from "../../pages/news/script.js";
import * as pages_benefits_script from "../../pages/benefits/script.js";
async function start() {
  document.querySelector("#app").innerHTML =
    headerMarkup() +
    homeMarkup() +
    '<main id="workspace" class="wrap" hidden></main>' +
    footerMarkup() +
    assistantMarkup();
  installNavigation(app);
  data_catalog.register();
  data_coupons.register();
  data_contentCache.register();
  services_state.register();
  utils_images.register();
  utils_pagination.register();
  events.register();
  components_product_grid.register();
  components_categories.register();
  pages_products_script.register();
  pages_product_script.register();
  components_order_summary.register();
  components_delivery_options.register();
  pages_cart_script.register();
  services_checkout.register();
  components_icons.register();
  pages_checkout_script.register();
  services_orders.register();
  pages_orders_script.register();
  components_order_detail.register();
  pages_order_script.register();
  services_addresses.register();
  components_forms.register();
  components_auth.register();
  components_account_layout.register();
  pages_profile_script.register();
  services_chat.register();
  pages_addresses_script.register();
  pages_coupons_script.register();
  pages_farm_script.register();
  pages_notes_script.register();
  components_policy.register();
  components_account_menu.register();
  services_member.register();
  services_marketplace.register();
  services_marketplace_events.register();
  pages_sellers_script.register();
  components_shop_profile.register();
  pages_store_script.register();
  pages_seller_register_script.register();
  pages_seller_script.register();
  data_reviews.register();
  services_reviews.register();
  components_review.register();
  pages_store_reviews_script.register();
  components_dialog.register();
  router.register();
  application.register();
  pages_home_script.register();
  services_feed.register();
  pages_pay_script.register();
  pages_login_script.register();
  pages_register_script.register();
  pages_forgot_script.register();
  pages_thai_policy_script.register();
  pages_policy_script.register();
  pages_search_script.register();
  pages_bestsellers_script.register();
  pages_news_script.register();
  pages_benefits_script.register();
  data_catalog.initializeCatalog();
  data_coupons.initializeOffers();
  data_coupons.initializeDailyRewards();
  data_contentCache.initializeContentCache();
  services_state.initializeSymbols();
  services_state.initializeProducts();
  services_state.initializeMain();
  services_state.initializePrefix();
  services_state.initializeS();
  services_state.initializeRoute();
  services_state.initializeId();
  services_state.initializeSub();
  services_state.initializeBack();
  services_state.initializeTimer();
  services_state.initializeProduct();
  services_state.initializeCat();
  services_state.initializeMoney();
  services_state.initializeEsc();
  services_state.initializeIcon();
  services_state.initializePic();
  services_state.initializeLogo();
  services_state.initializeFallback();
  services_state.initializeDate();
  services_state.initializeLines();
  services_state.initializeTotal();
  services_state.initializeStatuses();
  utils_images.installInteractions1();
  utils_pagination.initializeCatalogPageSize();
  utils_pagination.initializeCatalogPage();
  utils_pagination.initializeCatalogPageKey();
  events.installInteractions1();
  services_checkout.initializeFee();
  services_checkout.initializeChosen();
  services_checkout.initializeDirectPurchase();
  components_icons.initializeCheckoutIcons();
  services_orders.initializeSteps();
  events.installInteractions2();
  events.installInteractions3();
  services_orders.initializeOrderTimer();
  services_addresses.initializeAddressKeys();
  components_icons.initializeAccountIcons();
  services_chat.installInteractions1();
  services_chat.installInteractions2();
  services_addresses.initializeSelectedShipping();
  services_chat.initializeHistoryAI();
  services_chat.initializeDock();
  services_chat.initializeLauncher();
  services_chat.initializeBusyAI();
  services_chat.installInteractions7();
  services_chat.installInteractions8();
  components_account_menu.initializeMemberTrigger();
  components_account_menu.initializeMemberPanel();
  components_account_menu.installInteractions3();
  components_account_menu.installInteractions4();
  components_account_menu.installInteractions5();
  components_account_menu.installInteractions6();
  components_account_menu.installInteractions7();
  components_account_menu.installInteractions8();
  components_account_menu.installInteractions9();
  components_account_menu.installInteractions10();
  services_member.initializePendingCart();
  services_member.initializeMember();
  services_member.initializeWriting();
  services_member.initializeEncode();
  services_member.initializeUnpack();
  services_marketplace.initializeMockShops();
  services_marketplace_events.installInteractions1();
  pages_store_script.initializeStoreFilter();
  pages_store_script.installStoreSearch();

  pages_seller_script.installShopSelection();
  services_marketplace_events.installInteractions5();
  pages_seller_script.installSellerActions();
  data_reviews.initializeExampleShopReviews();
  components_review.installReviewPhotos();
  router.initializeCurrentPath();
  router.initializeAuthRoutes();
  events.installInteractions4();
  application.initializeSavedRegistration();
  pages_home_script.initializePreviewList();
  pages_home_script.initializePreviewCards();
  pages_home_script.initializeFeaturedLinks();
  pages_home_script.installInteractions4();
  router.initializeActivePageTransition();
  events.initializeOnRouteChange();
  events.installInteractions6();
  events.installInteractions7();
  events.installInteractions8();
  events.installInteractions9();
  events.installInteractions10();
  services_feed.initializeLatestNews();
  const render = app.render;
  app.render = () => {
    activatePageStyles(app.navigation.page());
    render();
    app.navigation.refreshLinks();
  };
  const transition = app.transitionPage;
  let request = 0;
  app.transitionPage = async () => {
    const ticket = ++request;
    const route = app.currentPath().split("/")[0];
    await loadPageStyles(
      ["top", "shop", "categories", "best", "ai"].includes(route) || /^cat[1-4]$/.test(route)
        ? "home"
        : route,
      false,
    );
    if (ticket === request) transition();
  };
  await loadPageStyles(app.navigation.page());
  app.render();
  if (!app.main.hidden) app.positionPage();
}
start().catch((error) => {
  console.error(error);
  document.querySelector("#app").textContent = "ไม่สามารถเปิดหน้านี้ได้ กรุณารีเฟรชหน้าเว็บ";
});
````

## /shared/js/components/account-layout.js

````javascript
import { app } from "../context.js";

export function register() {
  app.accountLayout = function accountLayout(content) {
    const menus = app.memberMenus();
    return `<div class="account-layout">
 <aside class="account-menu">
 <h2>บัญชีของฉัน</h2>
 ${menus.map(([path, iconName, label, count]) => `<a href="#${path}" ${path === app.route ? 'aria-current="page"' : ""}>${app.accountIcons[iconName]}${label}${count === undefined ? "" : `<b>${count}</b>`}</a>`).join("")}
 <button data-do="logout">${app.accountIcons["box-arrow-right"]}ออกจากระบบ</button>
 </aside>
 <div class="member-content">${content}</div></div>`;
  };

  app.memberMenus = function memberMenus() {
    const menus = [
      ["profile", "person", "ข้อมูลส่วนตัว"],
      ["orders", "box-seam", "คำสั่งซื้อ", app.s.orders.length],
      ["addresses", "geo-alt", "ที่อยู่จัดส่ง", app.s.addresses.length],
      ["coupons", "ticket-perforated", "คูปองของฉัน", app.s.coupons.length],
      ["policy", "shield-check", "นโยบายการใช้งาน"],
    ];
    return menus;
  };
}
````

## /shared/js/components/account-menu.js

````javascript
import { app } from "../context.js";

export function register() {
  app.memberLinks = function memberLinks(side) {
    const menus = app.memberMenus();
    return (
      '<div class="km-links">' +
      menus
        .map(([path, key, label, count]) =>
          app.link(
            path,
            app.accountIcons[key] +
              label +
              (side && count !== undefined ? "<b>" + count + "</b>" : ""),
            side && path === "orders" ? "km-active" : "",
          ),
        )
        .join("") +
      '</div><div class="km-access">' +
      (app.s.user
        ? app.btn("logout", app.accountIcons["box-arrow-right"] + "ออกจากระบบ", "km-out")
        : app.link("login", "เข้าสู่ระบบ", "km-login") +
          app.link("register", "สมัครสมาชิก", "km-register")) +
      "</div>"
    );
  };

  app.toggleMember = function toggleMember(open) {
    app.memberPanel.hidden = !open;
    app.memberTrigger.setAttribute("aria-expanded", String(open));
    app.memberPanel.innerHTML = open
      ? '<div class="km-greet"><b>' +
        app.esc(app.s.user ? app.s.name || "บัญชีของฉัน" : "ยินดีต้อนรับสู่เกษตร Mall") +
        "</b><div>จัดการบัญชีและคำสั่งซื้อของคุณ</div></div>" +
        app.memberLinks(false)
      : "";
  };
}

export function initializeMemberTrigger() {
  app.memberTrigger = document.querySelector('.actions a[data-route="profile"]');
}

export function initializeMemberPanel() {
  app.memberPanel = document.createElement("div");
}

export function installInteractions3() {
  app.memberPanel.className = "km-pop";
}

export function installInteractions4() {
  app.memberPanel.id = "memberPanel";
}

export function installInteractions5() {
  app.memberTrigger.after(app.memberPanel);
}

export function installInteractions6() {
  app.memberTrigger.setAttribute("aria-controls", app.memberPanel.id);
}

export function installInteractions7() {
  app.toggleMember(false);
}

export function installInteractions8() {
  app.memberTrigger.addEventListener("click", (e) => {
    e.preventDefault();
    app.toggleMember(app.memberPanel.hidden);
  });
}

export function installInteractions9() {
  document.addEventListener("click", (e) => {
    if (
      !app.memberPanel.hidden &&
      !app.memberTrigger.contains(e.target) &&
      (!app.memberPanel.contains(e.target) || e.target.closest("a,button"))
    )
      app.toggleMember(false);
  });
}

export function installInteractions10() {
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !app.memberPanel.hidden) {
      app.toggleMember(false);
      app.memberTrigger.focus();
    }
  });
}
````

## /shared/js/components/assistant.js

````javascript
export function assistantMarkup() {
  return '<div id="chatRoot">\n      <button\n        id="assistant"\n        aria-label="เปิดผู้ช่วยเกษตร AI"\n        aria-controls="dock"\n        aria-expanded="false"\n      >\n        <img src="assets/images/ai-assistant.png" alt="" /><b>AI</b>\n      </button>\n      <aside\n        id="dock"\n        hidden\n        role="dialog"\n        aria-label="ผู้ช่วยเกษตร AI"\n      ></aside>\n      <output aria-live="polite"></output>\n    </div>\n    ';
}
````

## /shared/js/components/auth.js

````javascript
import { app } from "../context.js";

export function register() {
  app.auth = function auth() {
    if (app.route === "forgot")
      return app.box(
        "ลืมรหัสผ่าน",
        "<p>ระบบยังไม่รองรับการส่งอีเมลกู้คืน โปรดตรวจสอบรหัสผ่านที่บันทึกไว้ในตัวจัดการรหัสผ่านของคุณ</p>" +
          app.link("login", "กลับไปเข้าสู่ระบบ"),
      );
    const reg = app.route === "register";
    return `<section class="access">${reg ? '<div class="access-art"><img src="assets/images/sprout-farmer.png" alt="น้องต้นกล้า มาสคอตเกษตร Mall"></div>' : ""}<div class="access-body">
 <img class="seal" src="${app.logo}" alt="เกษตร Mall">
 <h2>${reg ? "สมัครสมาชิก" : "ยินดีต้อนรับกลับ"}</h2><p>${reg ? "สร้างบัญชีเกษตร Mall" : "เข้าสู่ระบบเพื่อจัดการบัญชีและตะกร้าของคุณ"}</p>
 <form data-form="${app.route}">
 ${reg ? app.field("name", "ชื่อและนามสกุล", "", "text", 'required autocomplete="name" maxlength="80"') + app.field("phone", "เบอร์โทรศัพท์", "", "tel", 'required autocomplete="tel" pattern="[0-9]{10}"') : ""}
 ${app.field("email", "อีเมล", "", "email", 'required autocomplete="username" placeholder="name@example.com"')}
 <label>รหัสผ่าน<div class="passline"><input required name="secret" type="password" minlength="8" autocomplete="${reg ? "new" : "current"}-password" placeholder="อย่างน้อย 8 ตัวอักษร"><button type="button" data-do="reveal">แสดง</button></div></label>
 ${reg ? app.field("repeat", "ยืนยันรหัสผ่าน", "", "password", 'required autocomplete="new-password"') + '<label><input type="checkbox" required> ยอมรับ ' + app.link("policy", "นโยบายการใช้งาน", "") + "</label>" : app.link("forgot", "ลืมรหัสผ่าน?", "forgot-link")}
 <div role="alert"></div><button class="cta" type="submit">${reg ? "สมัครสมาชิก" : "เข้าสู่ระบบ"}</button></form>
 ${reg ? "" : '<div class="or">หรือ</div><button type="button" class="thaid" data-do="thaid" aria-describedby="thai-info"><img src="assets/images/icon_thaid.png" alt="">เข้าสู่ระบบด้วย ThaiD</button><div id="thai-info">เริ่มด้วยโปรไฟล์ชั่วคราว ไม่มีการยืนยันตัวตนกับ ThaID</div>'}
 <div class="switch-member">${reg ? "มีบัญชีอยู่แล้ว? " : "ยังไม่มีบัญชี? "}${app.link(reg ? "login" : "register", reg ? "เข้าสู่ระบบ" : "สมัครสมาชิก", "")}</div>
 </div></section>`;
  };
}
````

## /shared/js/components/categories.js

````javascript
import { app } from "../context.js";

export function register() {
  app.tile = function tile(r, img, t, d = "") {
    return app.link(
      r,
      img +
        "<div><b>" +
        t +
        "</b>" +
        (d ? "<small>" + d + "</small>" : "") +
        "</div>" +
        app.icon("chevron-right"),
      app.route === "products" && r === "products/" + app.id ? "tile selected" : "tile",
    );
  };

  app.cats = function cats() {
    return (
      '<div class="cats">' +
      app.categories
        .map((c) => app.tile("products/" + c.id, '<img src="' + c.img + '" alt="">', c.name))
        .join("") +
      "</div>"
    );
  };
}
````

## /shared/js/components/delivery-options.js

````javascript
import { app } from "../context.js";

export function register() {
  app.deliveryOptions = function deliveryOptions() {
    const option = (price, key, label, days) =>
      `<label class="delivery-choice"><input type="radio" name="delivery" value="${price}" ${app.fee === price ? "checked" : ""}>${app.checkoutIcons[key]}<span><b>${label}</b><em>${days} วัน</em></span><strong>${app.money(price)}</strong></label>`;
    return `<div class="delivery-options">${option(30, "truck", "มาตรฐาน", "3–5")}${option(60, "lightning-charge", "ด่วน", "1–2")}</div>`;
  };
}
````

## /shared/js/components/dialog.js

````javascript
import { app } from "../context.js";

export function register() {
  app.mainPopup = function mainPopup(message, options = {}) {
    return new Promise((resolve) => {
      const previous = document.activeElement;
      const dialog = document.createElement("dialog");
      dialog.className = "main-popup";
      dialog.setAttribute("aria-labelledby", "main-popup-title");
      dialog.innerHTML =
        '<form method="dialog"><button class="popup-close" value="cancel" aria-label="ปิด">×</button><span class="popup-symbol">?</span><h2 id="main-popup-title">ยืนยันการดำเนินการ</h2><p></p><div class="popup-actions"><button value="cancel" autofocus>ยกเลิก</button><button value="confirm">ยืนยัน</button></div></form>';
      dialog.querySelector("form").addEventListener("submit", (event) => {
        event.preventDefault();
        event.stopPropagation();
        dialog.close(event.submitter?.value || "cancel");
      });
      dialog.querySelector("p").textContent = message;
      if (options.title) dialog.querySelector("h2").textContent = options.title;
      if (options.symbol) dialog.querySelector(".popup-symbol").textContent = options.symbol;
      if (options.cancelLabel)
        dialog.querySelector('.popup-actions [value="cancel"]').textContent = options.cancelLabel;
      if (options.confirmLabel)
        dialog.querySelector('.popup-actions [value="confirm"]').textContent = options.confirmLabel;
      document.body.append(dialog);
      dialog.addEventListener(
        "close",
        () => {
          const accepted = dialog.returnValue === "confirm";
          dialog.remove();
          previous?.focus({ preventScroll: true });
          resolve(accepted);
        },
        { once: true },
      );
      dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
          const r = dialog.getBoundingClientRect();
          if (
            event.clientX < r.left ||
            event.clientX > r.right ||
            event.clientY < r.top ||
            event.clientY > r.bottom
          )
            dialog.close("cancel");
        }
      });
      dialog.showModal();
    });
  };
}
````

## /shared/js/components/footer.js

````javascript
export function footerMarkup() {
  return '<footer class="wrap four">\n      <div>\n        <a href="#top" class="brand"\n          ><img src="assets/images/logonew.png" alt="" />เกษตร <em>Mall</em></a\n        >\n        <p>กรมส่งเสริมการเกษตร</p>\n      </div>\n      <div>\n        <h3>เลือกซื้อสินค้า</h3>\n        <a class="" href="#cat2">ปุ๋ยและเคมีภัณฑ์</a\n        ><a class="" href="#cat4">วัตถุดิบและอาหารสัตว์</a\n        ><a class="" href="#cat3">เครื่องมือการเกษตร</a\n        ><a class="" href="#cat1">เทคโนโลยีการเกษตร</a>\n      </div>\n      <div>\n        <h3>บริการสมาชิก</h3>\n        <a class="" href="#profile">บัญชีของฉัน</a\n        ><a class="" href="#cart">ตะกร้า</a\n        ><a class="" href="#orders">คำสั่งซื้อ</a\n        ><a class="" href="#policy">นโยบายการใช้งาน</a>\n      </div>\n      <div>\n        <h3>สำหรับเกษตรกร</h3>\n        <a class="" href="#ai">ผู้ช่วยเกษตร AI</a\n        >\n      </div>\n    </footer>\n    <div class="copyright">© KasetMall</div>\n\n    ';
}
````

## /shared/js/components/forms.js

````javascript
import { app } from "../context.js";

export function register() {
  app.box = function box(t, b) {
    return '<div class="narrow panel"><h2>' + t + "</h2>" + b + "</div>";
  };
}
````

## /shared/js/components/header.js

````javascript
export function headerMarkup() {
  return '<header>\n      <div class="wrap row">\n        <a href="#top" class="brand"\n          ><img src="assets/images/logonew.png" alt="" />เกษตร <em>Mall</em></a\n        >\n        <form class="search" data-form="search">\n          <input\n            type="search"\n            name="term"\n            placeholder="ค้นหาสินค้า"\n            aria-label="ค้นหาสินค้า"\n          /><button aria-label="ค้นหา">ค้นหา</button>\n        </form>\n        <div class="actions">\n          <a class="" href="#profile"\n            ><svg\n              aria-hidden="true"\n              xmlns="http://www.w3.org/2000/svg"\n              width="16"\n              height="16"\n              fill="currentColor"\n              class="bi bi-person"\n              viewBox="0 0 16 16"\n            >\n              <path\n                d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"\n              /></svg\n            ><span>บัญชี</span></a\n          ><a class="" href="#notes"\n            ><svg\n              aria-hidden="true"\n              xmlns="http://www.w3.org/2000/svg"\n              width="16"\n              height="16"\n              fill="currentColor"\n              class="bi bi-bell"\n              viewBox="0 0 16 16"\n            >\n              <path\n                d="M8 16a2 2 0 0 0 2-2H6a2 2 0 0 0 2 2M8 1.918l-.797.161A4 4 0 0 0 4 6c0 .628-.134 2.197-.459 3.742-.16.767-.376 1.566-.663 2.258h10.244c-.287-.692-.502-1.49-.663-2.258C12.134 8.197 12 6.628 12 6a4 4 0 0 0-3.203-3.92zM14.22 12c.223.447.481.801.78 1H1c.299-.199.557-.553.78-1C2.68 10.2 3 6.88 3 6c0-2.42 1.72-4.44 4.005-4.901a1 1 0 1 1 1.99 0A5 5 0 0 1 13 6c0 .88.32 4.2 1.22 6"\n              /></svg\n            ><span>แจ้งเตือน</span></a\n          ><a class="" href="#cart"\n            ><svg\n              aria-hidden="true"\n              xmlns="http://www.w3.org/2000/svg"\n              width="16"\n              height="16"\n              fill="currentColor"\n              class="bi bi-cart3"\n              viewBox="0 0 16 16"\n            >\n              <path\n                d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .49.598l-1 5a.5.5 0 0 1-.465.401l-9.397.472L4.415 11H13a.5.5 0 0 1 0 1H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M3.102 4l.84 4.479 9.144-.459L13.89 4zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2m7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2"\n              /></svg\n            ><span>ตะกร้า</span></a\n          >\n        </div>\n      </div>\n    </header>\n    <nav>\n      <div class="wrap">\n        <a class="" href="#top">หน้าแรก</a\n        ><a class="" href="#categories">หมวดหมู่</a\n        ><a class="" href="#best">สินค้าขายดี</a\n        ><a class="" href="#products">สินค้าทั้งหมด</a\n        ><a class="" href="#cart">ตะกร้า</a\n        ><a class="" href="#orders">คำสั่งซื้อ</a>\n        <div class="drop">\n          <button>\n            บริการเกษตรกร\n            <svg\n              aria-hidden="true"\n              xmlns="http://www.w3.org/2000/svg"\n              width="16"\n              height="16"\n              fill="currentColor"\n              class="bi bi-chevron-down"\n              viewBox="0 0 16 16"\n            >\n              <path\n                fill-rule="evenodd"\n                d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"\n              />\n            </svg>\n          </button>\n          <div>\n            <a class="" href="#coupons">คูปองวันนี้</a\n            ><a class="" href="#farm">รับปุ๋ยฟรี</a\n            >\n          </div>\n        </div>\n        <a href="#sellers">ร้านค้า</a><a class="" href="#profile">บัญชีของฉัน</a>\n      </div>\n    </nav>\n    ';
}
````

## /shared/js/components/icons.js

````javascript
import { app } from "../context.js";

export function register() {}

export function initializeCheckoutIcons() {
  app.checkoutIcons = {
    truck:
      '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-truck" viewBox="0 0 16 16">\n  <path d="M0 3.5A1.5 1.5 0 0 1 1.5 2h9A1.5 1.5 0 0 1 12 3.5V5h1.02a1.5 1.5 0 0 1 1.17.563l1.481 1.85a1.5 1.5 0 0 1 .329.938V10.5a1.5 1.5 0 0 1-1.5 1.5H14a2 2 0 1 1-4 0H5a2 2 0 1 1-3.998-.085A1.5 1.5 0 0 1 0 10.5zm1.294 7.456A2 2 0 0 1 4.732 11h5.536a2 2 0 0 1 .732-.732V3.5a.5.5 0 0 0-.5-.5h-9a.5.5 0 0 0-.5.5v7a.5.5 0 0 0 .294.456M12 10a2 2 0 0 1 1.732 1h.768a.5.5 0 0 0 .5-.5V8.35a.5.5 0 0 0-.11-.312l-1.48-1.85A.5.5 0 0 0 13.02 6H12zm-9 1a1 1 0 1 0 0 2 1 1 0 0 0 0-2m9 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2"/>\n</svg>',
    "lightning-charge":
      '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-lightning-charge" viewBox="0 0 16 16">\n  <path d="M11.251.068a.5.5 0 0 1 .227.58L9.677 6.5H13a.5.5 0 0 1 .364.843l-8 8.5a.5.5 0 0 1-.842-.49L6.323 9.5H3a.5.5 0 0 1-.364-.843l8-8.5a.5.5 0 0 1 .615-.09zM4.157 8.5H7a.5.5 0 0 1 .478.647L6.11 13.59l5.732-6.09H9a.5.5 0 0 1-.478-.647L9.89 2.41z"/>\n</svg>',
    "qr-code":
      '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-qr-code" viewBox="0 0 16 16">\n  <path d="M2 2h2v2H2z"/>\n  <path d="M6 0v6H0V0zM5 1H1v4h4zM4 12H2v2h2z"/>\n  <path d="M6 10v6H0v-6zm-5 1v4h4v-4zm11-9h2v2h-2z"/>\n  <path d="M10 0v6h6V0zm5 1v4h-4V1zM8 1V0h1v2H8v2H7V1zm0 5V4h1v2zM6 8V7h1V6h1v2h1V7h5v1h-4v1H7V8zm0 0v1H2V8H1v1H0V7h3v1zm10 1h-1V7h1zm-1 0h-1v2h2v-1h-1zm-4 0h2v1h-1v1h-1zm2 3v-1h-1v1h-1v1H9v1h3v-2zm0 0h3v1h-2v1h-1zm-4-1v1h1v-2H7v1z"/>\n  <path d="M7 12h1v3h4v1H7zm9 2v2h-3v-1h2v-1z"/>\n</svg>',
    "bag-check":
      '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-bag-check" viewBox="0 0 16 16">\n  <path fill-rule="evenodd" d="M10.854 8.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 0 1 .708-.708L7.5 10.793l2.646-2.647a.5.5 0 0 1 .708 0"/>\n  <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1m3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z"/>\n</svg>',
    receipt:
      '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-receipt" viewBox="0 0 16 16">\n  <path d="M1.92.506a.5.5 0 0 1 .434.14L3 1.293l.646-.647a.5.5 0 0 1 .708 0L5 1.293l.646-.647a.5.5 0 0 1 .708 0L7 1.293l.646-.647a.5.5 0 0 1 .708 0L9 1.293l.646-.647a.5.5 0 0 1 .708 0l.646.647.646-.647a.5.5 0 0 1 .708 0l.646.647.646-.647a.5.5 0 0 1 .801.13l.5 1A.5.5 0 0 1 15 2v12a.5.5 0 0 1-.053.224l-.5 1a.5.5 0 0 1-.8.13L13 14.707l-.646.647a.5.5 0 0 1-.708 0L11 14.707l-.646.647a.5.5 0 0 1-.708 0L9 14.707l-.646.647a.5.5 0 0 1-.708 0L7 14.707l-.646.647a.5.5 0 0 1-.708 0L5 14.707l-.646.647a.5.5 0 0 1-.708 0L3 14.707l-.646.647a.5.5 0 0 1-.801-.13l-.5-1A.5.5 0 0 1 1 14V2a.5.5 0 0 1 .053-.224l.5-1a.5.5 0 0 1 .367-.27m.217 1.338L2 2.118v11.764l.137.274.51-.51a.5.5 0 0 1 .707 0l.646.647.646-.646a.5.5 0 0 1 .708 0l.646.646.646-.646a.5.5 0 0 1 .708 0l.646.646.646-.646a.5.5 0 0 1 .708 0l.646.646.646-.646a.5.5 0 0 1 .708 0l.646.646.646-.646a.5.5 0 0 1 .708 0l.509.509.137-.274V2.118l-.137-.274-.51.51a.5.5 0 0 1-.707 0L12 1.707l-.646.647a.5.5 0 0 1-.708 0L10 1.707l-.646.647a.5.5 0 0 1-.708 0L8 1.707l-.646.647a.5.5 0 0 1-.708 0L6 1.707l-.646.647a.5.5 0 0 1-.708 0L4 1.707l-.646.647a.5.5 0 0 1-.708 0z"/>\n  <path d="M3 4.5a.5.5 0 0 1 .5-.5h6a.5.5 0 1 1 0 1h-6a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h6a.5.5 0 1 1 0 1h-6a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h6a.5.5 0 1 1 0 1h-6a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5m8-6a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 0 1h-1a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 0 1h-1a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 0 1h-1a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 0 1h-1a.5.5 0 0 1-.5-.5"/>\n</svg>',
    "check-circle-fill":
      '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-check-circle-fill" viewBox="0 0 16 16">\n  <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"/>\n</svg>',
    "geo-alt":
      '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-geo-alt" viewBox="0 0 16 16">\n  <path d="M12.166 8.94c-.524 1.062-1.234 2.12-1.96 3.07A32 32 0 0 1 8 14.58a32 32 0 0 1-2.206-2.57c-.726-.95-1.436-2.008-1.96-3.07C3.304 7.867 3 6.862 3 6a5 5 0 0 1 10 0c0 .862-.305 1.867-.834 2.94M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10"/>\n  <path d="M8 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4m0 1a3 3 0 1 0 0-6 3 3 0 0 0 0 6"/>\n</svg>',
    "ticket-perforated":
      '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-ticket-perforated" viewBox="0 0 16 16">\n  <path d="M4 4.85v.9h1v-.9zm7 0v.9h1v-.9zm-7 1.8v.9h1v-.9zm7 0v.9h1v-.9zm-7 1.8v.9h1v-.9zm7 0v.9h1v-.9zm-7 1.8v.9h1v-.9zm7 0v.9h1v-.9z"/>\n  <path d="M1.5 3A1.5 1.5 0 0 0 0 4.5V6a.5.5 0 0 0 .5.5 1.5 1.5 0 1 1 0 3 .5.5 0 0 0-.5.5v1.5A1.5 1.5 0 0 0 1.5 13h13a1.5 1.5 0 0 0 1.5-1.5V10a.5.5 0 0 0-.5-.5 1.5 1.5 0 0 1 0-3A.5.5 0 0 0 16 6V4.5A1.5 1.5 0 0 0 14.5 3zM1 4.5a.5.5 0 0 1 .5-.5h13a.5.5 0 0 1 .5.5v1.05a2.5 2.5 0 0 0 0 4.9v1.05a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5v-1.05a2.5 2.5 0 0 0 0-4.9z"/>\n</svg>',
  };
}

export function initializeAccountIcons() {
  app.accountIcons = {
    "geo-alt":
      '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-geo-alt" viewBox="0 0 16 16">\n  <path d="M12.166 8.94c-.524 1.062-1.234 2.12-1.96 3.07A32 32 0 0 1 8 14.58a32 32 0 0 1-2.206-2.57c-.726-.95-1.436-2.008-1.96-3.07C3.304 7.867 3 6.862 3 6a5 5 0 0 1 10 0c0 .862-.305 1.867-.834 2.94M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10"/>\n  <path d="M8 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4m0 1a3 3 0 1 0 0-6 3 3 0 0 0 0 6"/>\n</svg>',
    person:
      '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-person" viewBox="0 0 16 16">\n  <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"/>\n</svg>',
    "box-seam":
      '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-box-seam" viewBox="0 0 16 16">\n  <path d="M8.186 1.113a.5.5 0 0 0-.372 0L1.846 3.5l2.404.961L10.404 2zm3.564 1.426L5.596 5 8 5.961 14.154 3.5zm3.25 1.7-6.5 2.6v7.922l6.5-2.6V4.24zM7.5 14.762V6.838L1 4.239v7.923zM7.443.184a1.5 1.5 0 0 1 1.114 0l7.129 2.852A.5.5 0 0 1 16 3.5v8.662a1 1 0 0 1-.629.928l-7.185 2.874a.5.5 0 0 1-.372 0L.63 13.09a1 1 0 0 1-.63-.928V3.5a.5.5 0 0 1 .314-.464z"/>\n</svg>',
    "ticket-perforated":
      '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-ticket-perforated" viewBox="0 0 16 16">\n  <path d="M4 4.85v.9h1v-.9zm7 0v.9h1v-.9zm-7 1.8v.9h1v-.9zm7 0v.9h1v-.9zm-7 1.8v.9h1v-.9zm7 0v.9h1v-.9zm-7 1.8v.9h1v-.9zm7 0v.9h1v-.9z"/>\n  <path d="M1.5 3A1.5 1.5 0 0 0 0 4.5V6a.5.5 0 0 0 .5.5 1.5 1.5 0 1 1 0 3 .5.5 0 0 0-.5.5v1.5A1.5 1.5 0 0 0 1.5 13h13a1.5 1.5 0 0 0 1.5-1.5V10a.5.5 0 0 0-.5-.5 1.5 1.5 0 0 1 0-3A.5.5 0 0 0 16 6V4.5A1.5 1.5 0 0 0 14.5 3zM1 4.5a.5.5 0 0 1 .5-.5h13a.5.5 0 0 1 .5.5v1.05a2.5 2.5 0 0 0 0 4.9v1.05a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5v-1.05a2.5 2.5 0 0 0 0-4.9z"/>\n</svg>',
    bell: '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-bell" viewBox="0 0 16 16">\n  <path d="M8 16a2 2 0 0 0 2-2H6a2 2 0 0 0 2 2M8 1.918l-.797.161A4 4 0 0 0 4 6c0 .628-.134 2.197-.459 3.742-.16.767-.376 1.566-.663 2.258h10.244c-.287-.692-.502-1.49-.663-2.258C12.134 8.197 12 6.628 12 6a4 4 0 0 0-3.203-3.92zM14.22 12c.223.447.481.801.78 1H1c.299-.199.557-.553.78-1C2.68 10.2 3 6.88 3 6c0-2.42 1.72-4.44 4.005-4.901a1 1 0 1 1 1.99 0A5 5 0 0 1 13 6c0 .88.32 4.2 1.22 6"/>\n</svg>',
    "shield-check":
      '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-shield-check" viewBox="0 0 16 16">\n  <path d="M5.338 1.59a61 61 0 0 0-2.837.856.48.48 0 0 0-.328.39c-.554 4.157.726 7.19 2.253 9.188a10.7 10.7 0 0 0 2.287 2.233c.346.244.652.42.893.533q.18.085.293.118a1 1 0 0 0 .101.025 1 1 0 0 0 .1-.025q.114-.034.294-.118c.24-.113.547-.29.893-.533a10.7 10.7 0 0 0 2.287-2.233c1.527-1.997 2.807-5.031 2.253-9.188a.48.48 0 0 0-.328-.39c-.651-.213-1.75-.56-2.837-.855C9.552 1.29 8.531 1.067 8 1.067c-.53 0-1.552.223-2.662.524zM5.072.56C6.157.265 7.31 0 8 0s1.843.265 2.928.56c1.11.3 2.229.655 2.887.87a1.54 1.54 0 0 1 1.044 1.262c.596 4.477-.787 7.795-2.465 9.99a11.8 11.8 0 0 1-2.517 2.453 7 7 0 0 1-1.048.625c-.28.132-.581.24-.829.24s-.548-.108-.829-.24a7 7 0 0 1-1.048-.625 11.8 11.8 0 0 1-2.517-2.453C1.928 10.487.545 7.169 1.141 2.692A1.54 1.54 0 0 1 2.185 1.43 63 63 0 0 1 5.072.56"/>\n  <path d="M10.854 5.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7.5 7.793l2.646-2.647a.5.5 0 0 1 .708 0"/>\n</svg>',
    "box-arrow-right":
      '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-box-arrow-right" viewBox="0 0 16 16">\n  <path fill-rule="evenodd" d="M10 12.5a.5.5 0 0 1-.5.5h-8a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 .5.5v2a.5.5 0 0 0 1 0v-2A1.5 1.5 0 0 0 9.5 2h-8A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h8a1.5 1.5 0 0 0 1.5-1.5v-2a.5.5 0 0 0-1 0z"/>\n  <path fill-rule="evenodd" d="M15.854 8.354a.5.5 0 0 0 0-.708l-3-3a.5.5 0 0 0-.708.708L14.293 7.5H5.5a.5.5 0 0 0 0 1h8.793l-2.147 2.146a.5.5 0 0 0 .708.708z"/>\n</svg>',
    "chevron-right":
      '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-right" viewBox="0 0 16 16">\n  <path fill-rule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708"/>\n</svg>',
    camera:
      '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-camera" viewBox="0 0 16 16">\n  <path d="M15 12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h1.172a3 3 0 0 0 2.12-.879l.83-.828A1 1 0 0 1 6.827 3h2.344a1 1 0 0 1 .707.293l.828.828A3 3 0 0 0 12.828 5H14a1 1 0 0 1 1 1zM2 4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-1.172a2 2 0 0 1-1.414-.586l-.828-.828A2 2 0 0 0 9.172 2H6.828a2 2 0 0 0-1.414.586l-.828.828A2 2 0 0 1 3.172 4z"/>\n  <path d="M8 11a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5m0 1a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M3 6.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0"/>\n</svg>',
  };
}
````

## /shared/js/components/order-detail.js

````javascript
import { app } from "../context.js";

export function register() {
  app.orderDetail = function orderDetail() {
    let o = app.s.orders.find((x) => x.id == app.id);
    if (!o) return app.orders();
    if (app.route === "pay" && o.stage === 0 && o.paymentId) {
      const group = app.paymentOrders(o);
      o = {
        ...o,
        items: group.flatMap((x) => x.items),
        ...Object.fromEntries(
          ["base", "fee", "discount", "sum"].map((k) => [k, group.reduce((n, x) => n + x[k], 0)]),
        ),
      };
    }
    const paying = app.route === "pay" && o.deadline && !o.returned && o.stage === 0;
    const address = `<section class="order-box"><h3>ที่อยู่จัดส่ง</h3>${app.esc(o.address)}</section>`;
    const qr = `<section class="order-box local-qr"><h3>ชำระเงินด้วย QR Code</h3>
 <div class="qr-symbol"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-qr-code" viewBox="0 0 16 16">
  <path d="M2 2h2v2H2z"/>
  <path d="M6 0v6H0V0zM5 1H1v4h4zM4 12H2v2h2z"/>
  <path d="M6 10v6H0v-6zm-5 1v4h4v-4zm11-9h2v2h-2z"/>
  <path d="M10 0v6h6V0zm5 1v4h-4V1zM8 1V0h1v2H8v2H7V1zm0 5V4h1v2zM6 8V7h1V6h1v2h1V7h5v1h-4v1H7V8zm0 0v1H2V8H1v1H0V7h3v1zm10 1h-1V7h1zm-1 0h-1v2h2v-1h-1zm-4 0h2v1h-1v1h-1zm2 3v-1h-1v1h-1v1H9v1h3v-2zm0 0h3v1h-2v1h-1zm-4-1v1h1v-2H7v1z"/>
  <path d="M7 12h1v3h4v1H7zm9 2v2h-3v-1h2v-1z"/>
</svg></div>
 <b>${app.purchaseRef(o)} · ${app.money(o.sum)}</b>
 <p>ภาพตัวอย่างสำหรับคำสั่งซื้อในเครื่อง ใช้โอนเงินไม่ได้</p>
 <div>ยืนยันการชำระเงินด้านขวาเพื่อส่งคำสั่งซื้อให้แต่ละร้าน</div></section>`;
    const timeline = `<section class="order-box"><h3>ติดตามคำสั่งซื้อ</h3><ol class="order-track">${app.steps.map((x, i) => `<li class="${i <= o.stage ? "passed" : ""}">${x}${o.timestamps?.[i] ? " · " + new Date(o.timestamps[i]).toLocaleString("th-TH") : ""}</li>`).join("")}</ol></section>`;
    return (
      app.title(paying ? "ชำระเงิน " + app.purchaseRef(o) : "คำสั่งซื้อ " + app.orderRef(o)) +
      "<p><b>" +
      app.esc(
        paying
          ? "ชำระรวม · " + app.shopGroups(o.items).length + " ร้านค้า"
          : o.shopName || "เกษตร Mall",
      ) +
      "</b>" +
      (o.trackingNumber
        ? " · " + app.esc(o.carrier) + " · เลขพัสดุ " + app.esc(o.trackingNumber)
        : "") +
      "</p>" +
      `<div class="purchase"><div class="purchase-left">${paying ? qr : !o.returned && o.deadline ? timeline : ""}${address}
 <section class="order-box"><h3>รายการสินค้า</h3>${o.items.map((p) => app.orderRow(p, false)).join("")}</section></div>
 <aside class="order-box purchase-summary local-state"><h3>${app.orderStatus(o)}</h3>
 QR Code · ${o.fee === 60 ? "จัดส่งด่วน" : "จัดส่งมาตรฐาน"}
 ${o.couponName ? "<div>" + app.esc(o.couponName) + "</div>" : ""}${app.summary(o)}
 <span>สถานะในเครื่องเท่านั้น ไม่มีการรับเงินจริงหรือจัดส่งสินค้า</span>
 ${paying ? app.btn("moveOrder", "ฉันชำระแล้ว · " + app.money(o.sum), "cta", 0) : app.actionFor(o)}
 </aside></div>`
    );
  };
}
````

## /shared/js/components/order-summary.js

````javascript
import { app } from "../context.js";

export function register() {
  app.summary = function summary(q) {
    return ["ราคาสินค้า", "ค่าจัดส่ง", "ส่วนลด", "ยอดรวม"]
      .map(
        (x, i) =>
          '<p class="between">' +
          x +
          "<b>" +
          app.money([q.base, q.fee, -q.discount || 0, q.sum][i]) +
          "</b></p>",
      )
      .join("");
  };

  app.orderRow = function orderRow(p, editable) {
    const k = String(p.id);
    return `<div class="purchase-row ${editable ? "editable" : ""}">
 ${editable ? `<input type="checkbox" aria-label="เลือก ${app.esc(p.name)}" data-select="${k}" ${app.s.skip.includes(k) ? "" : "checked"}>` : ""}
 ${app.image(p, "thumb")}
 <div class="purchase-name">${app.link("product/" + k, app.esc(p.name), "")}<span>${app.money(p.price)} / ชิ้น</span></div>
 ${editable ? `<div class="stepper"><button data-do="minus" data-v="${k}" aria-label="ลดจำนวน" ${p.q <= 1 ? "disabled" : ""}>−</button><input type="number" min="1" max="${p.stock}" data-qty="${k}" value="${p.q}" aria-label="จำนวน"><button data-do="plus" data-v="${k}" aria-label="เพิ่มจำนวน" ${p.q >= p.stock ? "disabled" : ""}>+</button></div>` : `<span class="units">× ${p.q}</span>`}
 <strong>${app.money(p.price * p.q)}</strong>
 ${editable ? `<button data-do="remove" data-v="${k}" aria-label="ลบ ${app.esc(p.name)}">ลบ</button>` : ""}
 </div>`;
  };

  app.purchaseSummary = function purchaseSummary(items, q) {
    const count = items.reduce((n, x) => n + x.q, 0);
    return `<aside class="order-box purchase-summary"><h3>สรุปรายการ</h3>
 <div><span>รายการที่เลือก</span><b>${items.length} รายการ · ${count} ชิ้น</b></div>
 ${q ? app.summary(q) : `<p class="between">ยอดสินค้า<b>${app.money(app.total(items))}</b></p>`}
 ${q ? (app.s.addresses.length ? app.btn("order", "ยืนยันและแสดง QR Code") : app.link("addresses/checkout", "เพิ่มที่อยู่จัดส่ง", "cta")) : count ? app.link("checkout", "ตรวจสอบรายการ", "cta") : "กรุณาเลือกสินค้า"}
 <span>${q ? "คำสั่งซื้อเก็บในเครื่อง ยังไม่ส่งไปยังร้านค้าหรือรับชำระเงินจริง" : "ค่าจัดส่งและส่วนลดจะคำนวณในขั้นตอนถัดไป"}</span></aside>`;
  };
}
````

## /shared/js/components/policy.js

````javascript
import { app } from "../context.js";

export function register() {
  app.usagePolicy = function usagePolicy() {
    const thai = app.route === "thai-policy";
    return `<section class="narrow panel thai-policy policy-page">
 <h2>นโยบายการใช้งานเกษตร Mall</h2>
 <div class="terms" tabindex="0" aria-label="รายละเอียดนโยบาย">
 <p>โปรดอ่านเงื่อนไขการใช้เว็บไซต์และวิธีจัดการข้อมูลของคุณก่อนใช้บริการ</p>
 ${thai ? "<small>ThaiD</small>" : ""} <small>ข้อมูลส่วนบุคคล</small> <small>ความปลอดภัย</small>
 <h3>1. ขอบเขตบริการ</h3><p>เว็บไซต์ใช้สำหรับค้นหาสินค้าเกษตร ดูราคา อ่านข่าว ตรวจสอบสิทธิประโยชน์ และจัดเตรียมรายการสินค้า เมื่อสมัครสมาชิกหรือกดยอมรับ คุณยอมรับเงื่อนไขการใช้งานที่แสดงในหน้านี้</p>
 <h3>2. บัญชีผู้ใช้</h3><p>บัญชีอีเมลเก็บข้อมูลแบบเข้ารหัสในฐานข้อมูลของเซิร์ฟเวอร์บนเครื่องนี้ บัญชีเดิมที่เก็บในเบราว์เซอร์ยังใช้ได้ในเบราว์เซอร์เดิม โปรไฟล์ที่เปิดจากปุ่ม ThaiD เป็นโปรไฟล์ชั่วคราว ไม่มีการยืนยันตัวตนกับ ThaID และหากต้องการเก็บข้อมูล ให้กรอกอีเมลและตั้งรหัสผ่านด้านล่างก่อนออกจากระบบ</p>
 <h3>3. ข้อมูลที่ใช้</h3><p>เว็บไซต์ใช้ชื่อ อีเมล เบอร์โทรศัพท์ วันเกิด และรูปที่คุณระบุเพื่อแสดงโปรไฟล์ ใช้ที่อยู่ ตะกร้า คูปอง และรายการที่บันทึกเพื่อคำนวณและแสดงรายละเอียดการสั่งซื้อ</p>
 <h3>4. การจัดเก็บและความปลอดภัย</h3><p>บัญชีใหม่ใช้ที่อยู่อีเมลระบุบัญชีในฐานข้อมูล SQLiteและเข้ารหัสเนื้อหาโปรไฟล์ด้วยกุญแจที่สร้างจากรหัสผ่าน โปรดใช้รหัสผ่านเฉพาะและออกจากระบบเมื่อใช้เครื่องร่วมกับผู้อื่น ปัจจุบันไม่มีบริการรีเซ็ตรหัสผ่านทางอีเมล</p>
 <h3>5. ราคาและรายการสินค้า</h3><p>ราคา จำนวนสินค้า ค่าจัดส่ง และยอดรวมใช้ประกอบการวางแผน การยืนยันคำสั่งซื้อเก็บข้อมูลในเครื่องเท่านั้น ไม่ส่งไปยังร้านค้า ไม่ตัดเงิน และไม่เริ่มการจัดส่ง</p>
 <h3>6. คูปองและสิทธิประโยชน์</h3><p>การเช็กอินและเก็บคูปองบันทึกในบัญชีที่ใช้อยู่ การคำนวณจำนวนปุ๋ยเป็นเพียงการประมาณการ ไม่ถือเป็นการยื่นคำขอหรือการอนุมัติสิทธิ์ โปรดตรวจสอบเงื่อนไขกับผู้จัดโครงการ</p>
 <h3>7. ข่าวสารและการแจ้งเตือน</h3><p>เว็บไซต์ดึงข่าวและสิทธิประโยชน์จากบริการภายนอก และอาจแสดงสำเนาที่บันทึกไว้หากเชื่อมต่อไม่ได้ ข้อความในเมนูกระดิ่งเป็นการแจ้งเตือนภายในเว็บไซต์ คุณสามารถอ่านหรือลบข้อความได้</p>
 <h3>8. ผู้ช่วย AI และบริการภายนอก</h3><p>เมื่อส่งคำถาม เว็บไซต์ส่งข้อความและประวัติสนทนาล่าสุดไม่เกิน 6 ข้อความไปยังบริการ AI และเก็บคำถามล่าสุดไว้ในบัญชีที่ใช้งาน อย่าส่งรหัสผ่าน เลขประจำตัว หรือข้อมูลส่วนตัว โปรดตรวจสอบคำตอบกับแหล่งอ้างอิงก่อนนำไปใช้</p>
 <h3>9. การแก้ไขและลบข้อมูล</h3><p>คุณแก้ไขข้อมูลส่วนตัวและที่อยู่ได้ในบัญชีของฉัน หากต้องการลบบัญชีอีเมล ให้เลือกจัดการบัญชี แล้วเลือกลบบัญชีนี้ การล้างข้อมูลเบราว์เซอร์จะลบบัญชีเดิมที่เก็บไว้เฉพาะในเบราว์เซอร์ แต่ไม่ลบบัญชีที่สมัครบนเซิร์ฟเวอร์</p>
 <h3>10. การเปลี่ยนแปลงและสอบถามข้อมูล</h3><p>โปรดตรวจสอบนโยบายหน้านี้เมื่อบริการมีการเปลี่ยนแปลง สำหรับข้อสงสัยเกี่ยวกับข่าวหรือโครงการของกรมส่งเสริมการเกษตร ดูช่องทางติดต่อได้ที่ <a href="https://www.doae.go.th/" target="_blank" rel="noopener">เว็บไซต์กรมส่งเสริมการเกษตร ↗</a></p></div>
 ${thai ? '<button class="cta" data-do="thaiAccept">ยอมรับและเข้าสู่ระบบ</button><a class="soft" href="#login">ยังไม่ยอมรับ</a>' : ""}</section>`;
  };
}
````

## /shared/js/components/product-card.js

````javascript
import { catalog } from "../data/catalog.js";
export function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
}
export function productCard(product, bestseller = false) {
  const category = catalog.categories.find((c) => c.id === product.type);
  return (
    '<a class="product t' +
    escapeHTML(product.type) +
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
    (bestseller ? "<small>ขายดี</small>" : "") +
    '<span>ดูรายละเอียด</span></div><div class="meta">' +
    escapeHTML(product.subcategory) +
    "<h3>" +
    escapeHTML(product.name) +
    "</h3><strong>฿" +
    Number(product.price).toLocaleString("th-TH") +
    "</strong></div></a>"
  );
}
````

## /shared/js/components/product-grid.js

````javascript
import { app } from "../context.js";
import { productCard } from "./product-card.js";
export function register() {
  app.grid = (list) =>
    '<div class="four product-results">' +
    list.map((p) => productCard(p, app.route === "bestsellers")).join("") +
    "</div>";
}
````

## /shared/js/components/review.js

````javascript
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
````

## /shared/js/components/shop-profile.js

````javascript
import { app } from "../context.js";

export function register() {
  app.shopProfileCard = function shopProfileCard(shopId, compact = false) {
    const shop = app.allShops().find((x) => x.id === shopId);
    if (!shop) return "";
    const items = app.products.filter((p) => p.shopId === shopId);
    const index = app.mockShops.findIndex((x) => x.id === shopId);
    const rating = index >= 0 ? 4.8 : null;
    const count = index >= 0 ? 4 : 0;
    return `<section class="shop-profile ${compact ? "compact" : ""}">
    <div class="shop-identity"><span class="shop-avatar">${app.icon("flower1")}</span><div><h2>${app.link("store/" + shopId, app.esc(shop.name), "")}</h2><p>${app.esc(shop.description)}</p>${compact ? app.link("store/" + shopId, "ดูร้าน", "soft shop-view") : ""}</div></div>
    <div class="shop-metrics"><div><strong class="shop-stars">${app.link("store-reviews/" + shopId, "★ " + (rating || "—") + " / 5", "")}</strong><span>${count} คะแนน</span></div></div>
    
  </section>`;
  };
}
````

## /shared/js/context.js

````javascript
// Explicit application state shared by page modules and services.
// This object is module-scoped and is never attached to window.
export const app = {};
````

## /shared/js/data/catalog.js

````javascript
export const catalog = {
  products: [
    {
      id: 4,
      name: "ปุ๋ยเคมีสูตร 15-15-15",
      type: "2",
      subcategory: "ปุ๋ยเคมี",
      price: 320,
      description:
        "ปุ๋ยสูตรสมดุลสำหรับพืชไร่และพืชสวน ใช้บำรุงต้น เร่งการแตกใบ และเพิ่มความสมบูรณ์ของแปลงปลูก",
      image: "assets/images/category_fertilizer.png",
      stock: 40,
      shopName: "ศูนย์ปุ๋ยและเคมีภัณฑ์",
    },
    {
      id: 20,
      name: "ปุ๋ยยูเรียเม็ด 46-0-0",
      type: "2",
      subcategory: "ปุ๋ยเคมี",
      price: 280,
      description: "ปุ๋ยไนโตรเจนสูง เหมาะสำหรับเร่งใบ เร่งต้น และการเตรียมแปลงปลูกช่วงเจริญเติบโต",
      image: "assets/images/category_fertilizer.png",
      stock: 55,
      shopName: "ศูนย์ปุ๋ยและเคมีภัณฑ์",
    },
    {
      id: 22,
      name: "ปุ๋ยอินทรีย์ชีวภาพอัดเม็ด",
      type: "2",
      subcategory: "ปุ๋ยอินทรีย์",
      price: 240,
      description:
        "ปุ๋ยอินทรีย์ช่วยเพิ่มอินทรียวัตถุ ฟื้นฟูโครงสร้างดิน และเหมาะกับแนวทางเกษตรปลอดภัย",
      image: "assets/images/b100cd353de9.png",
      stock: 28,
      shopName: "ศูนย์ปุ๋ยและเคมีภัณฑ์",
    },
    {
      id: 23,
      name: "สารปรับสภาพดินโดโลไมท์",
      type: "2",
      subcategory: "สารปรับปรุงดิน",
      price: 190,
      description:
        "ช่วยปรับค่าความเป็นกรดด่างของดิน เพิ่มประสิทธิภาพการดูดซึมธาตุอาหารก่อนเพาะปลูก",
      image: "assets/images/2ed66a8a3d3a.png",
      stock: 20,
      shopName: "ศูนย์ปุ๋ยและเคมีภัณฑ์",
    },
    {
      id: 21,
      name: "สารกำจัดเพลี้ยดูดกินชนิดน้ำ",
      type: "2",
      subcategory: "สารป้องกันพืช",
      price: 180,
      description: "สารป้องกันกำจัดแมลงศัตรูพืชสำหรับเพลี้ยและแมลงดูดกิน ใช้งานสะดวกในแปลงพืชผัก",
      image: "assets/images/3094bf9f9e2f.jpg",
      stock: 38,
      shopName: "ศูนย์ปุ๋ยและเคมีภัณฑ์",
    },
    {
      id: 24,
      name: "แคลเซียม-โบรอนเสริมทางใบ",
      type: "2",
      subcategory: "ธาตุอาหารเสริม",
      price: 260,
      description: "ธาตุอาหารรองและเสริมสำหรับพืชสวน ช่วยลดอาการขาดธาตุและเพิ่มคุณภาพผลผลิต",
      image: "assets/images/00a5524bc3f1.png",
      stock: 26,
      shopName: "ศูนย์ปุ๋ยและเคมีภัณฑ์",
    },
    {
      id: 27,
      name: "สารจับใบสำหรับพ่นทางใบ",
      type: "2",
      subcategory: "สารป้องกันพืช",
      price: 145,
      description: "ช่วยเพิ่มประสิทธิภาพการเกาะติดของสารพ่นทางใบ ลดการไหลทิ้ง และกระจายตัวสม่ำเสมอ",
      image: "assets/images/6311d2acfd6c.jpg",
      stock: 31,
      shopName: "ศูนย์ปุ๋ยและเคมีภัณฑ์",
    },
    {
      id: 28,
      name: "ฮิวมิคบำรุงรากเข้มข้น",
      type: "2",
      subcategory: "ธาตุอาหารเสริม",
      price: 310,
      description:
        "สารเสริมอินทรียวัตถุสำหรับระบบราก ช่วยให้พืชตั้งตัวดีและดูดซึมธาตุอาหารได้ดีขึ้น",
      image: "assets/images/d1f40962cab5.jpg",
      stock: 18,
      shopName: "ศูนย์ปุ๋ยและเคมีภัณฑ์",
    },
    {
      id: 31,
      name: "ปลายข้าวสำหรับผสมอาหารสัตว์",
      type: "4",
      subcategory: "วัตถุดิบอาหารสัตว์",
      price: 210,
      description: "วัตถุดิบพลังงานสำหรับผสมสูตรอาหารสัตว์ เหมาะกับฟาร์มที่ผลิตอาหารใช้เอง",
      image: "assets/images/f039906820d4.jpg",
      stock: 42,
      shopName: "ศูนย์วัตถุดิบและอาหารสัตว์",
    },
    {
      id: 32,
      name: "กากถั่วเหลืองโปรตีนสูง",
      type: "4",
      subcategory: "วัตถุดิบอาหารสัตว์",
      price: 420,
      description: "วัตถุดิบโปรตีนสูงสำหรับผสมอาหารสัตว์ ช่วยเพิ่มคุณค่าทางโภชนาการในสูตรฟาร์ม",
      image: "assets/images/e70f06e9a526.jpg",
      stock: 24,
      shopName: "ศูนย์วัตถุดิบและอาหารสัตว์",
    },
    {
      id: 33,
      name: "อาหารไก่เนื้อระยะโต",
      type: "4",
      subcategory: "อาหารสัตว์ปีก",
      price: 250,
      description: "อาหารไก่เนื้อสูตรมาตรฐาน โปรตีนเหมาะสม ช่วยการเจริญเติบโตสม่ำเสมอ",
      image: "assets/images/ed93a3bf454a.jpg",
      stock: 30,
      shopName: "ศูนย์วัตถุดิบและอาหารสัตว์",
    },
    {
      id: 34,
      name: "อาหารสุกรรุ่นกลาง",
      type: "4",
      subcategory: "อาหารสุกร",
      price: 300,
      description: "อาหารสำหรับสุกรช่วงขุน ช่วยเสริมการเจริญเติบโตและการย่อยอาหารในระบบฟาร์ม",
      image: "assets/images/931571811d6c.jpg",
      stock: 24,
      shopName: "ศูนย์วัตถุดิบและอาหารสัตว์",
    },
    {
      id: 35,
      name: "อาหารปลานิลเม็ดลอย",
      type: "4",
      subcategory: "อาหารปลา",
      price: 220,
      description: "อาหารเม็ดสำหรับปลา เน้นการโตไว ควบคุมการให้อาหารง่าย และช่วยดูแลคุณภาพน้ำในบ่อ",
      image: "assets/images/2b6be5c50fc5.jpg",
      stock: 35,
      shopName: "ศูนย์วัตถุดิบและอาหารสัตว์",
    },
    {
      id: 36,
      name: "อาหารโคขุนเสริมพลังงาน",
      type: "4",
      subcategory: "อาหารโคและกระบือ",
      price: 400,
      description: "อาหารสัตว์สำหรับโคเนื้อและกระบือ ช่วยเสริมพลังงานและโปรตีนเพื่อการขุนคุณภาพ",
      image: "assets/images/7fc8a0c55551.webp",
      stock: 18,
      shopName: "ศูนย์วัตถุดิบและอาหารสัตว์",
    },
    {
      id: 38,
      name: "รำละเอียดคัดสะอาด",
      type: "4",
      subcategory: "วัตถุดิบอาหารสัตว์",
      price: 60,
      description:
        "วัตถุดิบพื้นฐานสำหรับผสมอาหารสัตว์ เหมาะกับฟาร์มขนาดเล็กและกลุ่มเกษตรกรผู้เลี้ยงสัตว์",
      image: "assets/images/626259f675f4.jpg",
      stock: 44,
      shopName: "ศูนย์วัตถุดิบและอาหารสัตว์",
    },
    {
      id: 2,
      name: "เครื่องพ่นยาแบตเตอรี่ 20 ลิตร",
      type: "3",
      subcategory: "เครื่องพ่นและฉีด",
      price: 890,
      description:
        "เครื่องพ่นสารแบบสะพายหลัง ใช้งานคล่องตัว เหมาะกับงานสวน แปลงผัก และการดูแลแปลงเพาะปลูก",
      image: "assets/images/b5b0e89a1302.jpg",
      stock: 14,
      shopName: "ศูนย์เครื่องมือการเกษตร",
    },
    {
      id: 18,
      name: "ถังพ่นแรงดันสะพายหลัง",
      type: "3",
      subcategory: "เครื่องพ่นและฉีด",
      price: 320,
      description: "อุปกรณ์พ่นน้ำและปุ๋ยแบบแรงดัน ใช้งานต่อเนื่องดี น้ำหนักเบา และพกพาสะดวก",
      image: "assets/images/cec97d424e09.png",
      stock: 22,
      shopName: "ศูนย์เครื่องมือการเกษตร",
    },
    {
      id: 10,
      name: "กรรไกรตัดแต่งกิ่งสแตนเลส",
      type: "3",
      subcategory: "เครื่องมือตัดแต่ง",
      price: 150,
      description: "กรรไกรตัดกิ่งคม ทนทาน เหมาะสำหรับงานสวน งานแต่งทรง และการตัดแต่งผลผลิต",
      image: "assets/images/aad7d491e7af.jpg",
      stock: 48,
      shopName: "ศูนย์เครื่องมือการเกษตร",
    },
    {
      id: 19,
      name: "สายยางรดน้ำ 20 เมตร",
      type: "3",
      subcategory: "อุปกรณ์ให้น้ำ",
      price: 350,
      description: "สายยางคุณภาพสูง เหมาะกับแปลงผัก โรงเรือน และงานให้น้ำพื้นที่ขนาดเล็กถึงกลาง",
      image: "assets/images/category_tools.png",
      stock: 30,
      shopName: "ศูนย์เครื่องมือการเกษตร",
    },
    {
      id: 25,
      name: "รถเข็นลำเลียงผลผลิตเหล็กชุบ",
      type: "3",
      subcategory: "อุปกรณ์เก็บเกี่ยว",
      price: 1690,
      description:
        "รถเข็นสำหรับลำเลียงผลผลิต ปุ๋ย หรืออุปกรณ์ภายในฟาร์ม โครงสร้างแข็งแรงใช้งานทนทาน",
      image: "assets/images/96aa54170917.jpg",
      stock: 12,
      shopName: "ศูนย์เครื่องมือการเกษตร",
    },
    {
      id: 26,
      name: "ชุดประแจซ่อมบำรุงเครื่องจักร",
      type: "3",
      subcategory: "เครื่องมือช่างเกษตร",
      price: 690,
      description: "ชุดเครื่องมือพื้นฐานสำหรับซ่อมบำรุงปั๊มน้ำ รถไถ และเครื่องจักรกลภายในฟาร์ม",
      image: "assets/images/54362d7878f6.jpg",
      stock: 16,
      shopName: "ศูนย์เครื่องมือการเกษตร",
    },
    {
      id: 39,
      name: "พลั่วขุดดินด้ามไฟเบอร์",
      type: "3",
      subcategory: "เครื่องมือช่างเกษตร",
      price: 420,
      description:
        "เครื่องมือพื้นฐานสำหรับงานฟาร์มและแปลงปลูก ด้ามจับแข็งแรง น้ำหนักสมดุล ใช้งานได้นาน",
      image: "assets/images/f9cb35290f82.jpg",
      stock: 37,
      shopName: "ศูนย์เครื่องมือการเกษตร",
    },
    {
      id: 40,
      name: "รถพรวนดินขนาดเล็กแบบเข็น",
      type: "3",
      subcategory: "อุปกรณ์เก็บเกี่ยว",
      price: 6850,
      description:
        "อุปกรณ์ช่วยพรวนและจัดหน้าดินสำหรับแปลงผักขนาดย่อม เหมาะกับงานเกษตรชุมชนและโรงเรือน",
      image: "assets/images/22e5f6242b5d.jpg",
      stock: 5,
      shopName: "ศูนย์เครื่องมือการเกษตร",
    },
    {
      id: 1,
      name: "โดรนพ่นสารเกษตร 10 ลิตร",
      type: "1",
      subcategory: "โดรนเกษตร",
      price: 89500,
      description:
        "โดรนสำหรับพ่นสารและปุ๋ยน้ำ ช่วยลดเวลาในการทำงานและเพิ่มความสม่ำเสมอในการกระจายสาร",
      image: "assets/images/a7871951ac63.jpg",
      stock: 4,
      shopName: "ศูนย์เทคโนโลยีการเกษตร",
    },
    {
      id: 6,
      name: "สวิทซ์อัตโนมัติควบคุมปั้มน้ำ",
      type: "1",
      subcategory: "ระบบน้ำอัจฉริยะ",
      price: 1250,
      description: "ระบบตั้งเวลาและควบคุมปั๊มน้ำอัตโนมัติสำหรับแปลงเกษตรและโรงเรือน",
      image: "assets/images/1d300f718461.jpg",
      stock: 9,
      shopName: "ศูนย์เทคโนโลยีการเกษตร",
    },
    {
      id: 12,
      name: "เซนเซอร์วัดความชื้นดิน",
      type: "1",
      subcategory: "เซนเซอร์และ IoT",
      price: 1850,
      description:
        "อุปกรณ์ตรวจวัดความชื้นดินแบบดิจิทัล เหมาะกับการติดตามข้อมูลและจัดการให้น้ำอย่างแม่นยำ",
      image: "assets/images/3ca58a51ad68.webp",
      stock: 25,
      shopName: "ศูนย์เทคโนโลยีการเกษตร",
    },
    {
      id: 13,
      name: "รถไถเดินตามพร้อมผานพรวน",
      type: "1",
      subcategory: "เครื่องจักรกลการเกษตร",
      price: 45900,
      description: "เครื่องจักรกลสำหรับเตรียมแปลงและพรวนดิน เหมาะกับพื้นที่เกษตรขนาดเล็กถึงกลาง",
      image: "assets/images/76e417fc847f.jpg",
      stock: 3,
      shopName: "ศูนย์เทคโนโลยีการเกษตร",
    },
    {
      id: 14,
      name: "แผงโซลาร์เซลล์สำหรับปั๊มน้ำเกษตร",
      type: "1",
      subcategory: "พลังงานและโรงเรือน",
      price: 2569,
      description: "ระบบพลังงานแสงอาทิตย์สำหรับงานสูบน้ำในฟาร์ม ช่วยลดต้นทุนค่าไฟฟ้าระยะยาว",
      image: "assets/images/e9e1a2f7dd49.png",
      stock: 7,
      shopName: "ศูนย์เทคโนโลยีการเกษตร",
    },
    {
      id: 41,
      name: "ชุดกล้องตรวจแปลงพร้อมแอป",
      type: "1",
      subcategory: "เซนเซอร์และ IoT",
      price: 6650,
      description:
        "ระบบกล้องตรวจแปลงสำหรับติดตามสภาพพื้นที่และดูภาพผ่านแอป เหมาะกับแปลงทดลองและฟาร์มสมัยใหม่",
      image: "assets/images/d56c5d74a69a.webp",
      stock: 11,
      shopName: "ศูนย์เทคโนโลยีการเกษตร",
    },
    {
      id: 42,
      name: "เครื่องชาร์จแบตเตอรี่โดรนภาคสนาม",
      type: "1",
      subcategory: "โดรนเกษตร",
      price: 29000,
      description:
        "อุปกรณ์เสริมสำหรับงานโดรนเกษตร ช่วยชาร์จแบตเตอรี่หน้างานและลดเวลาหยุดปฏิบัติงาน",
      image: "assets/images/b03d26ac6a6c.jpg",
      stock: 13,
      shopName: "ศูนย์เทคโนโลยีการเกษตร",
    },
  ],
  categories: [
    {
      id: "2",
      name: "ปุ๋ยและเคมีภัณฑ์",
      img: "assets/images/category_fertilizer.png",
      iconBgColor: 4294245107,
      borderColor: 4292930781,
    },
    {
      id: "4",
      name: "วัตถุดิบและอาหารสัตว์",
      img: "assets/images/category_feed.png",
      iconBgColor: 4294441199,
      borderColor: 4293389017,
    },
    {
      id: "3",
      name: "เครื่องมือการเกษตร",
      img: "assets/images/category_tools.png",
      iconBgColor: 4294113270,
      borderColor: 4292733928,
    },
    {
      id: "1",
      name: "เทคโนโลยีการเกษตร",
      img: "assets/images/dron.png",
      iconBgColor: 4294047729,
      borderColor: 4292733405,
    },
  ],
  best: [
    {
      id: 4,
      name: "ปุ๋ยเคมีสูตร 15-15-15",
      type: "2",
      subcategory: "ปุ๋ยเคมี",
      price: 320,
      description:
        "ปุ๋ยสูตรสมดุลสำหรับพืชไร่และพืชสวน ใช้บำรุงต้น เร่งการแตกใบ และเพิ่มความสมบูรณ์ของแปลงปลูก",
      image: "assets/images/category_fertilizer.png",
      stock: 40,
      shopName: "ศูนย์ปุ๋ยและเคมีภัณฑ์",
      interestScore: 88,
      soldCount: 44,
      bestSellerScore: 73,
    },
    {
      id: 32,
      name: "กากถั่วเหลืองโปรตีนสูง",
      type: "4",
      subcategory: "วัตถุดิบอาหารสัตว์",
      price: 420,
      description: "วัตถุดิบโปรตีนสูงสำหรับผสมอาหารสัตว์ ช่วยเพิ่มคุณค่าทางโภชนาการในสูตรฟาร์ม",
      image: "assets/images/e70f06e9a526.jpg",
      stock: 24,
      shopName: "ศูนย์วัตถุดิบและอาหารสัตว์",
      interestScore: 89,
      soldCount: 35,
      bestSellerScore: 70,
    },
    {
      id: 1,
      name: "โดรนพ่นสารเกษตร 10 ลิตร",
      type: "1",
      subcategory: "โดรนเกษตร",
      price: 89500,
      description:
        "โดรนสำหรับพ่นสารและปุ๋ยน้ำ ช่วยลดเวลาในการทำงานและเพิ่มความสม่ำเสมอในการกระจายสาร",
      image: "assets/images/a7871951ac63.jpg",
      stock: 4,
      shopName: "ศูนย์เทคโนโลยีการเกษตร",
      interestScore: 98,
      soldCount: 12,
      bestSellerScore: 68,
    },
    {
      id: 2,
      name: "เครื่องพ่นยาแบตเตอรี่ 20 ลิตร",
      type: "3",
      subcategory: "เครื่องพ่นและฉีด",
      price: 890,
      description:
        "เครื่องพ่นสารแบบสะพายหลัง ใช้งานคล่องตัว เหมาะกับงานสวน แปลงผัก และการดูแลแปลงเพาะปลูก",
      image: "assets/images/b5b0e89a1302.jpg",
      stock: 14,
      shopName: "ศูนย์เครื่องมือการเกษตร",
      interestScore: 85,
      soldCount: 27,
      bestSellerScore: 65,
    },
    {
      id: 22,
      name: "ปุ๋ยอินทรีย์ชีวภาพอัดเม็ด",
      type: "2",
      subcategory: "ปุ๋ยอินทรีย์",
      price: 240,
      description:
        "ปุ๋ยอินทรีย์ช่วยเพิ่มอินทรียวัตถุ ฟื้นฟูโครงสร้างดิน และเหมาะกับแนวทางเกษตรปลอดภัย",
      image: "assets/images/b100cd353de9.png",
      stock: 28,
      shopName: "ศูนย์ปุ๋ยและเคมีภัณฑ์",
      interestScore: 90,
      soldCount: 39,
      bestSellerScore: 72,
    },
    {
      id: 35,
      name: "อาหารปลานิลเม็ดลอย",
      type: "4",
      subcategory: "อาหารปลา",
      price: 220,
      description: "อาหารเม็ดสำหรับปลา เน้นการโตไว ควบคุมการให้อาหารง่าย และช่วยดูแลคุณภาพน้ำในบ่อ",
      image: "assets/images/2b6be5c50fc5.jpg",
      stock: 35,
      shopName: "ศูนย์วัตถุดิบและอาหารสัตว์",
      interestScore: 86,
      soldCount: 37,
      bestSellerScore: 69,
    },
  ],
};
import { app } from "../context.js";
export function register() {}
export function initializeCatalog() {
  app.catalog = catalog;
}
````

## /shared/js/data/contentCache.js

````javascript
import { app } from "../context.js";

export function register() {}

export function initializeContentCache() {
  app.contentCache = {
    feed: [
      {
        id: "05da53cffe099cb5",
        url: "https://www.doae.go.th/%e0%b8%87%e0%b8%b2%e0%b8%99%e0%b8%a7%e0%b8%b1%e0%b8%99%e0%b8%a2%e0%b8%b8%e0%b8%a7%e0%b9%80%e0%b8%81%e0%b8%a9%e0%b8%95%e0%b8%a3%e0%b8%81%e0%b8%a3%e0%b9%82%e0%b8%a5%e0%b8%81-%e0%b8%9b%e0%b8%b5-2569/",
        title:
          "งานวันยุวเกษตรกรโลก ปี 2569 สร้างแรงบันดาลใจเยาวชน สืบทอดอาชีพเกษตรกรรม พัฒนาทักษะคนรุ่นใหม่ ก้าวสู่เกษตรกรยุคใหม่",
        image: "assets/images/e48d8ae773f9.jpg",
      },
      {
        id: "7f95f1811f45a132",
        url: "https://www.doae.go.th/%e0%b9%80%e0%b8%94%e0%b8%b4%e0%b8%99%e0%b8%ab%e0%b8%99%e0%b9%89%e0%b8%b2%e0%b8%9e%e0%b8%b1%e0%b8%92%e0%b8%99%e0%b8%b2%e0%b8%87%e0%b8%b2%e0%b8%99%e0%b8%aa%e0%b9%88%e0%b8%87%e0%b9%80%e0%b8%aa%e0%b8%a3/",
        title:
          "เดินหน้าพัฒนางานส่งเสริมการเกษตร DOAE 4 Value Chains มุ่งสู่ Agri Complex เชื่อมโยงตลาด เทคโนโลยี และธุรกิจเกษตรครบวงจร ยกระดับรายได้เกษตรกรอย่างยั่งยืน",
        image: "assets/images/023aedddbbb5.jpg",
      },
      {
        id: "56b3dbb05cd88fc9",
        url: "https://www.doae.go.th/%e0%b8%81%e0%b8%a3%e0%b8%a1%e0%b8%aa%e0%b9%88%e0%b8%87%e0%b9%80%e0%b8%aa%e0%b8%a3%e0%b8%b4%e0%b8%a1%e0%b8%81%e0%b8%b2%e0%b8%a3%e0%b9%80%e0%b8%81%e0%b8%a9%e0%b8%95%e0%b8%a3%e0%b9%80%e0%b8%9b%e0%b8%b4-5/",
        title:
          "กรมส่งเสริมการเกษตรเปิดพื้นที่จัดกิจกรรม “ตลาดเกษตรกร อุบลฮอมฮัก” จำหน่ายสินค้าเกษตรปลอดภัยและผลิตภัณฑ์คุณภาพสู่ผู้บริโภค เชื่อมโยงตลาดสินค้าเกษตร",
        image: "assets/images/4e1103e4c9eb.jpg",
      },
      {
        id: "4f3d6928abe754f3",
        url: "https://www.doae.go.th/%e0%b8%a3%e0%b8%a1%e0%b8%8a-%e0%b9%80%e0%b8%81%e0%b8%a9%e0%b8%95%e0%b8%a3%e0%b8%af-%e0%b8%9b%e0%b8%b4%e0%b8%a2%e0%b8%b0%e0%b8%a3%e0%b8%b1%e0%b8%90%e0%b8%8a%e0%b8%a2%e0%b9%8c-%e0%b8%ab%e0%b8%99/",
        title:
          "รมช.เกษตรฯ ปิยะรัฐชย์ หนุนกรมส่งเสริมการเกษตร ยกระดับเกษตรกร 20 จังหวัด ใช้เทคโนโลยีเพิ่มผลิตภาพข้าวโพดเลี้ยงสัตว์ ลดต้นทุน ลดเผา เป็นมิตรกับสิ่งแวดล้อม",
        image: "assets/images/06f4d2c1be95.jpg",
      },
      {
        id: "4e61d4df1199830f",
        url: "https://www.doae.go.th/%e0%b9%80%e0%b8%81%e0%b8%a9%e0%b8%95%e0%b8%a3%e0%b8%af-%e0%b9%80%e0%b8%94%e0%b8%b4%e0%b8%99%e0%b8%ab%e0%b8%99%e0%b9%89%e0%b8%b2%e0%b9%81%e0%b8%81%e0%b9%89%e0%b9%82%e0%b8%a3%e0%b8%84%e0%b9%83%e0%b8%9a/",
        title:
          "เกษตรฯ เดินหน้าแก้โรคใบด่างมันสำปะหลัง แจกท่อนพันธุ์ต้านทานฟรี 1,500 ไร่ ปี 2570 นำร่อง 4 จังหวัด ใช้ระบบ “ธนาคารท่อนพันธุ์” ขยายผลสู่เกษตรกรอย่างต่อเนื่อง",
        image: "assets/images/dd11b16b6c8b.jpg",
      },
      {
        id: "fc312dd7b31482f4",
        url: "https://www.doae.go.th/%e0%b8%81%e0%b8%a3%e0%b8%a1%e0%b8%aa%e0%b9%88%e0%b8%87%e0%b9%80%e0%b8%aa%e0%b8%a3%e0%b8%b4%e0%b8%a1%e0%b8%81%e0%b8%b2%e0%b8%a3%e0%b9%80%e0%b8%81%e0%b8%a9%e0%b8%95%e0%b8%a3-%e0%b9%81%e0%b8%88%e0%b8%81/",
        title:
          "กรมส่งเสริมการเกษตร แจกฟรีท่อนพันธุ์มันสำปะหลังต้านทานโรคใบด่าง 4 จังหวัดนำร่อง ปี 70 ตั้งเป้าผลิต 1,500 ไร่",
        image: "assets/images/8a99ffe71057.jpg",
      },
      {
        id: "29c807e04dec2fd8",
        url: "https://www.doae.go.th/%e0%b8%81%e0%b8%a3%e0%b8%a1%e0%b8%aa%e0%b9%88%e0%b8%87%e0%b9%80%e0%b8%aa%e0%b8%a3%e0%b8%b4%e0%b8%a1%e0%b8%81%e0%b8%b2%e0%b8%a3%e0%b9%80%e0%b8%81%e0%b8%a9%e0%b8%95%e0%b8%a3-%e0%b8%a2%e0%b8%81-6/",
        title:
          "กรมส่งเสริมการเกษตร ยกระดับเกษตรที่สูงแม่เหียะ ปั้น “Chiang Mai Agri Complex & Coffee Hub” ชูแนวคิด รัฐสร้างระบบ เกษตรกรสร้างธุรกิจ",
        image: "assets/images/ba5938a717f3.jpg",
      },
      {
        id: "41b2917829f8c570",
        url: "https://www.doae.go.th/%e0%b8%81%e0%b8%a3%e0%b8%a1%e0%b8%aa%e0%b9%88%e0%b8%87%e0%b9%80%e0%b8%aa%e0%b8%a3%e0%b8%b4%e0%b8%a1%e0%b8%81%e0%b8%b2%e0%b8%a3%e0%b9%80%e0%b8%81%e0%b8%a9%e0%b8%95%e0%b8%a3-%e0%b9%80%e0%b8%95-28/",
        title:
          "กรมส่งเสริมการเกษตร เตือนระวัง “มะพร้าวหัวหงอก” ช่วงอากาศแห้งเปลี่ยนแปลงเร็ว แนะสำรวจสวนสม่ำเสมอ ป้องกันแมลงดำหนามทำลายผลผลิต",
        image: "assets/images/e60586fa4279.jpg",
      },
      {
        id: "eaddfd0ec0a27b6c",
        url: "https://www.doae.go.th/%e0%b8%81%e0%b8%a3%e0%b8%a1%e0%b8%aa%e0%b9%88%e0%b8%87%e0%b9%80%e0%b8%aa%e0%b8%a3%e0%b8%b4%e0%b8%a1%e0%b8%81%e0%b8%b2%e0%b8%a3%e0%b9%80%e0%b8%81%e0%b8%a9%e0%b8%95%e0%b8%a3-%e0%b8%9e%e0%b8%a5%e0%b8%b4/",
        title:
          "กรมส่งเสริมการเกษตร พลิกโฉม “ศูนย์ฯ กระบี่” สู่ Krabi Agri-innotech and Tourism Complex ยกระดับศูนย์กลางธุรกิจเกษตร และท่องเที่ยวเชิงเกษตรครบวงจร สร้างมูลค่าเพิ่มให้เกษตรกร",
        image: "assets/images/9fa650784399.jpg",
      },
      {
        id: "af09c834aa88890f",
        url: "https://www.doae.go.th/%e0%b8%82%e0%b8%b2%e0%b8%99%e0%b8%a3%e0%b8%b1%e0%b8%9a-%e0%b8%a3%e0%b8%a1%e0%b8%a7-%e0%b8%aa%e0%b8%b8%e0%b8%a3%e0%b8%b4%e0%b8%a2%e0%b8%b0-%e0%b8%ad%e0%b8%98%e0%b8%b4%e0%b8%9a/",
        title:
          "ขานรับ “รมว.สุริยะ” อธิบดีกฤษ พร้อมลุย “มิสเตอร์ลำไย”เกาะติดสถานการณ์ เร่งกระจายผลผลิต เพิ่มช่องทางตลาดเตรียมประชุม Fruit Board วางมาตรการรับมือลำไยยั่งยืน",
        image: "assets/images/c9de815c8f55.jpg",
      },
      {
        id: "ed9572bbd22b3135",
        url: "https://www.doae.go.th/%e0%b8%81%e0%b8%a3%e0%b8%a1%e0%b8%aa%e0%b9%88%e0%b8%87%e0%b9%80%e0%b8%aa%e0%b8%a3%e0%b8%b4%e0%b8%a1%e0%b8%81%e0%b8%b2%e0%b8%a3%e0%b9%80%e0%b8%81%e0%b8%a9%e0%b8%95%e0%b8%a3-%e0%b8%9c%e0%b8%99-5/",
        title:
          "กรมส่งเสริมการเกษตร ผนึกกำลังภาคีเครือข่าย เดินหน้าโครงการ “ที่ว่าง สร้างค่า” พลิกฟื้นที่รกร้าง 24 แปลง กว่า 278 ไร่ รอบ กทม. และปริมณฑล สู่เกษตรนวัตกรรมใหม่ สร้างรายได้และเพิ่มมูลค่าการใช้ที่ดิน",
        image: "assets/images/b1c4f200448b.jpg",
      },
      {
        id: "759e49788f84c60d",
        url: "https://www.doae.go.th/%e0%b8%81%e0%b8%a3%e0%b8%a1%e0%b8%aa%e0%b9%88%e0%b8%87%e0%b9%80%e0%b8%aa%e0%b8%a3%e0%b8%b4%e0%b8%a1%e0%b8%81%e0%b8%b2%e0%b8%a3%e0%b9%80%e0%b8%81%e0%b8%a9%e0%b8%95%e0%b8%a3-%e0%b8%a2%e0%b8%81-5/",
        title:
          "กรมส่งเสริมการเกษตร ยกระดับมาตรฐานประกวดกล้วยไม้พืชสวนโลก อุดรฯ 2569 นำดิจิทัล-AI เสริมความโปร่งใสแม่นยำ ชูเกษตรกรทั่วไทยส่งผลงานประชันกว่า 1,500 ชิ้น",
        image: "assets/images/7df2224dbc00.jpg",
      },
    ],
    benefit: [
      {
        title: "Cash Back เกษตรปลอดภัย",
        image: "assets/images/4c684cd7bc6e.png",
        text: "Cash Back เกษตรปลอดภัย\n✅ ซื้อสินค้าประเภทปุ๋ยชีวภาพ/สารชีวภัณฑ์ ได้รับเครดิตเงินคืน 10% (สูงสุด 500 บาท/ใบเสร็จ)",
        code: "20251015234033-87-511",
      },
      {
        title: "ส่วนลดค่าเมล็ดพันธุ์คุณภาพสูง 25%",
        image: "assets/images/680c85e20d09.png",
        text: "ส่วนลดค่าเมล็ดพันธุ์คุณภาพสูง 25%\n✅ สำหรับเมล็ดพันธุ์ที่ได้รับการคัดเลือก เช่น ข้าวหอมมะลิ, ข้าวโพดหวาน, ถั่วฝักยาว",
        code: "20251015233800-605-458",
      },
      {
        title: "Voucher สนับสนุน Smart Farm",
        image: "assets/images/25b15946152c.png",
        text: "Voucher สนับสนุน Smart Farm\n✅ ลดราคา 10–15% สำหรับสินค้า IoT เกษตร, ระบบน้ำหยดอัตโนมัติ, หรือโรงเรือนอัจฉริยะ",
        code: "20251015233334-370-898",
      },
      {
        title: "ซื้อเครื่องมือและอุปกรณ์เกษตร รับส่วนลดสูงสุด 3,000 บาท",
        image: "assets/images/ab01f7f77c41.png",
        text: "ซื้อเครื่องมือและอุปกรณ์เกษตร รับส่วนลดสูงสุด 3,000 บาท\n✅ เช่น เครื่องพ่นยา, เครื่องตัดหญ้า, สายยางรดน้ำ",
        code: "20251015233004-786-218",
      },
      {
        title: "ส่วนลด 20% สำหรับสินค้าปุ๋ย/เคมีภัณฑ์ที่ได้รับการรับรองจากกระทรวง",
        image: "assets/images/55c854bd132f.png",
        text: "ส่วนลด 20% สำหรับสินค้าปุ๋ย/เคมีภัณฑ์ที่ได้รับการรับรองจากกระทรวง\n✅ ช่วยลดต้นทุนการผลิตให้เกษตรกรโดยตรง",
        code: "20251015232445-844-912",
      },
    ],
    "feed?id=05da53cffe099cb5": [
      {
        id: "05da53cffe099cb5",
        url: "https://www.doae.go.th/%e0%b8%87%e0%b8%b2%e0%b8%99%e0%b8%a7%e0%b8%b1%e0%b8%99%e0%b8%a2%e0%b8%b8%e0%b8%a7%e0%b9%80%e0%b8%81%e0%b8%a9%e0%b8%95%e0%b8%a3%e0%b8%81%e0%b8%a3%e0%b9%82%e0%b8%a5%e0%b8%81-%e0%b8%9b%e0%b8%b5-2569/",
        title:
          "งานวันยุวเกษตรกรโลก ปี 2569 สร้างแรงบันดาลใจเยาวชน สืบทอดอาชีพเกษตรกรรม พัฒนาทักษะคนรุ่นใหม่ ก้าวสู่เกษตรกรยุคใหม่",
        text: 'กรมส่งเสริมการเกษตรเปิดงานวันยุวเกษตรกรโลก ปี 2569 เดินหน้าพัฒนาเด็กและเยาวชนผ่านกระบวนการกลุ่มยุวเกษตรกร มุ่งปลูกฝังทัศนคติที่ดีและสร้างความภาคภูมิใจในอาชีพเกษตรกรรม พร้อมพัฒนาความรู้ ทักษะ และประสบการณ์ด้านการเกษตร ควบคู่กับการนำวิทยาศาสตร์ เทคโนโลยี และนวัตกรรมมาประยุกต์ใช้ สอดรับกับนโยบายของ นางสาวปิยะรัฐชย์ ติยะไพรัช รัฐมนตรีช่วยว่าการกระทรวงเกษตรและสหกรณ์ ที่ให้ความสำคัญกับการพัฒนาเกษตรกรรุ่นใหม่ ยกระดับภาคการเกษตรให้ทันสมัย และสร้างโอกาสให้คนรุ่นใหม่สามารถประกอบอาชีพเกษตรกรรมได้อย่างมีศักยภาพ เพื่อวางรากฐานกำลังคนสำคัญในการพัฒนาภาคการเกษตรของประเทศ\n<img decoding="async" fetchpriority="high" width="1024" height="394" src="https://www.doae.go.th/wp-content/uploads/2026/12/AIR01058-2-1024x394-1.jpg" alt="" class="wp-image-35434" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/AIR01058-2-1024x394-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/AIR01058-2-300x116.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/AIR01058-2-768x296.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/AIR01058-2-1536x592.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/AIR01058-2-2048x789.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\nนายกฤษ อุตตมะเวทิน อธิบดีกรมส่งเสริมการเกษตร กล่าวว่า กรมส่งเสริมการเกษตรมีภารกิจในการส่งเสริมและพัฒนาเด็กและเยาวชนให้มีทัศนคติที่ดีต่อการประกอบอาชีพเกษตรกรรม โดยใช้กระบวนการกลุ่มยุวเกษตรกรเป็นกลไกสำคัญ เพื่อเสริมสร้างความภาคภูมิใจในคุณค่าของการเกษตร ส่งเสริมให้เยาวชนเห็นว่าอาชีพเกษตรกรรมเป็นอาชีพที่มีเกียรติ มีความสำคัญต่อการดำรงชีพและเศรษฐกิจของประเทศ ตลอดจนส่งเสริมให้เรียนรู้และก้าวทันความก้าวหน้าด้านวิทยาศาสตร์และเทคโนโลยี โดยเน้นการเรียนรู้จากประสบการณ์และการลงมือปฏิบัติจริง เพื่อเตรียมความพร้อมในการสืบทอดอาชีพเกษตรกรรมและเป็นพลเมืองที่ดีของประเทศ\n\n<img decoding="async" width="683" height="1024" src="https://www.doae.go.th/wp-content/uploads/2026/12/928233796_30069546942642428_7880191704400756421_n-683x1024-1.jpg" alt="" class="wp-image-35421" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/928233796_30069546942642428_7880191704400756421_n-683x1024-1.jpg 683w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/928233796_30069546942642428_7880191704400756421_n-200x300.jpg 200w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/928233796_30069546942642428_7880191704400756421_n-768x1152.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/928233796_30069546942642428_7880191704400756421_n-1024x1536.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/928233796_30069546942642428_7880191704400756421_n-341x512.jpg 341w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/928233796_30069546942642428_7880191704400756421_n.jpg 1365w" sizes="(max-width: 683px) 100vw, 683px">\n\nการจัดกิจกรรมวันยุวเกษตรกรโลก (Global 4-H Day) ประจำปี 2569 เป็นส่วนหนึ่งของการเผยแพร่การดำเนินงานยุวเกษตรกรของประเทศไทย พร้อมเปิดโอกาสให้ยุวเกษตรกรและผู้เกี่ยวข้องได้ร่วมเฉลิมฉลองวันสำคัญไปพร้อมกับเครือข่ายยุวเกษตรกรทั่วโลก ส่งเสริมการแลกเปลี่ยนเรียนรู้ การแสดงศักยภาพ และการสร้างเครือข่ายความร่วมมือระหว่างเยาวชนเกษตรกร หน่วยงานภาครัฐ และภาคีเครือข่าย เพื่อสร้างแรงบันดาลใจและปลูกฝังทัศนคติที่ดีต่ออาชีพเกษตรกรรม\nนายรพีทัศน์ อุ่นจิตตพันธ์ รองอธิบดีกรมส่งเสริมการเกษตร กล่าวว่า การจัดงานในปีนี้ จัดขึ้นในวันที่ 11 ธันวาคม 2569 ณ ศูนย์ท่องเที่ยวเชิงเกษตรจังหวัดกาญจนบุรี กิจกรรมครั้งนี้มีผู้เข้าร่วมจาก 8 จังหวัด ได้แก่ กาญจนบุรี ราชบุรี สุพรรณบุรี สมุทรสาคร สมุทรสงคราม นครปฐม เพชรบุรี และประจวบคีรีขันธ์ ประกอบด้วยสมาชิกกลุ่มยุวเกษตรกร ที่ปรึกษากลุ่มยุวเกษตรกร เจ้าหน้าที่ผู้รับผิดชอบงานยุวเกษตรกร และผู้เกี่ยวข้องจากหน่วยงานต่าง ๆ\n<img decoding="async" width="1024" height="683" src="https://www.doae.go.th/wp-content/uploads/2026/12/AIR01134-1024x683-1.jpg" alt="" class="wp-image-35428" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/AIR01134-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/AIR01134-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/AIR01134-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/AIR01134-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/AIR01134.jpg 1953w" sizes="(max-width: 1024px) 100vw, 1024px">\nสำหรับกิจกรรมภายในงาน ประกอบด้วย การเดินขบวนธงเพื่อเสริมสร้างพลังความสามัคคีและความพร้อมของสมาชิกกลุ่มยุวเกษตรกร นิทรรศการการเรียนรู้จากหน่วยงานและเครือข่ายภาคี กิจกรรมฐานเรียนรู้ด้านการเกษตร เทคโนโลยีและนวัตกรรม รวมถึงกิจกรรมสันทนาการ นอกจากนี้ ยังมีกิจกรรม Young Smart Farmer Inspiration Talk – เส้นทางฝันสู่เกษตรกรรุ่นใหม่ เปิดพื้นที่ให้เยาวชนได้เรียนรู้ประสบการณ์และแนวทางการประกอบอาชีพเกษตรกรรมจากเกษตรกรรุ่นใหม่ เพื่อสร้างแรงบันดาลใจและมองเห็นโอกาสในการพัฒนาการเกษตรให้เป็นอาชีพที่สร้างรายได้และเติบโตได้ในอนาคต\n<img decoding="async" loading="lazy" width="1024" height="683" src="https://www.doae.go.th/wp-content/uploads/2026/12/AIR00958-1-1024x683-1.jpg" alt="" class="wp-image-35431" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/AIR00958-1-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/AIR00958-1-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/AIR00958-1-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/AIR00958-1-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/AIR00958-1.jpg 1953w" sizes="(max-width: 1024px) 100vw, 1024px">\nภายในงานยังมีนิทรรศการจากหน่วยงานและเครือข่ายที่เกี่ยวข้อง อาทิ ชมรมผู้ผ่านการฝึกงานการเกษตรจากประเทศญี่ปุ่น (JAEC) สมาคมยุวเกษตรกรสากลแห่งประเทศไทย (IFYE Thailand) เครือข่าย Young Smart Farmer จังหวัดกาญจนบุรี วิสาหกิจชุมชน วิทยาลัยเกษตรและเทคโนโลยีกาญจนบุรี และหน่วยงานด้านการเกษตรในพื้นที่ เพื่อถ่ายทอดองค์ความรู้และประสบการณ์ที่หลากหลายให้แก่ยุวเกษตรกร ตลอดจนกิจกรรมฐานเรียนรู้ที่เปิดโอกาสให้เยาวชนได้ลงมือปฏิบัติจริง สามารถนำความรู้ไปปรับใช้กับกิจกรรมของกลุ่มและพัฒนาศักยภาพของตนเองได้อย่างเหมาะสม\n<img decoding="async" loading="lazy" width="1024" height="683" src="https://www.doae.go.th/wp-content/uploads/2026/12/AIR01298-1-1024x683-1.jpg" alt="" class="wp-image-35432" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/AIR01298-1-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/AIR01298-1-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/AIR01298-1-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/AIR01298-1-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/AIR01298-1.jpg 1953w" sizes="(max-width: 1024px) 100vw, 1024px">\nอธิบดีกรมส่งเสริมการเกษตร กล่าวเพิ่มเติมว่า การพัฒนายุวเกษตรกรไม่ใช่เพียงการส่งเสริมให้เยาวชนมีความรู้พื้นฐานด้านการเกษตรเท่านั้น แต่เป็นการวางรากฐานกำลังคนรุ่นใหม่ให้มีความคิดสร้างสรรค์ มีทักษะในการทำงานร่วมกัน สามารถปรับตัวต่อการเปลี่ยนแปลง และพร้อมนำวิทยาศาสตร์ เทคโนโลยี และนวัตกรรมมาใช้พัฒนาการเกษตร สอดคล้องกับทิศทางการพัฒนาภาคการเกษตรที่มุ่งยกระดับจากการผลิตไปสู่การสร้างมูลค่าเพิ่มและการประกอบธุรกิจเกษตร โดยการสร้างเครือข่ายความร่วมมือและการถ่ายทอดองค์ความรู้จากรุ่นสู่รุ่น จะช่วยให้กลุ่มยุวเกษตรกรดำเนินกิจกรรมได้อย่างต่อเนื่องและเข้มแข็ง เกิดการพัฒนาศักยภาพของสมาชิกอย่างเป็นระบบ และนำไปสู่การสร้างเกษตรกรรุ่นใหม่ที่มีคุณภาพ เป็นกำลังสำคัญในการพัฒนาภาคการเกษตรของประเทศไทยให้มั่นคงและยั่งยืน\n\nทั้งนี้ วันที่ 1 พฤศจิกายนของทุกปี กำหนดให้เป็นวันยุวเกษตรกรโลก (Global 4-H Day) ตามปฏิญญากรุงโซล โดยเริ่มตั้งแต่ปี 2558 เพื่อส่งเสริมและขับเคลื่อนการดำเนินงานยุวเกษตรกร (4-H) ของประเทศสมาชิกทั่วโลกให้เจริญก้าวหน้า สำหรับประเทศไทย กรมส่งเสริมการเกษตรเป็นหน่วยงานหลักในการพัฒนายุวเกษตรกรผ่านการรวมกลุ่ม การเรียนรู้ และการฝึกปฏิบัติด้านการเกษตร เพื่อวางรากฐานให้เด็กและเยาวชนเติบโตเป็นเกษตรกรรุ่นใหม่ที่มีความรู้ ความสามารถ ใช้เทคโนโลยีและนวัตกรรมได้อย่างเหมาะสม พร้อมสืบทอดอาชีพเกษตรกรรมและร่วมสร้างอนาคตภาคการเกษตรไทยต่อไป\n\n\n<img decoding="async" loading="lazy" width="1024" height="683" src="https://www.doae.go.th/wp-content/uploads/2026/12/AIR01836-1-1024x683-1.jpg" alt="" class="wp-image-35435" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/AIR01836-1-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/AIR01836-1-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/AIR01836-1-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/AIR01836-1-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/AIR01836-1.jpg 1953w" sizes="(max-width: 1024px) 100vw, 1024px">\n\n\n\nFavorite \n<img nopin=nopin alt=\'SOCIALICON\' title=\'SOCIALICON\' src=\'https://www.doae.go.th/wp-content/uploads/2024/06/plus_3_666aac2ff0ef3.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_custom_icon\' data-effect=\'\' /><img nopin=nopin alt=\'Facebook\' title=\'Facebook\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_fb.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon\' data-effect=\'\' /><img nopin=nopin alt=\'Twitter\' title=\'Twitter\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_twitter.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_twitter_icon\' data-effect=\'\' /><img nopin=nopin alt=\'Instagram\' title=\'Instagram\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_instagram.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_instagram_icon\' data-effect=\'\' />                \n                                        \n            \n                <img src="https://www.doae.go.th/wp-content/uploads/2023/03/image_720-300x300.png" width="160" height="160" alt="Avatar" class="avatar avatar-160 wp-user-avatar wp-user-avatar-160 photo avatar-default" />\n            \n            \n                \n                    สำนักพัฒนาการถ่ายทอดเทคโนโลยี',
        image: "assets/images/e48d8ae773f9.jpg",
        gallery: [
          "https://www.doae.go.th/wp-content/uploads/2026/12/AIR01058-2-1024x394-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/928233796_30069546942642428_7880191704400756421_n-683x1024-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/AIR01134-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/AIR00958-1-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/AIR01298-1-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/AIR01836-1-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2024/06/plus_3_666aac2ff0ef3.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_fb.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_twitter.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_instagram.png",
          "https://www.doae.go.th/wp-content/uploads/2023/03/image_720-300x300.png",
        ],
      },
    ],
    "feed?id=7f95f1811f45a132": [
      {
        id: "7f95f1811f45a132",
        url: "https://www.doae.go.th/%e0%b9%80%e0%b8%94%e0%b8%b4%e0%b8%99%e0%b8%ab%e0%b8%99%e0%b9%89%e0%b8%b2%e0%b8%9e%e0%b8%b1%e0%b8%92%e0%b8%99%e0%b8%b2%e0%b8%87%e0%b8%b2%e0%b8%99%e0%b8%aa%e0%b9%88%e0%b8%87%e0%b9%80%e0%b8%aa%e0%b8%a3/",
        title:
          "เดินหน้าพัฒนางานส่งเสริมการเกษตร DOAE 4 Value Chains มุ่งสู่ Agri Complex เชื่อมโยงตลาด เทคโนโลยี และธุรกิจเกษตรครบวงจร ยกระดับรายได้เกษตรกรอย่างยั่งยืน",
        text: '<img decoding="async" fetchpriority="high" width="1024" height="512" src="https://www.doae.go.th/wp-content/uploads/2026/12/E38090_EFBD83EFBD8FEFBD96EFBD85EFBD92E38080EFBCAEEFBD95EFBD9AEFBD9AEFBD89EFBD85E38091-1-1024x512-1.jpg" alt="" class="wp-image-35402" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/E38090_EFBD83EFBD8FEFBD96EFBD85EFBD92E38080EFBCAEEFBD95EFBD9AEFBD9AEFBD89EFBD85E38091-1-1024x512-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/【_ｃｏｖｅｒ　Ｎｕｚｚｉｅ】-1-300x150.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/【_ｃｏｖｅｒ　Ｎｕｚｚｉｅ】-1-768x384.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/【_ｃｏｖｅｒ　Ｎｕｚｚｉｅ】-1-1536x768.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/【_ｃｏｖｅｒ　Ｎｕｚｚｉｅ】-1.jpg 2000w" sizes="(max-width: 1024px) 100vw, 1024px">\nกรมส่งเสริมการเกษตรให้ความสำคัญกับการปรับรูปแบบการทำงานส่งเสริมการเกษตรให้เชื่อมโยงกันตลอดห่วงโซ่คุณค่า มุ่งสร้างคนรุ่นใหม่ พัฒนากรมเป็นองค์กรทันสมัย ด้วยงานส่งเสริมการเกษตรสมัยใหม่ เพื่อสร้างความมั่นคงและความยั่งยืนทาง การเกษตรและอาหาร ภายใต้แนวทาง DOAE 4 Value Chains for Food Securities and Sustainable ซึ่งเป็นกรอบการทำงาน สำคัญในการยกระดับภาคการเกษตรให้สอดคล้องกับบริบทเศรษฐกิจและความต้องการของตลาดที่เปลี่ยนแปลงไป\n\n<img decoding="async" width="1024" height="683" data-id="35404" src="https://www.doae.go.th/wp-content/uploads/2026/12/488A8688-1024x683-1.jpg" alt="" class="wp-image-35404" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/488A8688-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A8688-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A8688-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A8688-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A8688-2048x1365.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" width="1024" height="683" data-id="35403" src="https://www.doae.go.th/wp-content/uploads/2026/12/488A9512-1024x683-1.jpg" alt="" class="wp-image-35403" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/488A9512-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A9512-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A9512-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A9512-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A9512-2048x1365.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\n\n          นายกฤษ อุตตมะเวทิน อธิบดีกรมส่งเสริมการเกษตร กล่าวว่า กรมส่งเสริมการเกษตรจัดงาน Meet the Press & Friend เชื่อมสัมพันธ์ สร้างเครือข่าย เปิดมุมมองใหม่กับกรมส่งเสริมการเกษตร โดยแนวทางดังกล่าวประกอบด้วย4 ห่วงโซ่สำคัญ ได้แก่ ห่วงโซ่การตลาด (Market Chain) ที่มุ่งใช้ตลาดเป็นตัวนำการผลิต เชื่อมโยงเกษตรกรกับผู้ซื้อและผู้บริโภค เพื่อให้ผลิตสินค้าได้ตรงตามความต้องการของตลาด ห่วงโซ่การผลิต (Production Chain) ที่มุ่งเพิ่มประสิทธิภาพการผลิต ลดต้นทุน และยกระดับคุณภาพสินค้า โดยนำเทคโนโลยีและนวัตกรรมมาประยุกต์ใช้ให้เหมาะสมกับพื้นที่และศักยภาพของเกษตรกร ห่วงโซ่การแปรรูป (Processing Chain) ที่ส่งเสริมการเพิ่มมูลค่าสินค้าเกษตร พัฒนาผลิตภัณฑ์ และต่อยอดสู่ธุรกิจเกษตรที่สร้างรายได้ และห่วงโซ่ความมั่นคงและความยั่งยืน (Food Security and Sustainability Chain)ที่มุ่งสร้างความมั่นคง ทางอาหาร บริหารจัดการทรัพยากรอย่างสมดุล และพัฒนาภาคการเกษตรให้เติบโตอย่างยั่งยืนทั้ง 4 ห่วงโซ่เป็นการทำงาน ที่เชื่อมโยงกันอย่างเป็นระบบ ตั้งแต่การวางแผนการผลิต การพัฒนาคุณภาพ การเพิ่มมูลค่าสินค้า ไปจนถึงการเชื่อมโยงตลาด โดยมีเป้าหมายเพื่อสร้างโอกาสทางธุรกิจ เพิ่มประสิทธิภาพการผลิต และยกระดับรายได้และคุณภาพชีวิตของเกษตรกร ภายใต้แนวคิด “ตลาดนำ นวัตกรรมเสริม เพิ่มรายได้”\n\n<img decoding="async" loading="lazy" width="1024" height="683" data-id="35405" src="https://www.doae.go.th/wp-content/uploads/2026/12/488A8658-1024x683-1.jpg" alt="" class="wp-image-35405" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/488A8658-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A8658-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A8658-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A8658-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A8658-2048x1365.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" loading="lazy" width="1024" height="683" data-id="35407" src="https://www.doae.go.th/wp-content/uploads/2026/12/488A8767-1024x683-1.jpg" alt="" class="wp-image-35407" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/488A8767-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A8767-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A8767-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A8767-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A8767-2048x1365.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" loading="lazy" width="1024" height="683" data-id="35406" src="https://www.doae.go.th/wp-content/uploads/2026/12/488A9230-1024x683-1.jpg" alt="" class="wp-image-35406" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/488A9230-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A9230-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A9230-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A9230-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A9230-2048x1365.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\n\n          อธิบดีกรมส่งเสริมการเกษตร กล่าวเพิ่มว่า ขณะเดียวกัน อีกหนึ่งก้าวสำคัญของการพัฒนางานส่งเสริมการเกษตรคือ การก้าวสู่การเป็น Agri Complex หรือศูนย์บริการและพัฒนาธุรกิจเกษตรครบวงจร โดยเริ่มต้นจากการพัฒนาพื้นที่และรูปแบบการให้บริการ 4 ด้านสำคัญ เพื่อให้เป็นพื้นที่ที่เกษตรกร ผู้ประกอบการ นักวิชาการ และภาคีเครือข่าย สามารถเข้ามา ใช้ประโยชน์ เชื่อมโยงความร่วมมือ และต่อยอดโอกาสทางธุรกิจเกษตรได้อย่างเป็นรูปธรรม ประกอบด้วย 1. พื้นที่ทำงานร่วมกัน (Co – Working Space) เปิดโอกาสให้เกษตรกร ผู้ประกอบการ นักวิชาการ และภาคี เครือข่ายได้พบปะ แลกเปลี่ยนองค์ความรู้ วางแผนธุรกิจ และสร้างเครือข่ายความร่วมมือด้านการเกษตร 2. พื้นที่รวบรวม และกระจายผลผลิต เป็นจุดเชื่อมโยงผลผลิตจากเกษตรกรสู่ตลาด สนับสนุนการรวบรวมและกระจายสินค้า ตลอดจนเพิ่มโอกาส ในการเข้าถึงช่องทางการตลาด 3. แปลงทดสอบ วิจัยและพัฒนา เป็นพื้นที่ทดลองและทดสอบเทคโนโลยีและนวัตกรรมทางการเกษตร เพื่อพัฒนาองค์ความรู้และแนวทางที่เหมาะสม สามารถนำไปประยุกต์ใช้และขยายผลสู่เกษตรกรได้จริง และ 4. จุดประสานงานเพื่ออำนวยความสะดวกแก่เกษตรกรทำหน้าที่เป็นศูนย์กลางประสานบริการ ข้อมูล คำปรึกษา และเชื่อมโยงหน่วยงานที่เกี่ยวข้อง เพื่อให้เกษตรกรเข้าถึงบริการและได้รับการสนับสนุนอย่างสะดวกและรวดเร็ว\n\n<img decoding="async" loading="lazy" width="1024" height="683" data-id="35408" src="https://www.doae.go.th/wp-content/uploads/2026/12/488A9393-1024x683-1.jpg" alt="" class="wp-image-35408" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/488A9393-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A9393-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A9393-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A9393-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A9393-2048x1365.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" loading="lazy" width="1024" height="683" data-id="35410" src="https://www.doae.go.th/wp-content/uploads/2026/12/488A9417-1024x683-1.jpg" alt="" class="wp-image-35410" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/488A9417-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A9417-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A9417-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A9417-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A9417-2048x1365.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" loading="lazy" width="1024" height="683" data-id="35409" src="https://www.doae.go.th/wp-content/uploads/2026/12/488A9437-1024x683-1.jpg" alt="" class="wp-image-35409" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/488A9437-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A9437-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A9437-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A9437-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A9437-2048x1365.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\n\n          การพัฒนา Agri Complex ทั้ง 4 ด้าน ถือเป็นจุดเริ่มต้นของการยกระดับพื้นที่ให้เป็นมากกว่าสถานที่ให้บริการแต่เป็นศูนย์กลางที่เชื่อมโยงองค์ความรู้ เทคโนโลยี นวัตกรรม ตลาด และธุรกิจเกษตร ครอบคลุมการทำงานตั้งแต่ต้นน้ำกลางน้ำ และปลายน้ำ สอดรับกับแนวทาง DOAE 4 Value Chains ทั้งด้านการตลาด การผลิต การแปรรูป ตลอดจนการสร้างความมั่นคง และความยั่งยืนทางการเกษตรและอาหาร\n          กรมส่งเสริมการเกษตร มุ่งพัฒนา Agri Complex ให้เป็นพื้นที่แห่งโอกาสที่เกษตรกรสามารถเข้าถึงบริการ และนำองค์ความรู้ เทคโนโลยี และนวัตกรรมไปใช้ประโยชน์ได้จริง พร้อมเชื่อมโยงช่องทางการตลาดและ ต่อยอดสู่การประกอบธุรกิจเกษตร เพื่อสร้างอาชีพ เพิ่มมูลค่าสินค้า และเพิ่มรายได้ให้แก่เกษตรกรอย่างเป็นรูปธรรม โดยจะพัฒนารูปแบบการให้บริการอย่างต่อเนื่องให้สอดคล้องกับความต้องการของเกษตรกรและทิศทางการเปลี่ยนแปลงของภาคการเกษตรในอนาคต.-\n\nFavorite \n<img nopin=nopin alt=\'SOCIALICON\' title=\'SOCIALICON\' src=\'https://www.doae.go.th/wp-content/uploads/2024/06/plus_3_666aac2ff0ef3.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_custom_icon\' data-effect=\'\' /><img nopin=nopin alt=\'Facebook\' title=\'Facebook\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_fb.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon\' data-effect=\'\' /><img nopin=nopin alt=\'Twitter\' title=\'Twitter\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_twitter.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_twitter_icon\' data-effect=\'\' /><img nopin=nopin alt=\'Instagram\' title=\'Instagram\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_instagram.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_instagram_icon\' data-effect=\'\' />                \n                                        \n            \n                <img src="https://www.doae.go.th/wp-content/uploads/2023/03/image_720-300x300.png" width="160" height="160" alt="Avatar" class="avatar avatar-160 wp-user-avatar wp-user-avatar-160 photo avatar-default" />\n            \n            \n                \n                    สำนักพัฒนาการถ่ายทอดเทคโนโลยี',
        image: "assets/images/023aedddbbb5.jpg",
        gallery: [
          "https://www.doae.go.th/wp-content/uploads/2026/12/E38090_EFBD83EFBD8FEFBD96EFBD85EFBD92E38080EFBCAEEFBD95EFBD9AEFBD9AEFBD89EFBD85E38091-1-1024x512-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/488A8688-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/488A9512-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/488A8658-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/488A8767-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/488A9230-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/488A9393-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/488A9417-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/488A9437-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2024/06/plus_3_666aac2ff0ef3.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_fb.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_twitter.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_instagram.png",
          "https://www.doae.go.th/wp-content/uploads/2023/03/image_720-300x300.png",
        ],
      },
    ],
    "feed?id=56b3dbb05cd88fc9": [
      {
        id: "56b3dbb05cd88fc9",
        url: "https://www.doae.go.th/%e0%b8%81%e0%b8%a3%e0%b8%a1%e0%b8%aa%e0%b9%88%e0%b8%87%e0%b9%80%e0%b8%aa%e0%b8%a3%e0%b8%b4%e0%b8%a1%e0%b8%81%e0%b8%b2%e0%b8%a3%e0%b9%80%e0%b8%81%e0%b8%a9%e0%b8%95%e0%b8%a3%e0%b9%80%e0%b8%9b%e0%b8%b4-5/",
        title:
          "กรมส่งเสริมการเกษตรเปิดพื้นที่จัดกิจกรรม “ตลาดเกษตรกร อุบลฮอมฮัก” จำหน่ายสินค้าเกษตรปลอดภัยและผลิตภัณฑ์คุณภาพสู่ผู้บริโภค เชื่อมโยงตลาดสินค้าเกษตร",
        text: '<img decoding="async" fetchpriority="high" width="1024" height="512" src="https://www.doae.go.th/wp-content/uploads/2026/12/E38090_EFBD83EFBD8FEFBD96EFBD85EFBD92E38080EFBCAEEFBD95EFBD9AEFBD9AEFBD89EFBD85E38091-1024x512-1.jpg" alt="" class="wp-image-35391" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/E38090_EFBD83EFBD8FEFBD96EFBD85EFBD92E38080EFBCAEEFBD95EFBD9AEFBD9AEFBD89EFBD85E38091-1024x512-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/【_ｃｏｖｅｒ　Ｎｕｚｚｉｅ】-300x150.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/【_ｃｏｖｅｒ　Ｎｕｚｚｉｅ】-768x384.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/【_ｃｏｖｅｒ　Ｎｕｚｚｉｅ】-1536x768.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/【_ｃｏｖｅｒ　Ｎｕｚｚｉｅ】.jpg 2000w" sizes="(max-width: 1024px) 100vw, 1024px">\nกรมส่งเสริมการเกษตร โดยสำนักงานเกษตรจังหวัดอุบลราชธานี ร่วมกับหน่วยงานภาคีเครือข่าย ภาคเอกชน และห้างสรรพสินค้าโลตัส จัดกิจกรรมเชื่อมโยงตลาดสินค้าเกษตรและตลาดเกษตรกร ภายใต้ชื่อ “ตลาดเกษตรกร อุบลฮอมฮัก” เปิดพื้นที่ให้เกษตรกรนำสินค้าเกษตรปลอดภัยและผลิตภัณฑ์คุณภาพของชุมชนมาจำหน่ายโดยตรงถึงมือผู้บริโภค  สร้างโอกาสพบปะ แลกเปลี่ยนเรียนรู้ และเชื่อมโยงเครือข่ายทางการตลาดระหว่างเกษตรกร ผู้ประกอบการ และผู้บริโภค\n\n          นายกฤษ อุตตมะเวทิน อธิบดีกรมส่งเสริมการเกษตร ขับเคลื่อนงานเชื่อมโยงสินค้าเกษตรกับการตลาด ภายใต้หลักตลาดนำการผลิต วางแผนผลิตให้ตรงความต้องการตลาด ตามนโยบายนางสาวปิยะรัฐชย์ ติยะไพรัช รัฐมนตรีช่วยว่าการกระทรวงเกษตรและสหกรณ์ เพื่อให้การผลิตสอดคล้องกับความต้องการของตลาดและเพิ่มรายได้ให้เกษตรกร ช่วยเหลือภาคการเกษตรที่ต้องเผชิญกับความเปลี่ยนแปลงและความท้าทายหลายด้าน ทั้งต้นทุนการผลิตที่สูงขึ้น พฤติกรรมผู้บริโภคที่เปลี่ยนแปลงไป และการแข่งขันทางการตลาดที่เพิ่มมากขึ้น การพัฒนาภาคการเกษตร จึงไม่สามารถมุ่งเน้นเฉพาะการเพิ่มปริมาณผลผลิตเพียงอย่างเดียว แต่จำเป็นต้องพัฒนาอย่างครบวงจร ตั้งแต่การผลิต การแปรรูป การตลาด ไปจนถึงการสร้างความมั่นคงและความยั่งยืนให้กับภาคการเกษตร ใช้แนวทางการดำเนินงาน DOAE 4 Value Chains เพื่อเชื่อมโยงการทำงานตลอดห่วงโซ่คุณค่า โดยเฉพาะการด้านการตลาด มุ่งเชื่อมโยงเกษตรกรกับตลาดและผู้บริโภค เพิ่มช่องทางการจำหน่าย และสร้างโอกาสในการสร้างรายได้ให้แก่เกษตรกร\n\n<img decoding="async" width="1024" height="576" data-id="35395" src="https://www.doae.go.th/wp-content/uploads/2026/12/1439834_0-1-1024x576-1.jpg" alt="" class="wp-image-35395" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/1439834_0-1-1024x576-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/1439834_0-1-300x169.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/1439834_0-1-768x432.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/1439834_0-1-1536x864.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/1439834_0-1-910x512.jpg 910w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/1439834_0-1.jpg 1706w" sizes="(max-width: 1024px) 100vw, 1024px">\n\n          ด้านนายรพีทัศน์ อุ่นจิตตพันธ์ รองอธิบดีกรมส่งเสริมการเกษตร กล่าวว่า กิจกรรมเชื่อมโยงตลาดสินค้าเกษตรและตลาดเกษตรกร “ตลาดเกษตรกร อุบลฮอมฮัก” ที่จัดขึ้น ณ ลานกิจกรรม ห้างสรรพสินค้าโลตัส สาขาวารินชำราบ อำเภอวารินชำราบ จังหวัดอุบลราชธานี เป็นหนึ่งในตัวอย่างของการเชื่อมโยงการทำงานตลอดห่วงโซ่คุณค่าด้านการตลาดที่สำคัญ โดยมุ่งเน้นการพัฒนาตลาดเกษตรกรให้เป็นช่องทางจำหน่ายสินค้าเกษตรที่มีอัตลักษณ์ มีความหลากหลาย มีคุณภาพและมาตรฐาน ตลอดจนสร้างโอกาสทางการตลาดให้แก่เกษตรกรและองค์กรเกษตรกร เพื่อพัฒนาตลาดเกษตรกรให้มีอัตลักษณ์ เหมาะสมกับบริบทของพื้นที่ มีสินค้าเกษตรและผลิตภัณฑ์ชุมชนที่หลากหลายและได้มาตรฐาน เพิ่มช่องทางการตลาดและสร้างความเชื่อมโยงระหว่างเกษตรกร ผู้ประกอบการ ผู้ซื้อ และเครือข่ายธุรกิจ ทั้งภาครัฐและภาคเอกชน รวมถึงการเชื่อมโยงตลาดสมัยใหม่ (Modern Trade) และเป็นการประชาสัมพันธ์สินค้าเกษตรปลอดภัยและผลิตภัณฑ์ของเกษตรกรจังหวัดอุบลราชธานี ให้เป็นที่รู้จักอย่างแพร่หลาย และเพิ่มโอกาสในการสร้างรายได้ให้แก่เกษตรกร\n\n<img decoding="async" width="1024" height="576" data-id="35397" src="https://www.doae.go.th/wp-content/uploads/2026/12/1439835_0-1024x576-1.jpg" alt="" class="wp-image-35397" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/1439835_0-1024x576-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/1439835_0-300x169.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/1439835_0-768x432.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/1439835_0-1536x864.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/1439835_0-910x512.jpg 910w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/1439835_0.jpg 1706w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" loading="lazy" width="1024" height="576" data-id="35396" src="https://www.doae.go.th/wp-content/uploads/2026/12/1439836_0-1024x576-1.jpg" alt="" class="wp-image-35396" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/1439836_0-1024x576-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/1439836_0-300x169.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/1439836_0-768x432.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/1439836_0-1536x864.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/1439836_0-910x512.jpg 910w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/1439836_0.jpg 1706w" sizes="(max-width: 1024px) 100vw, 1024px">\n\n          “กิจกรรม ตลาดเกษตรกร อุบลฮอมฮัก ถือเป็นกลไกสำคัญในการขับเคลื่อนนโยบายการเชื่อมโยงผลผลิตจากเกษตรกรสู่ผู้บริโภคโดยตรง ทำให้เกษตรกรได้เรียนรู้ความต้องการของตลาด สามารถนำข้อมูลไปพัฒนาคุณภาพสินค้าและรูปแบบการจำหน่าย ตลอดจนเพิ่มโอกาสในการขยายช่องทางการตลาดไปสู่ห้างสรรพสินค้าและตลาดสมัยใหม่ (Modern Trade) ตลาดเกษตรกรจึงไม่ใช่เพียงสถานที่จำหน่ายสินค้า แต่เป็นพื้นที่แห่งการสร้างโอกาสทางเศรษฐกิจให้กับเกษตรกร เป็นเวทีในการพัฒนาผู้ประกอบการเกษตร และเป็นกลไกเชื่อมโยงความร่วมมือระหว่างภาครัฐ ภาคเอกชน และภาคเกษตรกร โดยเฉพาะตลาดเกษตรกรจังหวัดอุบลราชธานี ซึ่งมีความหลากหลายของสินค้าเกษตร สินค้าอัตลักษณ์ท้องถิ่น และผลิตภัณฑ์แปรรูปจากภูมิปัญญาของชุมชน ขอให้ทุกภาคส่วนร่วมกันพัฒนาให้ตลาดแห่งนี้มีเอกลักษณ์ มีสินค้าโดดเด่น ได้มาตรฐาน มีการบริหารจัดการที่ดี และสามารถดำเนินกิจกรรมได้อย่างต่อเนื่อง” รองอธิบดีกรมส่งเสริมการเกษตร กล่าว\n\n<img decoding="async" loading="lazy" width="1024" height="576" data-id="35399" src="https://www.doae.go.th/wp-content/uploads/2026/12/1439837_0-1024x576-1.jpg" alt="" class="wp-image-35399" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/1439837_0-1024x576-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/1439837_0-300x169.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/1439837_0-768x432.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/1439837_0-1536x864.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/1439837_0-910x512.jpg 910w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/1439837_0.jpg 1706w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" loading="lazy" width="1024" height="576" data-id="35398" src="https://www.doae.go.th/wp-content/uploads/2026/12/1439838_0-1024x576-1.jpg" alt="" class="wp-image-35398" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/1439838_0-1024x576-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/1439838_0-300x169.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/1439838_0-768x432.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/1439838_0-1536x864.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/1439838_0-910x512.jpg 910w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/1439838_0.jpg 1706w" sizes="(max-width: 1024px) 100vw, 1024px">\n\n          ทั้งนี้ กรมส่งเสริมการเกษตรเชื่อว่าการจัดกิจกรรมดังกล่าวจะก่อให้เกิดเครือข่ายความร่วมมือด้านการตลาดระหว่างเกษตรกร หน่วยงานภาครัฐ และภาคเอกชนที่สำคัญ เกษตรกรจะได้รับประสบการณ์ด้านการตลาด สามารถนำข้อมูลความต้องการของผู้บริโภคไปพัฒนาคุณภาพสินค้าและรูปแบบการจำหน่าย ตลอดจนต่อยอดสู่การขยายช่องทางการตลาดที่หลากหลาย นำไปสู่การเพิ่มรายได้และสร้างความมั่นคงในอาชีพเกษตรกรรมอย่างยั่งยืน.-\n\nFavorite \n<img nopin=nopin alt=\'SOCIALICON\' title=\'SOCIALICON\' src=\'https://www.doae.go.th/wp-content/uploads/2024/06/plus_3_666aac2ff0ef3.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_custom_icon\' data-effect=\'\' /><img nopin=nopin alt=\'Facebook\' title=\'Facebook\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_fb.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon\' data-effect=\'\' /><img nopin=nopin alt=\'Twitter\' title=\'Twitter\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_twitter.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_twitter_icon\' data-effect=\'\' /><img nopin=nopin alt=\'Instagram\' title=\'Instagram\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_instagram.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_instagram_icon\' data-effect=\'\' />                \n                                        \n            \n                <img src="https://www.doae.go.th/wp-content/uploads/2023/03/image_720-300x300.png" width="160" height="160" alt="Avatar" class="avatar avatar-160 wp-user-avatar wp-user-avatar-160 photo avatar-default" />\n            \n            \n                \n                    สำนักพัฒนาการถ่ายทอดเทคโนโลยี',
        image: "assets/images/4e1103e4c9eb.jpg",
        gallery: [
          "https://www.doae.go.th/wp-content/uploads/2026/12/E38090_EFBD83EFBD8FEFBD96EFBD85EFBD92E38080EFBCAEEFBD95EFBD9AEFBD9AEFBD89EFBD85E38091-1024x512-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/1439834_0-1-1024x576-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/1439835_0-1024x576-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/1439836_0-1024x576-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/1439837_0-1024x576-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/1439838_0-1024x576-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2024/06/plus_3_666aac2ff0ef3.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_fb.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_twitter.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_instagram.png",
          "https://www.doae.go.th/wp-content/uploads/2023/03/image_720-300x300.png",
        ],
      },
    ],
    "feed?id=4f3d6928abe754f3": [
      {
        id: "4f3d6928abe754f3",
        url: "https://www.doae.go.th/%e0%b8%a3%e0%b8%a1%e0%b8%8a-%e0%b9%80%e0%b8%81%e0%b8%a9%e0%b8%95%e0%b8%a3%e0%b8%af-%e0%b8%9b%e0%b8%b4%e0%b8%a2%e0%b8%b0%e0%b8%a3%e0%b8%b1%e0%b8%90%e0%b8%8a%e0%b8%a2%e0%b9%8c-%e0%b8%ab%e0%b8%99/",
        title:
          "รมช.เกษตรฯ ปิยะรัฐชย์ หนุนกรมส่งเสริมการเกษตร ยกระดับเกษตรกร 20 จังหวัด ใช้เทคโนโลยีเพิ่มผลิตภาพข้าวโพดเลี้ยงสัตว์ ลดต้นทุน ลดเผา เป็นมิตรกับสิ่งแวดล้อม",
        text: '<img decoding="async" fetchpriority="high" width="1024" height="512" src="https://www.doae.go.th/wp-content/uploads/2026/12/sand-cover2027-6-1024x512-1.jpg" alt="" class="wp-image-35384" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/sand-cover2027-6-1024x512-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/sand-cover2027-6-300x150.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/sand-cover2027-6-768x384.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/sand-cover2027-6-1536x768.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/sand-cover2027-6.jpg 2000w" sizes="(max-width: 1024px) 100vw, 1024px">\n\nข้าวโพดเลี้ยงสัตว์เป็นพืชไร่เศรษฐกิจสำคัญของประเทศไทย และเป็นวัตถุดิบหลักในอุตสาหกรรมอาหารสัตว์มีมูลค่าการผลิตประมาณ 32,000 ล้านบาทต่อปี อย่างไรก็ตาม ผลผลิตภายในประเทศยังไม่เพียงพอต่อความต้องการของตลาด โดยสำนักงานเศรษฐกิจการเกษตรระบุว่า อุตสาหกรรมอาหารสัตว์มีความต้องการใช้ข้าวโพดเลี้ยงสัตว์ประมาณ 9.26 ล้านตันต่อปี ขณะที่ผลผลิตในประเทศมีเพียง 5.05 ล้านตัน จึงยังต้องพึ่งพาการนำเข้าวัตถุดิบจากต่างประเทศ กระทรวงเกษตรและสหกรณ์จึงให้ความสำคัญกับการเพิ่มศักยภาพการผลิตของเกษตรกร โดยนำเทคโนโลยีและนวัตกรรมที่เหมาะสมมาใช้จัดการทรัพยากร ควบคู่กับการดูแลสิ่งแวดล้อม (Go Green) เพื่อเพิ่มปริมาณและคุณภาพผลผลิตให้ได้มาตรฐานตรงตามความต้องการของตลาด\nนางสาวปิยะรัฐชย์ ติยะไพรัช รัฐมนตรีช่วยว่าการกระทรวงเกษตรและสหกรณ์ กล่าวว่า การพัฒนาการผลิตข้าวโพดเลี้ยงสัตว์จำเป็นต้องให้ความสำคัญกับการเพิ่มผลิตภาพต่อพื้นที่ การลดต้นทุน และการผลิตที่เป็นมิตรกับสิ่งแวดล้อม โดยส่งเสริมให้เกษตรกรเข้าถึงองค์ความรู้ เทคโนโลยี และนวัตกรรมที่เหมาะสมกับสภาพพื้นที่ พร้อมเชื่อมโยงการผลิตกับความต้องการของตลาด เพื่อให้เกษตรกรสามารถผลิตข้าวโพดเลี้ยงสัตว์ที่มีคุณภาพ ได้มาตรฐาน มีตลาดรองรับ และสร้างรายได้อย่างมั่นคง\nนายกฤษ อุตตมะเวทิน อธิบดีกรมส่งเสริมการเกษตร กล่าวว่า กรมส่งเสริมการเกษตรดำเนินงานส่งเสริมและพัฒนาเกษตรกรผู้ปลูกข้าวโพดเลี้ยงสัตว์ โดยมุ่งเน้นการถ่ายทอดความรู้และเทคโนโลยีที่เหมาะสมกับพื้นที่ เพื่อให้เกษตรกรสามารถเพิ่มประสิทธิภาพการผลิตและปรับตัวต่อสภาพภูมิอากาศที่เปลี่ยนแปลงได้อย่างเหมาะสม อาทิ การปรับปรุงบำรุงดินก่อนเพาะปลูก การเลือกใช้พันธุ์ที่เหมาะสมกับสภาพพื้นที่ การกำหนดจำนวนเมล็ดพันธุ์และระยะปลูกที่เหมาะสม การให้น้ำด้วยระบบน้ำหยด การใช้ปุ๋ยชีวภาพพีจีพีอาร์-1 เพื่อลดการพึ่งพาปุ๋ยเคมี และการจัดการศัตรูพืชแบบผสมผสาน (IPM)\nนอกจากนี้ ยังส่งเสริมการปลูกพืชหมุนเวียน โดยปลูกข้าวโพดเลี้ยงสัตว์สลับกับพืชตระกูลถั่ว เช่น ถั่วลิสงและถั่วเหลือง ซึ่งช่วยเพิ่มความอุดมสมบูรณ์ของดินจากกระบวนการตรึงไนโตรเจนของพืชตระกูลถั่ว ลดการพึ่งพาปุ๋ยไนโตรเจน และทำให้เกษตรกรใช้พื้นที่เพาะปลูกได้อย่างคุ้มค่า สามารถสร้างรายได้จากการผลิตพืชหมุนเวียนตลอดทั้งปี ขณะเดียวกันยังส่งเสริมการจัดการเศษซากข้าวโพดหลังการเก็บเกี่ยวโดยไม่เผา ช่วยลดการปล่อยก๊าซเรือนกระจกลดปัญหาฝุ่นละออง PM2.5 และลดผลกระทบต่อสิ่งแวดล้อม ซึ่งเป็นแนวทางสำคัญในการยกระดับการผลิตข้าวโพดเลี้ยงสัตว์ให้มีคุณภาพและสอดคล้องกับมาตรฐานตลาด\n<img decoding="async" width="579" height="1024" src="https://www.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_301169_261201_4_0-579x1024-1.jpg" alt="" class="wp-image-35386" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_301169_261201_4_0-579x1024-1.jpg 579w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_301169_261201_4_0-170x300.jpg 170w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_301169_261201_4_0-768x1359.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_301169_261201_4_0-868x1536.jpg 868w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_301169_261201_4_0-289x512.jpg 289w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_301169_261201_4_0.jpg 962w" sizes="(max-width: 579px) 100vw, 579px">\n<img decoding="async" width="1024" height="768" src="https://www.doae.go.th/wp-content/uploads/2026/12/S__47546402_0-1024x768-1.jpg" alt="" class="wp-image-35385" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/S__47546402_0-1024x768-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__47546402_0-300x225.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__47546402_0-768x576.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__47546402_0-1536x1153.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__47546402_0-2048x1537.jpg 2048w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__47546402_0-682x512.jpg 682w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" loading="lazy" width="768" height="1024" src="https://www.doae.go.th/wp-content/uploads/2026/12/S__47546407_0-768x1024-1.jpg" alt="" class="wp-image-35387" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/S__47546407_0-768x1024-1.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__47546407_0-225x300.jpg 225w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__47546407_0-1152x1536.jpg 1152w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__47546407_0-384x512.jpg 384w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__47546407_0.jpg 1536w" sizes="(max-width: 768px) 100vw, 768px">\nอธิบดีกรมส่งเสริมการเกษตร กล่าวเพิ่มเติมว่า ในปีงบประมาณ พ.ศ. 2570 กรมส่งเสริมการเกษตรกำหนดพื้นที่เป้าหมายส่งเสริมการเพิ่มผลิตภาพการผลิตข้าวโพดเลี้ยงสัตว์ จำนวน 20 จังหวัด จังหวัดละ 100 ไร่ รวมพื้นที่ 2,000 ไร่ แบ่งเป็น 2 กลุ่ม ได้แก่ 1) พื้นที่เพาะปลูกข้าวโพดเลี้ยงสัตว์ฤดูแล้ง 12 จังหวัด รวม 1,200 ไร่ ได้แก่ จังหวัดตาก กำแพงเพชร พะเยา เลย นครสวรรค์ เพชรบูรณ์ พิษณุโลก อุตรดิตถ์ แพร่ อุบลราชธานี ศรีสะเกษ และอุทัยธานี และ2) พื้นที่เพาะปลูกข้าวโพดเลี้ยงสัตว์ฤดูฝน 8 จังหวัด รวม 800 ไร่ ได้แก่ จังหวัดกาญจนบุรี นครราชสีมา เชียงใหม่ เชียงราย น่าน ลำปาง ลพบุรี และสระบุรี\nสำหรับการดำเนินงานจะมุ่งพัฒนาศักยภาพเกษตรกรให้สามารถประยุกต์ใช้เทคโนโลยีและนวัตกรรมที่เหมาะสมเพื่อเพิ่มปริมาณและคุณภาพผลผลิต พร้อมบูรณาการข้อมูลด้านการตลาด ข้อมูลทะเบียนเกษตรกร และข้อมูลพื้นที่เสี่ยงภัยพิบัติ เพื่อวางแผนการผลิตให้สอดคล้องกับสภาพพื้นที่และสถานการณ์ที่เปลี่ยนแปลง ช่วยลดความเสี่ยงจากภัยธรรมชาติและผลกระทบจากการเปลี่ยนแปลงสภาพภูมิอากาศ\nขณะเดียวกัน กรมส่งเสริมการเกษตรจะทำหน้าที่เชื่อมโยงเครือข่ายเกษตรกรผู้ผลิตกับผู้รับซื้อและภาคเอกชนเพื่อสร้างช่องทางตลาดและประสานความร่วมมือในการรับซื้อข้าวโพดเลี้ยงสัตว์คุณภาพที่ผลิตตามมาตรฐานและปลอดการเผา สร้างความมั่นใจให้เกษตรกรมีตลาดรองรับผลผลิตที่ชัดเจน ตอบสนองต่อแนวโน้มความต้องการวัตถุดิบอาหารสัตว์ของตลาดโลกที่ให้ความสำคัญกับกระบวนการผลิตที่เป็นมิตรกับสิ่งแวดล้อม อันจะนำไปสู่การเพิ่มขีดความสามารถในการแข่งขันของสินค้าเกษตรไทย และสร้างความมั่นคงทางรายได้ให้เกษตรกรอย่างยั่งยืน.-\n<img decoding="async" loading="lazy" width="1024" height="768" src="https://www.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_301169_261201_3_0-1024x768-1.jpg" alt="" class="wp-image-35388" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_301169_261201_3_0-1024x768-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_301169_261201_3_0-300x225.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_301169_261201_3_0-768x576.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_301169_261201_3_0-683x512.jpg 683w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_301169_261201_3_0.jpg 1477w" sizes="(max-width: 1024px) 100vw, 1024px">\n\nFavorite \n<img nopin=nopin alt=\'SOCIALICON\' title=\'SOCIALICON\' src=\'https://www.doae.go.th/wp-content/uploads/2024/06/plus_3_666aac2ff0ef3.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_custom_icon\' data-effect=\'\' /><img nopin=nopin alt=\'Facebook\' title=\'Facebook\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_fb.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon\' data-effect=\'\' /><img nopin=nopin alt=\'Twitter\' title=\'Twitter\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_twitter.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_twitter_icon\' data-effect=\'\' /><img nopin=nopin alt=\'Instagram\' title=\'Instagram\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_instagram.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_instagram_icon\' data-effect=\'\' />                \n                                        \n            \n                <img src="https://www.doae.go.th/wp-content/uploads/2023/03/image_720-300x300.png" width="160" height="160" alt="Avatar" class="avatar avatar-160 wp-user-avatar wp-user-avatar-160 photo avatar-default" />\n            \n            \n                \n                    สำนักพัฒนาการถ่ายทอดเทคโนโลยี',
        image: "assets/images/06f4d2c1be95.jpg",
        gallery: [
          "https://www.doae.go.th/wp-content/uploads/2026/12/sand-cover2027-6-1024x512-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_301169_261201_4_0-579x1024-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/S__47546402_0-1024x768-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/S__47546407_0-768x1024-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_301169_261201_3_0-1024x768-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2024/06/plus_3_666aac2ff0ef3.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_fb.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_twitter.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_instagram.png",
          "https://www.doae.go.th/wp-content/uploads/2023/03/image_720-300x300.png",
        ],
      },
    ],
    "feed?id=4e61d4df1199830f": [
      {
        id: "4e61d4df1199830f",
        url: "https://www.doae.go.th/%e0%b9%80%e0%b8%81%e0%b8%a9%e0%b8%95%e0%b8%a3%e0%b8%af-%e0%b9%80%e0%b8%94%e0%b8%b4%e0%b8%99%e0%b8%ab%e0%b8%99%e0%b9%89%e0%b8%b2%e0%b9%81%e0%b8%81%e0%b9%89%e0%b9%82%e0%b8%a3%e0%b8%84%e0%b9%83%e0%b8%9a/",
        title:
          "เกษตรฯ เดินหน้าแก้โรคใบด่างมันสำปะหลัง แจกท่อนพันธุ์ต้านทานฟรี 1,500 ไร่ ปี 2570 นำร่อง 4 จังหวัด ใช้ระบบ “ธนาคารท่อนพันธุ์” ขยายผลสู่เกษตรกรอย่างต่อเนื่อง",
        text: '<img decoding="async" fetchpriority="high" width="1024" height="512" src="https://www.doae.go.th/wp-content/uploads/2026/12/RTP-Cover-2-1024x512-1.jpg" alt="" class="wp-image-35373" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/RTP-Cover-2-1024x512-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/RTP-Cover-2-300x150.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/RTP-Cover-2-768x384.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/RTP-Cover-2-1536x768.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/RTP-Cover-2.jpg 2000w" sizes="(max-width: 1024px) 100vw, 1024px">\nกระทรวงเกษตรและสหกรณ์เดินหน้าแก้ไขปัญหาโรคใบด่างมันสำปะหลังอย่างครบวงจร ตามข้อสั่งการของรัฐมนตรีว่าการกระทรวงเกษตรและสหกรณ์ ที่ให้เร่งดำเนินมาตรการป้องกันและแก้ไขปัญหาโรคใบด่างมันสำปะหลัง พร้อมจัดหาท่อนพันธุ์มันสำปะหลังต้านทานโรคให้แก่เกษตรกรอย่างทั่วถึง โดยที่ประชุมคณะกรรมการแก้ไขปัญหาโรคใบด่างมันสำปะหลังและขับเคลื่อน Sandbox อย่างครบวงจร ได้กำหนดแนวทางบริหารจัดการและขยายการใช้ท่อนพันธุ์ต้านทานโรคอย่างต่อเนื่อง\n<img decoding="async" width="1024" height="683" src="https://www.doae.go.th/wp-content/uploads/2026/12/S__1301757989_0-1024x683-1.jpg" alt="" class="wp-image-35374" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/S__1301757989_0-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301757989_0-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301757989_0-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301757989_0-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301757989_0-2048x1365.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\nนายกฤษ อุตตมะเวทิน อธิบดีกรมส่งเสริมการเกษตร กล่าวว่า ตามข้อสั่งการของนายสุริยะ จึงรุ่งเรืองกิจ รัฐมนตรีว่าการกระทรวงเกษตรและสหกรณ์ กรมส่งเสริมการเกษตรได้บูรณาการความร่วมมือกับกรมวิชาการเกษตร สมาคมผู้ประกอบการค้ามันสำปะหลัง และมูลนิธิสถาบันพัฒนามันสำปะหลังแห่งประเทศไทย เพื่อเร่งบริหารจัดการและขยายการใช้ท่อนพันธุ์มันสำปะหลังพันธุ์ต้านทานโรคใบด่าง ได้แก่ พันธุ์อิทธิ 1 อิทธิ 2 และอิทธิ 3 โดยตั้งเป้าผลิตท่อนพันธุ์สำหรับพื้นที่ 1,500 ไร่ เพื่อแจกจ่ายให้แก่เกษตรกรโดยไม่คิดค่าใช้จ่าย ในช่วงเดือนมกราคม – มีนาคม 2570 กำหนดพื้นที่ Sandbox นำร่อง 4 จังหวัด ได้แก่ นครราชสีมา กาญจนบุรี กำแพงเพชร และศรีสะเกษ ซึ่งเป็นแหล่งปลูกมันสำปะหลังสำคัญของประเทศ โดยได้รับความร่วมมือและการสนับสนุนจากจังหวัด หน่วยงานภาครัฐ และภาคเอกชน\n\n<img decoding="async" width="1024" height="769" data-id="35376" src="https://www.doae.go.th/wp-content/uploads/2026/12/S__1301757992_0-1024x769-1.jpg" alt="" class="wp-image-35376" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/S__1301757992_0-1024x769-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301757992_0-300x225.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301757992_0-768x577.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301757992_0-681x512.jpg 681w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301757992_0.jpg 1331w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" loading="lazy" width="1024" height="768" data-id="35377" src="https://www.doae.go.th/wp-content/uploads/2026/12/S__1301757995_0-1024x768-1.jpg" alt="" class="wp-image-35377" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/S__1301757995_0-1024x768-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301757995_0-300x225.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301757995_0-768x576.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301757995_0-683x512.jpg 683w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301757995_0.jpg 1477w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" loading="lazy" width="1024" height="768" data-id="35378" src="https://www.doae.go.th/wp-content/uploads/2026/12/S__1301757994_0-1024x768-1.jpg" alt="" class="wp-image-35378" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/S__1301757994_0-1024x768-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301757994_0-300x225.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301757994_0-768x576.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301757994_0-683x512.jpg 683w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301757994_0.jpg 1477w" sizes="(max-width: 1024px) 100vw, 1024px">\n\nสำหรับการจัดสรรท่อนพันธุ์รอบแรก จะดำเนินการใน 3 จังหวัด ได้แก่ นครราชสีมา กาญจนบุรี และกำแพงเพชร เพื่อจัดทำแปลงต้นแบบและกระจายท่อนพันธุ์ต้านทานโรค เนื่องจากเป็นพื้นที่ที่มีการปลูกมันสำปะหลังจำนวนมากและมีการระบาดของโรคใบด่างมันสำปะหลัง ประกอบกับเกษตรกรส่วนใหญ่เริ่มฤดูเพาะปลูกในช่วงต้นฤดูฝน ระหว่างเดือนเมษายน – พฤษภาคม ส่วนจังหวัดศรีสะเกษกำหนดเป็นพื้นที่สีเขียวหรือเขตปลอดโรค ทั้งนี้ กรมส่งเสริมการเกษตรได้ประสานสำนักงานเกษตรจังหวัดประชาสัมพันธ์และเปิดรับลงทะเบียนเกษตรกร เพื่อเตรียมความพร้อมสำหรับการจัดสรรท่อนพันธุ์ในรอบต่อไป\n<img decoding="async" loading="lazy" width="1024" height="683" src="https://www.doae.go.th/wp-content/uploads/2026/12/S__1301757991_0-1024x683-1.jpg" alt="" class="wp-image-35375" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/S__1301757991_0-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301757991_0-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301757991_0-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301757991_0-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301757991_0-2048x1365.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\nนายวีรศักดิ์ บุญเชิญ รองอธิบดีกรมส่งเสริมการเกษตร กล่าวว่า รัฐมนตรีช่วยว่าการกระทรวงเกษตรและสหกรณ์ (นางสาวปิยะรัฐชย์ ติยะไพรัช) ได้เน้นย้ำให้กรมส่งเสริมการเกษตรพิจารณาเกษตรกรที่เข้าร่วมโครงการ โดยเกษตรกรที่ได้รับการจัดสรรท่อนพันธุ์มันสำปะหลังต้านทานโรคใบด่างพันธุ์อิทธิ 1–3 จะได้รับการสนับสนุนครัวเรือนละไม่เกิน 10 ไร่ โดยต้องเป็นเกษตรกรที่ขึ้นทะเบียนกับกรมส่งเสริมการเกษตร มีระบบน้ำหรือสามารถบริหารจัดการน้ำได้ มีประสบการณ์และความเชี่ยวชาญในการเพาะปลูกมันสำปะหลัง รวมทั้งต้องทำข้อตกลงว่าจะไม่เก็บเกี่ยวผลผลิตก่อนอายุ 8 เดือน หรือตามระยะเวลาที่กำหนด และต้องส่งมอบท่อนพันธุ์ร้อยละ 50 ให้แก่เกษตรกรรายถัดไปตามบัญชีรายชื่อที่จับคู่ไว้ในระบบ “ธนาคารท่อนพันธุ์” เพื่อให้สามารถขยายผลการใช้พันธุ์ต้านทานโรคไปยังเกษตรกรรายอื่นได้อย่างต่อเนื่อง\n\n<img decoding="async" loading="lazy" width="1024" height="768" data-id="35380" src="https://www.doae.go.th/wp-content/uploads/2026/12/S__1301757999_0-1024x768-1.jpg" alt="" class="wp-image-35380" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/S__1301757999_0-1024x768-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301757999_0-300x225.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301757999_0-768x576.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301757999_0-683x512.jpg 683w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301757999_0.jpg 1477w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" loading="lazy" width="1024" height="771" data-id="35379" src="https://www.doae.go.th/wp-content/uploads/2026/12/S__1301757997_0-1024x771-1.jpg" alt="" class="wp-image-35379" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/S__1301757997_0-1024x771-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301757997_0-300x226.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301757997_0-768x578.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301757997_0-680x512.jpg 680w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301757997_0.jpg 1474w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" loading="lazy" width="768" height="1024" data-id="35381" src="https://www.doae.go.th/wp-content/uploads/2026/12/S__1301758000_0-768x1024-1.jpg" alt="" class="wp-image-35381" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/S__1301758000_0-768x1024-1.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301758000_0-225x300.jpg 225w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301758000_0-384x512.jpg 384w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__1301758000_0.jpg 1108w" sizes="(max-width: 768px) 100vw, 768px">\n\nทั้งนี้ กรมส่งเสริมการเกษตรได้วางระบบจับคู่แหล่งผลิตท่อนพันธุ์กับพื้นที่เกษตรกรใกล้เคียง เพื่อลดการเคลื่อนย้ายท่อนพันธุ์ข้ามจังหวัด พร้อมจัดทำบัญชีรายชื่อเกษตรกรผู้รับท่อนพันธุ์ในปี 2570 จำนวน 1,500 ไร่ และวางแผนส่งต่อท่อนพันธุ์ให้แก่เกษตรกรในปีถัดไปอีก 3,000 ราย รายละ 1 ไร่ นับเป็นกลไกสำคัญในการขยายพื้นที่ปลูกมันสำปะหลังพันธุ์ต้านทานโรค เพิ่มโอกาสให้เกษตรกรเข้าถึงพันธุ์ที่มีคุณภาพ และสร้างระบบบริหารจัดการท่อนพันธุ์ที่ต่อเนื่องและยั่งยืน เพื่อรับมือกับปัญหาโรคใบด่างมันสำปะหลังในระยะยาว\nเกษตรกรที่สนใจสามารถสอบถามรายละเอียดและขอรับคำแนะนำเพิ่มเติมได้ที่สำนักงานเกษตรจังหวัด หรือสำนักงานเกษตรอำเภอใกล้บ้าน.-\n\nFavorite \n<img nopin=nopin alt=\'SOCIALICON\' title=\'SOCIALICON\' src=\'https://www.doae.go.th/wp-content/uploads/2024/06/plus_3_666aac2ff0ef3.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_custom_icon\' data-effect=\'\' /><img nopin=nopin alt=\'Facebook\' title=\'Facebook\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_fb.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon\' data-effect=\'\' /><img nopin=nopin alt=\'Twitter\' title=\'Twitter\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_twitter.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_twitter_icon\' data-effect=\'\' /><img nopin=nopin alt=\'Instagram\' title=\'Instagram\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_instagram.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_instagram_icon\' data-effect=\'\' />                \n                                        \n            \n                <img src="https://www.doae.go.th/wp-content/uploads/2023/03/image_720-300x300.png" width="160" height="160" alt="Avatar" class="avatar avatar-160 wp-user-avatar wp-user-avatar-160 photo avatar-default" />\n            \n            \n                \n                    สำนักพัฒนาการถ่ายทอดเทคโนโลยี',
        image: "assets/images/dd11b16b6c8b.jpg",
        gallery: [
          "https://www.doae.go.th/wp-content/uploads/2026/12/RTP-Cover-2-1024x512-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/S__1301757989_0-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/S__1301757992_0-1024x769-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/S__1301757995_0-1024x768-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/S__1301757994_0-1024x768-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/S__1301757991_0-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/S__1301757999_0-1024x768-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/S__1301757997_0-1024x771-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/S__1301758000_0-768x1024-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2024/06/plus_3_666aac2ff0ef3.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_fb.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_twitter.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_instagram.png",
          "https://www.doae.go.th/wp-content/uploads/2023/03/image_720-300x300.png",
        ],
      },
    ],
    "feed?id=fc312dd7b31482f4": [
      {
        id: "fc312dd7b31482f4",
        url: "https://www.doae.go.th/%e0%b8%81%e0%b8%a3%e0%b8%a1%e0%b8%aa%e0%b9%88%e0%b8%87%e0%b9%80%e0%b8%aa%e0%b8%a3%e0%b8%b4%e0%b8%a1%e0%b8%81%e0%b8%b2%e0%b8%a3%e0%b9%80%e0%b8%81%e0%b8%a9%e0%b8%95%e0%b8%a3-%e0%b9%81%e0%b8%88%e0%b8%81/",
        title:
          "กรมส่งเสริมการเกษตร แจกฟรีท่อนพันธุ์มันสำปะหลังต้านทานโรคใบด่าง 4 จังหวัดนำร่อง ปี 70 ตั้งเป้าผลิต 1,500 ไร่",
        text: '<img decoding="async" fetchpriority="high" width="1024" height="512" src="https://www.doae.go.th/wp-content/uploads/2026/12/sand-cover2027-5-1024x512-1.jpg" alt="" class="wp-image-35361" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/sand-cover2027-5-1024x512-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/sand-cover2027-5-300x150.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/sand-cover2027-5-768x384.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/sand-cover2027-5-1536x768.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/sand-cover2027-5.jpg 2000w" sizes="(max-width: 1024px) 100vw, 1024px">\n\nกระทรวงเกษตรและสหกรณ์เดินหน้าแก้ไขปัญหาโรคใบด่างมันสำปะหลังอย่างครบวงจร ตามข้อสั่งการของรัฐมนตรีช่วยว่าการกระทรวงเกษตรและสหกรณ์ ให้เร่งดำเนินมาตรการป้องกันและแก้ไขปัญหาโรคใบด่างมันสำปะหลัง และจัดหาท่อนพันธุ์มันสำปะหลังต้านทานโรคให้แก่เกษตรกรอย่างทั่วถึง โดยในการประชุมคณะกรรมการแก้ไขปัญหาโรคใบด่างมันสำปะหลังและขับเคลื่อน Sandbox อย่างครบวงจร ได้กำหนดแนวทางบริหารจัดการและขยายการใช้ท่อนพันธุ์ต้านทานโรคอย่างต่อเนื่อง\nนายกฤษ อุตตมะเวทิน อธิบดีกรมส่งเสริมการเกษตร กล่าวว่าได้รับข้อสั่งการจากนางสาวปิยะรัฐชย์ ติยะไพรัช รัฐมนตรีช่วยว่าการกระทรวงเกษตรและสหกรณ์ กรมส่งเสริมการเกษตรได้บูรณาการความร่วมมือกับหน่วยงานที่เกี่ยวข้องในสังกัดกระทรวงเกษตรและสหกรณ์ เพื่อเร่งขับเคลื่อนการบริหารจัดการท่อนพันธุ์มันสำปะหลังต้านทานโรคใบด่างโดยร่วมกับทุกหน่วยงาน ขับเคลื่อนการบริหารจัดการท่อนพันธุ์มันสำปะหลังต้านทานโรคใบด่าง โดยตั้งเป้าผลิตท่อนพันธุ์มันสำปะหลังพันธุ์ต้านทาน (อิทธิ 1 อิทธิ 2 และอิทธิ 3) จำนวน 1,500 ไร่ เพื่อแจกจ่ายให้แก่เกษตรกรโดยไม่คิดค่าใช้จ่าย ระหว่างเดือนมกราคม – มีนาคม 2570 กำหนดพื้นที่ SANDBOX นำร่อง 4 จังหวัด ได้แก่ นครราชสีมา กาญจนบุรี กำแพงเพชร และ ศรีสะเกษ ซึ่งเป็นแหล่งปลูกมันสำปะหลังสำคัญของประเทศ และพร้อมสนับสนุนทั้งจากจังหวัด ภาครัฐ และเอกชน\n<img decoding="async" width="1024" height="771" src="https://www.doae.go.th/wp-content/uploads/2026/12/S__3317809-1024x771-1.jpg" alt="" class="wp-image-35362" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/S__3317809-1024x771-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__3317809-300x226.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__3317809-768x578.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__3317809-680x512.jpg 680w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__3317809.jpg 1474w" sizes="(max-width: 1024px) 100vw, 1024px">\nสำหรับการจัดสรรท่อนพันธุ์รอบแรก จะดำเนินการใน 3 จังหวัด ได้แก่ นครราชสีมา กาญจนบุรี และกำแพงเพชรส่วนจังหวัดศรีสะเกษกำหนดเป็นพื้นที่สีเขียว หรือเขตปลอดโรค โดยคำนึงถึงการรักษาสถานะพื้นที่ปลอดโรคนำร่อง ประกอบกับเกษตรกรส่วนใหญ่เริ่มฤดูการเพาะปลูกในช่วงต้นฤดูฝน ระหว่างเดือนเมษายน – พฤษภาคม ทั้งนี้ ได้ประสานจังหวัดให้ประชาสัมพันธ์และเปิดรับลงทะเบียนเกษตรกร เพื่อเตรียมจัดสรรท่อนพันธุ์ในรอบต่อไป\n<img decoding="async" width="1024" height="768" src="https://www.doae.go.th/wp-content/uploads/2026/12/775260424_1359452749670380_3883367910492966698_n_0-1024x768-1.jpg" alt="" class="wp-image-35363" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/775260424_1359452749670380_3883367910492966698_n_0-1024x768-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/775260424_1359452749670380_3883367910492966698_n_0-300x225.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/775260424_1359452749670380_3883367910492966698_n_0-768x576.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/775260424_1359452749670380_3883367910492966698_n_0-1536x1152.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/775260424_1359452749670380_3883367910492966698_n_0-683x512.jpg 683w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/775260424_1359452749670380_3883367910492966698_n_0.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\nนายวีรศักดิ์ บุญเชิญ รองอธิบดีกรมส่งเสริมการเกษตร กล่าวว่า เกษตรกรที่ได้รับการจัดสรรท่อนพันธุ์มันสำปะหลังต้านทานโรคใบด่าง พันธุ์อิทธิ 1–3 จะได้รับการสนับสนุนครัวเรือนละไม่เกิน 10 ไร่ โดยต้องเป็นเกษตรกรที่ขึ้นทะเบียนกับกรมส่งเสริมการเกษตร มีระบบน้ำหรือสามารถบริหารจัดการน้ำได้ มีประสบการณ์และความเชี่ยวชาญในการเพาะปลูกมันสำปะหลัง และต้องทำสัญญาหรือข้อตกลงว่าจะไม่เก็บเกี่ยวผลผลิตก่อนอายุ 8 เดือน หรือตามระยะเวลาที่กำหนด พร้อมทั้งส่งมอบท่อนพันธุ์ร้อยละ 50 ให้แก่เกษตรกรรายถัดไปตามบัญชีรายชื่อที่จับคู่ไว้ในระบบ “ธนาคารท่อนพันธุ์” เพื่อขยายผลการใช้พันธุ์ต้านทานโรคอย่างต่อเนื่อง\nทั้งนี้ กรมส่งเสริมการเกษตรวางระบบจับคู่แหล่งผลิตท่อนพันธุ์กับพื้นที่เกษตรกรใกล้เคียง เพื่อลดการเคลื่อนย้ายท่อนพันธุ์ข้ามจังหวัด พร้อมจัดทำบัญชีรายชื่อเกษตรกรผู้รับท่อนพันธุ์ในปี 2570 จำนวน 1,500 ราย และเกษตรกรที่จะได้รับท่อนพันธุ์ต่อเนื่องในปีถัดไปอีก 30,000 ราย ถือเป็นกลไกสำคัญในการขยายพื้นที่ปลูกมันสำปะหลังพันธุ์ต้านทานโรคและสร้างความยั่งยืนในการจัดการโรคใบด่างมันสำปะหลังในระยะยาว\nเกษตรกรที่สนใจสามารถสอบถามรายละเอียดและขอรับคำแนะนำเพิ่มเติมได้ที่สำนักงานเกษตรจังหวัด หรือสำนักงานเกษตรอำเภอใกล้บ้าน.-\n<img decoding="async" loading="lazy" width="1024" height="769" src="https://www.doae.go.th/wp-content/uploads/2026/12/24588-1024x769-1.jpg" alt="" class="wp-image-35364" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/24588-1024x769-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/24588-300x225.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/24588-768x577.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/24588-682x512.jpg 682w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/24588.jpg 1280w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" loading="lazy" width="1024" height="768" src="https://www.doae.go.th/wp-content/uploads/2026/12/81256-1024x768-1.jpg" alt="" class="wp-image-35365" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/81256-1024x768-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/81256-300x225.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/81256-768x576.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/81256-683x512.jpg 683w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/81256.jpg 1477w" sizes="(max-width: 1024px) 100vw, 1024px">\n\nFavorite \n<img nopin=nopin alt=\'SOCIALICON\' title=\'SOCIALICON\' src=\'https://www.doae.go.th/wp-content/uploads/2024/06/plus_3_666aac2ff0ef3.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_custom_icon\' data-effect=\'\' /><img nopin=nopin alt=\'Facebook\' title=\'Facebook\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_fb.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon\' data-effect=\'\' /><img nopin=nopin alt=\'Twitter\' title=\'Twitter\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_twitter.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_twitter_icon\' data-effect=\'\' /><img nopin=nopin alt=\'Instagram\' title=\'Instagram\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_instagram.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_instagram_icon\' data-effect=\'\' />                \n                                        \n            \n                <img src="https://www.doae.go.th/wp-content/uploads/2023/03/image_720-300x300.png" width="160" height="160" alt="Avatar" class="avatar avatar-160 wp-user-avatar wp-user-avatar-160 photo avatar-default" />\n            \n            \n                \n                    สำนักพัฒนาการถ่ายทอดเทคโนโลยี',
        image: "assets/images/8a99ffe71057.jpg",
        gallery: [
          "https://www.doae.go.th/wp-content/uploads/2026/12/sand-cover2027-5-1024x512-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/S__3317809-1024x771-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/775260424_1359452749670380_3883367910492966698_n_0-1024x768-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/24588-1024x769-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/81256-1024x768-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2024/06/plus_3_666aac2ff0ef3.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_fb.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_twitter.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_instagram.png",
          "https://www.doae.go.th/wp-content/uploads/2023/03/image_720-300x300.png",
        ],
      },
    ],
    "feed?id=29c807e04dec2fd8": [
      {
        id: "29c807e04dec2fd8",
        url: "https://www.doae.go.th/%e0%b8%81%e0%b8%a3%e0%b8%a1%e0%b8%aa%e0%b9%88%e0%b8%87%e0%b9%80%e0%b8%aa%e0%b8%a3%e0%b8%b4%e0%b8%a1%e0%b8%81%e0%b8%b2%e0%b8%a3%e0%b9%80%e0%b8%81%e0%b8%a9%e0%b8%95%e0%b8%a3-%e0%b8%a2%e0%b8%81-6/",
        title:
          "กรมส่งเสริมการเกษตร ยกระดับเกษตรที่สูงแม่เหียะ ปั้น “Chiang Mai Agri Complex & Coffee Hub” ชูแนวคิด รัฐสร้างระบบ เกษตรกรสร้างธุรกิจ",
        text: '<img decoding="async" fetchpriority="high" width="1024" height="512" src="https://www.doae.go.th/wp-content/uploads/2026/12/RTP-Cover-1-1024x512-1.jpg" alt="" class="wp-image-35355" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/RTP-Cover-1-1024x512-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/RTP-Cover-1-300x150.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/RTP-Cover-1-768x384.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/RTP-Cover-1-1536x768.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/RTP-Cover-1.jpg 2000w" sizes="(max-width: 1024px) 100vw, 1024px">\nกรมส่งเสริมการเกษตร โดยสำนักงานส่งเสริมและพัฒนาการเกษตรที่ 6 จังหวัดเชียงใหม่ สำนักงานเกษตรจังหวัดเชียงใหม่ และศูนย์ส่งเสริมและพัฒนาอาชีพการเกษตร จังหวัดเชียงใหม่ (เกษตรที่สูง) ร่วมกับเทศบาลเมืองแม่เหียะ และเครือข่ายเกษตรกรคนรุ่นใหม่ (Young Smart Farmer : YSF) เดินหน้าขับเคลื่อนนโยบายกรมส่งเสริมการเกษตร ยกระดับศูนย์ปฏิบัติการสู่ “ศูนย์บริการและธุรกิจเกษตรกรครบวงจร” (Chiang Mai Agri Complex & Coffee Hub) เพื่อเป็นกลไกสำคัญในการสนับสนุนการประกอบธุรกิจของเกษตรกรตั้งแต่ต้นน้ำถึงปลายน้ำ\n<img decoding="async" width="1024" height="683" src="https://www.doae.go.th/wp-content/uploads/2026/12/S__7217157-1024x683-1.jpg" alt="" class="wp-image-35344" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/S__7217157-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__7217157-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__7217157-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__7217157-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__7217157-2048x1365.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\nนายกฤษ อุตตมะเวทิน อธิบดีกรมส่งเสริมการเกษตร เปิดเผยว่า นโยบายยกระดับศูนย์ปฏิบัติการทั่วประเทศ 50 แห่ง เป็นไปตามข้อสั่งการของนางสาวปิยะรัฐชย์ ติยะไพรัช รัฐมนตรีช่วยว่าการกระทรวงเกษตรและสหกรณ์ โดยให้กรมส่งเสริมการเกษตรปรับบทบาทและรูปแบบการให้บริการที่ตอบโจทย์การทำธุรกิจเกษตรสมัยใหม่ ครอบคลุมตั้งแต่การเข้าถึงปัจจัยการผลิต เทคโนโลยี เครื่องมือเครื่องจักร องค์ความรู้ การแปรรูป ไปจนถึงการเชื่อมโยงตลาด เพื่อให้เกษตรกรเข้ามาใช้บริการได้จริง จึงได้มีการประชุมหารือร่วมกันระหว่างหน่วยงานภาครัฐ ผู้แทนกลุ่มเกษตรกร YSF และเทศบาลเมืองแม่เหียะ เพื่อวางกรอบการพัฒนาพื้นที่ศูนย์ส่งเสริมและพัฒนาอาชีพการเกษตร จังหวัดเชียงใหม่ (เกษตรที่สูง) ตำบลแม่เหียะ อำเภอเมืองเชียงใหม่ จังหวัดเชียงใหม่ ซึ่งเป็นศูนย์กลางดูแลพื้นที่ส่งเสริมการเกษตรบนพื้นที่สูงครอบคลุม 10 ศูนย์ย่อย พื้นที่การเกษตรกว่า 69,893 ไร่ เกษตรกร 48,539 ราย ให้เกิดประโยชน์สูงสุดแก่ชุมชนและภาคการเกษตร\n\n<img decoding="async" width="1024" height="683" data-id="35347" src="https://www.doae.go.th/wp-content/uploads/2026/12/488A6836-1024x683-1.jpg" alt="" class="wp-image-35347" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/488A6836-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A6836-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A6836-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A6836-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A6836-2048x1365.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" loading="lazy" width="1024" height="683" data-id="35348" src="https://www.doae.go.th/wp-content/uploads/2026/12/488A6910-1024x683-1.jpg" alt="" class="wp-image-35348" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/488A6910-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A6910-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A6910-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A6910-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/488A6910-2048x1365.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" loading="lazy" width="1024" height="768" data-id="35346" src="https://www.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_E0B895E0B8B6E0B881E0B897E0B8B5E0B988E0B8AAE0B8B9E0B887E0B980E0B88AE0B8B5E0B8A2E0B887E0B983E0B8ABE0B8A1E0B988_261202_1-1024x768-1.jpg" alt="" class="wp-image-35346" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_E0B895E0B8B6E0B881E0B897E0B8B5E0B988E0B8AAE0B8B9E0B887E0B980E0B88AE0B8B5E0B8A2E0B887E0B983E0B8ABE0B8A1E0B988_261202_1-1024x768-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_ตึกที่สูงเชียงใหม่_261202_1-300x225.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_ตึกที่สูงเชียงใหม่_261202_1-768x576.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_ตึกที่สูงเชียงใหม่_261202_1-683x512.jpg 683w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_ตึกที่สูงเชียงใหม่_261202_1.jpg 1477w" sizes="(max-width: 1024px) 100vw, 1024px">\n\nจากการระดมความคิดเห็นร่วมกับเครือข่ายเกษตรกรและภาคีที่เกี่ยวข้อง ได้กำหนดแนวทางการพัฒนาพื้นที่ภายใต้ 3 องค์ประกอบหลัก ได้แก่\n\nศูนย์รวบรวมและจำหน่ายสินค้าเกษตร เป็นจุดรวบรวมผลผลิตคุณภาพและสินค้าของฝากจากเครือข่ายเกษตรกรโดยตรง อาทิ กลุ่ม YSF, Smart Farmer (SF), แปลงใหญ่, วิสาหกิจชุมชน และกลุ่มแม่บ้านเกษตรกร โดยเน้นการคัดเกรดผลผลิตให้ได้มาตรฐานพรีเมียมและเปิดรับสินค้าที่หลากหลาย\nศูนย์เพิ่มมูลค่าธุรกิจกาแฟ (Agri Complex & Coffee Hub) พัฒนาให้เป็นจุดรวบรวมและจำหน่ายกาแฟคุณภาพจากภาคเหนือ เปิดพื้นที่คาเฟ่ รวมถึงเชื่อมโยงธุรกิจกาแฟในรูปแบบรับจ้างผลิต (OEM)\nตลาดเกษตรกรเครือข่าย โดยจัดสรรพื้นที่ให้เกษตรกรนำผลผลิตมาจำหน่ายแก่ผู้บริโภคโดยตรง พร้อมเปิดพื้นที่ให้ประชาชนและชุมชนในพื้นที่เข้ามาใช้ประโยชน์ร่วมกัน\n\n<img decoding="async" loading="lazy" width="1024" height="683" src="https://www.doae.go.th/wp-content/uploads/2026/12/R6ON1454-1024x683-1.jpg" alt="" class="wp-image-35345" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/R6ON1454-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/R6ON1454-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/R6ON1454-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/R6ON1454-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/R6ON1454-2048x1365.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\nด้านนายวีรศักดิ์ บุญเชิญ รองอธิบดีกรมส่งเสริมการเกษตร กล่าวเพิ่มเติมว่า กรมส่งเสริมการเกษตร มุ่งขับเคลื่อนแนวทางดังกล่าวให้เกิดผลเป็นรูปธรรม จึงสร้างความร่วมมือกับภาคีเครือข่าย จัดทำแผนพัฒนาต่อเนื่องระยะ 4 ปี ภายใต้แนวคิด “รัฐสร้างระบบ เกษตรกรสร้างธุรกิจ” โดยมีกลไกคณะกรรมการบริหารจัดการพื้นที่ร่วมกัน และบูรณาการความร่วมมือกับเทศบาลเมืองแม่เหียะ สถาบันการศึกษา ผู้ประกอบการ และภาคเอกชน เพื่อดูแลด้านโครงสร้างพื้นฐาน เช่น ห้องเย็นรักษาคุณภาพผลผลิต และระบบพลังงานแสงอาทิตย์ ลดต้นทุนพลังงาน ดังนี้\n\nปีงบประมาณ 2570 พัฒนาตลาดเกษตรกรและตลาดชุมชนต้นแบบ (Market First) โดยใช้ศักยภาพและเครือข่ายที่มีอยู่ทดลองในรูปแบบธุรกิจและการบริหารจัดการร่วมก่อนการลงทุนขนาดใหญ่\nปีงบประมาณ 2571 ฟื้นฟูอาคารเดิมและลดข้อจำกัดด้านพื้นที่บริการ (Building Recovery & Showroom)พัฒนาเป็นพื้นที่โชว์รูมแสดงสินค้า แหล่งเรียนรู้การแปรรูป และยกระดับคุณภาพผลิตภัณฑ์\nปีงบประมาณ 2572 พัฒนาศูนย์บริการเฉพาะทางด้านกาแฟและการเพิ่มมูลค่าผลผลิต (Coffee Hub & Agri Product Development) สร้างความแตกต่างด้วยความเชี่ยวชาญ เชื่อมโยงการผลิตคุณภาพเข้าสู่ตลาดผู้บริโภค ร้านอาหาร โรงแรม และผู้ซื้อเชิงธุรกิจ (B2B)\nปีงบประมาณ 2573 พัฒนาระบบสนับสนุนธุรกิจเกษตรแบบเครือข่าย (Agri OEM Network) เพื่อเพิ่มขีดความสามารถในการแข่งขันให้เกษตรกรสามารถสร้างแบรนด์และแปรรูปสินค้าได้โดยไม่จำเป็นต้องลงทุนเครื่องจักรการผลิตเองทั้งหมดภายในศูนย์\n\n\n<img decoding="async" loading="lazy" width="1024" height="683" data-id="35349" src="https://www.doae.go.th/wp-content/uploads/2026/12/S__8126492-1024x683-1.jpg" alt="" class="wp-image-35349" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/S__8126492-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__8126492-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__8126492-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__8126492-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__8126492-2048x1365.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" loading="lazy" width="1024" height="683" data-id="35350" src="https://www.doae.go.th/wp-content/uploads/2026/12/S__8126503-1024x683-1.jpg" alt="" class="wp-image-35350" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/S__8126503-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__8126503-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__8126503-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__8126503-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__8126503-2048x1365.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" loading="lazy" width="1024" height="683" data-id="35351" src="https://www.doae.go.th/wp-content/uploads/2026/12/S__8405085-1024x683-1.jpg" alt="" class="wp-image-35351" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/S__8405085-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__8405085-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__8405085-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__8405085-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/S__8405085-2048x1365.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\n\n“ตลอดระยะเวลา 4 ปี ยังมีการดำเนินกิจกรรมสนับสนุนควบคู่กันไป ทั้งการเชื่อมโยงตลาดรูปแบบ Offline–Online การสร้างแบรนด์ร่วม (Co-Brand) การจับคู่ธุรกิจ (Business Matching) ตลอดจนการบริหารความเสี่ยงด้านสิทธิการใช้พื้นที่ มาตรฐานความปลอดภัย และระบบบริหารจัดการรายรับ-รายจ่ายอย่างโปร่งใส เพื่อสร้างความยั่งยืนและยกระดับรายได้ให้แก่เกษตรกรในพื้นที่จังหวัดเชียงใหม่และภาคเหนืออย่างแท้จริง” อธิบดีกรมส่งเสริมการเกษตร กล่าวทิ้งท้าย.-\n\n<img decoding="async" loading="lazy" width="1024" height="575" data-id="35353" src="https://www.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_E0B881E0B8B2E0B981E0B89F_261202_1-1024x575-1.jpg" alt="" class="wp-image-35353" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_E0B881E0B8B2E0B981E0B89F_261202_1-1024x575-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_กาแฟ_261202_1-300x168.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_กาแฟ_261202_1-768x431.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_กาแฟ_261202_1-1536x862.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_กาแฟ_261202_1-913x512.jpg 913w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_กาแฟ_261202_1.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" loading="lazy" width="768" height="1024" data-id="35352" src="https://www.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_E0B881E0B8B2E0B981E0B89F_261202_2-768x1024-1.jpg" alt="" class="wp-image-35352" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_E0B881E0B8B2E0B981E0B89F_261202_2-768x1024-1.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_กาแฟ_261202_2-225x300.jpg 225w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_กาแฟ_261202_2-384x512.jpg 384w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_กาแฟ_261202_2.jpg 1080w" sizes="(max-width: 768px) 100vw, 768px">\n\n\nFavorite \n<img nopin=nopin alt=\'SOCIALICON\' title=\'SOCIALICON\' src=\'https://www.doae.go.th/wp-content/uploads/2024/06/plus_3_666aac2ff0ef3.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_custom_icon\' data-effect=\'\' /><img nopin=nopin alt=\'Facebook\' title=\'Facebook\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_fb.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon\' data-effect=\'\' /><img nopin=nopin alt=\'Twitter\' title=\'Twitter\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_twitter.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_twitter_icon\' data-effect=\'\' /><img nopin=nopin alt=\'Instagram\' title=\'Instagram\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_instagram.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_instagram_icon\' data-effect=\'\' />                \n                                        \n            \n                <img src="https://www.doae.go.th/wp-content/uploads/2023/03/image_720-300x300.png" width="160" height="160" alt="Avatar" class="avatar avatar-160 wp-user-avatar wp-user-avatar-160 photo avatar-default" />\n            \n            \n                \n                    สำนักพัฒนาการถ่ายทอดเทคโนโลยี',
        image: "assets/images/ba5938a717f3.jpg",
        gallery: [
          "https://www.doae.go.th/wp-content/uploads/2026/12/RTP-Cover-1-1024x512-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/S__7217157-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/488A6836-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/488A6910-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_E0B895E0B8B6E0B881E0B897E0B8B5E0B988E0B8AAE0B8B9E0B887E0B980E0B88AE0B8B5E0B8A2E0B887E0B983E0B8ABE0B8A1E0B988_261202_1-1024x768-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/R6ON1454-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/S__8126492-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/S__8126503-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/S__8405085-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_E0B881E0B8B2E0B981E0B89F_261202_1-1024x575-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/LINE_ALBUM_E0B881E0B8B2E0B981E0B89F_261202_2-768x1024-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2024/06/plus_3_666aac2ff0ef3.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_fb.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_twitter.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_instagram.png",
          "https://www.doae.go.th/wp-content/uploads/2023/03/image_720-300x300.png",
        ],
      },
    ],
    "feed?id=41b2917829f8c570": [
      {
        id: "41b2917829f8c570",
        url: "https://www.doae.go.th/%e0%b8%81%e0%b8%a3%e0%b8%a1%e0%b8%aa%e0%b9%88%e0%b8%87%e0%b9%80%e0%b8%aa%e0%b8%a3%e0%b8%b4%e0%b8%a1%e0%b8%81%e0%b8%b2%e0%b8%a3%e0%b9%80%e0%b8%81%e0%b8%a9%e0%b8%95%e0%b8%a3-%e0%b9%80%e0%b8%95-28/",
        title:
          "กรมส่งเสริมการเกษตร เตือนระวัง “มะพร้าวหัวหงอก” ช่วงอากาศแห้งเปลี่ยนแปลงเร็ว แนะสำรวจสวนสม่ำเสมอ ป้องกันแมลงดำหนามทำลายผลผลิต",
        text: '<img decoding="async" fetchpriority="high" width="1024" height="512" src="https://www.doae.go.th/wp-content/uploads/2026/12/sand-cover2027-4-1024x512-1.jpg" alt="" class="wp-image-35330" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/sand-cover2027-4-1024x512-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/sand-cover2027-4-300x150.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/sand-cover2027-4-768x384.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/sand-cover2027-4-1536x768.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/sand-cover2027-4.jpg 2000w" sizes="(max-width: 1024px) 100vw, 1024px">\n\nจากสถานการณ์สภาพอากาศแปรปรวนและการเปลี่ยนแปลงของสภาพภูมิอากาศ ซึ่งส่งผลกระทบต่อภาคการเกษตร กรมส่งเสริมการเกษตรขานรับนโยบายของนางสาวปิยะรัฐชย์ ติยะไพรัช รัฐมนตรีช่วยว่าการกระทรวงเกษตรและสหกรณ์ ที่มอบหมายให้หน่วยงานในสังกัดเร่งสร้างการรับรู้และประชาสัมพันธ์ข้อมูลเตือนภัยด้านการเกษตร เพื่อให้เกษตรกรเตรียมความพร้อมรับมือกับสถานการณ์และลดความเสี่ยงจากการระบาดของศัตรูพืช โดยเฉพาะในสวนมะพร้าว ซึ่งเป็นพืชเศรษฐกิจสำคัญของประเทศ พร้อมเน้นย้ำให้เกษตรกรติดตามพยากรณ์อากาศและหมั่นสำรวจแปลงปลูกอย่างต่อเนื่อง\nนายกฤษ อุตตมะเวทิน อธิบดีกรมส่งเสริมการเกษตร กล่าวว่า กรมส่งเสริมการเกษตรดำเนินการตามนโยบายของรัฐมนตรีช่วยว่าการกระทรวงเกษตรและสหกรณ์ โดยเฝ้าระวังและแจ้งเตือนสถานการณ์ศัตรูพืชที่อาจส่งผลกระทบต่อผลผลิตทางการเกษตร สำหรับกรณี “มะพร้าวหัวหงอก” เป็นคำที่เกษตรกรใช้เรียกลักษณะของต้นมะพร้าวที่ถูกทำลายโดยศัตรูพืชสำคัญ คือ “แมลงดำหนามมะพร้าว” ซึ่งจากรายงานสถานการณ์การระบาดล่าสุดพบว่าอยู่ในระดับคงที่ อย่างไรก็ตาม แมลงดำหนามมะพร้าวมีแนวโน้มเพิ่มปริมาณและระบาดรุนแรงในช่วงสภาพอากาศแห้งแล้ง หรือช่วงที่สภาพอากาศเปลี่ยนแปลงอย่างรวดเร็ว ซึ่งเป็นปัจจัยเสี่ยงที่อาจทำให้สวนมะพร้าวได้รับความเสียหายมากขึ้น จึงขอให้เกษตรกรหมั่นสำรวจสวนมะพร้าวในช่วงปลายปีนี้อย่างน้อยสัปดาห์ละ 2 ครั้ง เพื่อให้สามารถตรวจพบและป้องกันกำจัดได้ตั้งแต่ระยะเริ่มต้น\nลักษณะการเข้าทำลาย ของแมลงดำหนามมะพร้าว ทั้งระยะหนอนและตัวเต็มวัย จะกัดกินใบอ่อน โดยเฉพาะบริเวณยอดที่ยังไม่คลี่ ส่งผลให้มะพร้าวชะงักการเจริญเติบโต หากถูกทำลายรุนแรง ใบจะค่อย ๆ แห้งเปลี่ยนเป็นสีน้ำตาลหรือสีขาวคล้ายหัวหงอก ซึ่งอาจส่งผลกระทบต่อการเจริญเติบโตและผลผลิตของมะพร้าว\n<img decoding="async" width="1024" height="768" src="https://www.doae.go.th/wp-content/uploads/2026/12/E0B984E0B882E0B988E0B981E0B8A1E0B8A5E0B887E0B894E0B8B3E0B8ABE0B899E0B8B2E0B8A1E0B8A1E0B8B0E0B89EE0B8A3E0B989E0B8B2E0B8A7-1024x768-1.jpg" alt="" class="wp-image-35331" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/E0B984E0B882E0B988E0B981E0B8A1E0B8A5E0B887E0B894E0B8B3E0B8ABE0B899E0B8B2E0B8A1E0B8A1E0B8B0E0B89EE0B8A3E0B989E0B8B2E0B8A7-1024x768-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/ไข่แมลงดำหนามมะพร้าว-300x225.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/ไข่แมลงดำหนามมะพร้าว-768x576.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/ไข่แมลงดำหนามมะพร้าว-1536x1152.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/ไข่แมลงดำหนามมะพร้าว-2048x1536.jpg 2048w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/ไข่แมลงดำหนามมะพร้าว-683x512.jpg 683w" sizes="(max-width: 1024px) 100vw, 1024px">OLYMPUS DIGITAL CAMERA\n<img decoding="async" width="1024" height="768" src="https://www.doae.go.th/wp-content/uploads/2026/12/E0B894E0B8B1E0B881E0B981E0B894E0B989E0B981E0B8A1E0B8A5E0B887E0B894E0B8B3E0B8ABE0B899E0B8B2E0B8A1E0B8A1E0B8B0E0B89EE0B8A3E0B989E0B8B2E0B8A7-1024x768-1.jpg" alt="" class="wp-image-35332" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/E0B894E0B8B1E0B881E0B981E0B894E0B989E0B981E0B8A1E0B8A5E0B887E0B894E0B8B3E0B8ABE0B899E0B8B2E0B8A1E0B8A1E0B8B0E0B89EE0B8A3E0B989E0B8B2E0B8A7-1024x768-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/ดักแด้แมลงดำหนามมะพร้าว-300x225.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/ดักแด้แมลงดำหนามมะพร้าว-768x576.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/ดักแด้แมลงดำหนามมะพร้าว-1536x1152.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/ดักแด้แมลงดำหนามมะพร้าว-2048x1536.jpg 2048w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/ดักแด้แมลงดำหนามมะพร้าว-683x512.jpg 683w" sizes="(max-width: 1024px) 100vw, 1024px">OLYMPUS DIGITAL CAMERA\n<img decoding="async" loading="lazy" width="440" height="294" src="https://www.doae.go.th/wp-content/uploads/2026/12/E0B888E0B8B2E0B881.E0B881E0B8A7E0B881.jpg" alt="" class="wp-image-35333" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/E0B888E0B8B2E0B881.E0B881E0B8A7E0B881.jpg 440w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/จาก.กวก-300x200.jpg 300w" sizes="(max-width: 440px) 100vw, 440px">\nแนวทางการป้องกันกำจัด กรณีมะพร้าวต้นเตี้ยที่พบการเข้าทำลาย ให้ตัดส่วนยอดที่พบไข่ ตัวหนอน และตัวเต็มวัยไปทำลายทิ้ง และห้ามเคลื่อนย้ายต้นมะพร้าวจากพื้นที่ที่มีการระบาดไปยังพื้นที่ที่ยังไม่มีการระบาด ส่วนมะพร้าวต้นสูง สามารถใช้เชื้อราเขียวเมตาไรเซียม อัตรา 250 กรัมต่อน้ำ 20 ลิตร ผสมสารจับใบ ฉีดพ่นบริเวณยอดให้เชื้อราสัมผัสกับตัวแมลงดำหนามมะพร้าว หรือปล่อยแมลงหางหนีบเพื่อกินไข่ หนอน และดักแด้ของแมลงดำหนามมะพร้าว อัตรา 200 ตัวต่อไร่\nนอกจากนี้ สามารถใช้แตนเบียนซึ่งเป็นศัตรูธรรมชาติในการควบคุมแมลงดำหนามมะพร้าว ได้แก่ แตนเบียนอะซิโคเดส ฮิสไพนารัม (Asecodes hispinarum) สำหรับควบคุมหนอนแมลงดำหนามมะพร้าว อัตรา 5–10 มัมมี่ต่อไร่ปล่อยซ้ำ 3–5 ครั้ง เว้นระยะห่าง 7–10 วัน และแตนเบียนเตตระสติคัส บรอนทิสปี้ (Tetrastichus brontispae) สำหรับควบคุมดักแด้แมลงดำหนามมะพร้าว ในอัตราและระยะเวลาการปล่อยเช่นเดียวกัน ทั้งนี้ เกษตรกรสามารถสมัครเป็นสมาชิกศูนย์จัดการศัตรูพืชชุมชน (ศจช.) ใกล้บ้านได้โดยไม่มีค่าใช้จ่าย เพื่อร่วมผลิตและนำชีวภัณฑ์และศัตรูธรรมชาติไปใช้ควบคุมศัตรูพืชในแปลงปลูก รวมทั้งได้ร่วมกิจกรรมการอบรมเสริมสร้างความรู้ด้านการจัดการศัตรูมะพร้าว\nสำหรับกรณีที่พบการระบาดรุนแรง สามารถใช้สารเคมีป้องกันกำจัดศัตรูพืชตามคำแนะนำอย่างถูกต้องและเหมาะสม โดยเลือกใช้สารชนิดใดชนิดหนึ่ง ได้แก่ สารกลุ่ม 4 อิมิดาโคลพริด 70% WG อัตรา 4 กรัมต่อต้น ละลายน้ำ 1 ลิตร หรือไทอะมีทอกแซม 25% WG อัตรา 4 กรัมต่อต้น หรือไดโนทีฟูแรน 10% WP อัตรา 10 กรัมต่อต้น โดยราดบริเวณยอดและรอบคอมะพร้าว อีกทางเลือกหนึ่งคือ คาร์แทปไฮโดรคลอไรด์ 4% GR อัตรา 30 กรัมต่อต้น ใส่ถุงเหน็บไว้บริเวณยอดมะพร้าว ซึ่งช่วยป้องกันกำจัดแมลงดำหนามมะพร้าวได้นานประมาณ 1 เดือน โดยต้องปฏิบัติตามคำแนะนำบนฉลากอย่างเคร่งครัด\nทั้งนี้ กรมส่งเสริมการเกษตรขอให้เกษตรกรติดตามสถานการณ์ศัตรูพืชและสภาพอากาศอย่างใกล้ชิด หมั่นสำรวจแปลงปลูกอย่างสม่ำเสมอ หากพบการระบาดหรือมีข้อสงสัยเกี่ยวกับการป้องกันกำจัด สามารถขอคำแนะนำเพิ่มเติมได้ที่สำนักงานเกษตรจังหวัด หรือสำนักงานเกษตรอำเภอใกล้บ้าน.-\n<img decoding="async" loading="lazy" width="768" height="1024" src="https://www.doae.go.th/wp-content/uploads/2026/12/E0B981E0B8A1E0B8A5E0B887E0B894E0B8B3E0B8ABE0B899E0B8B2E0B8A1E0B897E0B8B3E0B8A5E0B8B2E0B8A2E0B8A1E0B8B0E0B89EE0B8A3E0B989E0B8B2E0B8A7-768x1024-1.jpg" alt="" class="wp-image-35335" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/E0B981E0B8A1E0B8A5E0B887E0B894E0B8B3E0B8ABE0B899E0B8B2E0B8A1E0B897E0B8B3E0B8A5E0B8B2E0B8A2E0B8A1E0B8B0E0B89EE0B8A3E0B989E0B8B2E0B8A7-768x1024-1.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/แมลงดำหนามทำลายมะพร้าว-225x300.jpg 225w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/แมลงดำหนามทำลายมะพร้าว-1152x1536.jpg 1152w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/แมลงดำหนามทำลายมะพร้าว-384x512.jpg 384w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/แมลงดำหนามทำลายมะพร้าว.jpg 1200w" sizes="(max-width: 768px) 100vw, 768px">\n<img decoding="async" loading="lazy" width="1024" height="768" src="https://www.doae.go.th/wp-content/uploads/2026/12/E0B8ADE0B8B0E0B88BE0B8B4E0B982E0B884E0B980E0B894E0B8AA-1024x768-1.jpg" alt="" class="wp-image-35336" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/E0B8ADE0B8B0E0B88BE0B8B4E0B982E0B884E0B980E0B894E0B8AA-1024x768-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/อะซิโคเดส-300x225.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/อะซิโคเดส-768x576.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/อะซิโคเดส-1536x1152.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/อะซิโคเดส-2048x1536.jpg 2048w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/อะซิโคเดส-683x512.jpg 683w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" loading="lazy" width="768" height="1024" src="https://www.doae.go.th/wp-content/uploads/2026/12/E0B8A2E0B8ADE0B894E0B8A1E0B8B0E0B89EE0B8A3E0B989E0B8B2E0B8A7E0B896E0B8B9E0B881E0B981E0B8A1E0B8A5E0B887E0B894E0B8B3E0B8ABE0B899E0B8B2E0B8A1E0B897E0B8B3E0B8A5E0B8B2E0B8A21-768x1024-1.jpg" alt="" class="wp-image-35337" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/E0B8A2E0B8ADE0B894E0B8A1E0B8B0E0B89EE0B8A3E0B989E0B8B2E0B8A7E0B896E0B8B9E0B881E0B981E0B8A1E0B8A5E0B887E0B894E0B8B3E0B8ABE0B899E0B8B2E0B8A1E0B897E0B8B3E0B8A5E0B8B2E0B8A21-768x1024-1.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/ยอดมะพร้าวถูกแมลงดำหนามทำลาย1-225x300.jpg 225w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/ยอดมะพร้าวถูกแมลงดำหนามทำลาย1-384x512.jpg 384w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/ยอดมะพร้าวถูกแมลงดำหนามทำลาย1.jpg 1108w" sizes="(max-width: 768px) 100vw, 768px">\n<img decoding="async" loading="lazy" width="562" height="409" src="https://www.doae.go.th/wp-content/uploads/2026/12/E0B895E0B989E0B899E0B8A1E0B8B0E0B89EE0B8A3E0B989E0B8B2E0B8A7E0B896E0B8B9E0B881E0B981E0B8A1E0B8A5E0B887E0B894E0B8B3E0B8ABE0B899E0B8B2E0B8A1E0B897E0B8B3E0B8A5E0B8B2E0B8A2.jpg" alt="" class="wp-image-35334" srcset="https://www.doae.go.th/wp-content/uploads/2026/12/E0B895E0B989E0B899E0B8A1E0B8B0E0B89EE0B8A3E0B989E0B8B2E0B8A7E0B896E0B8B9E0B881E0B981E0B8A1E0B8A5E0B887E0B894E0B8B3E0B8ABE0B899E0B8B2E0B8A1E0B897E0B8B3E0B8A5E0B8B2E0B8A2.jpg 562w, https://doaenews.doae.go.th/wp-content/uploads/2026/12/ต้นมะพร้าวถูกแมลงดำหนามทำลาย-300x218.jpg 300w" sizes="(max-width: 562px) 100vw, 562px">\n\nFavorite \n<img nopin=nopin alt=\'SOCIALICON\' title=\'SOCIALICON\' src=\'https://www.doae.go.th/wp-content/uploads/2024/06/plus_3_666aac2ff0ef3.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_custom_icon\' data-effect=\'\' /><img nopin=nopin alt=\'Facebook\' title=\'Facebook\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_fb.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon\' data-effect=\'\' /><img nopin=nopin alt=\'Twitter\' title=\'Twitter\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_twitter.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_twitter_icon\' data-effect=\'\' /><img nopin=nopin alt=\'Instagram\' title=\'Instagram\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_instagram.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_instagram_icon\' data-effect=\'\' />                \n                                        \n            \n                <img src="https://www.doae.go.th/wp-content/uploads/2023/03/image_720-300x300.png" width="160" height="160" alt="Avatar" class="avatar avatar-160 wp-user-avatar wp-user-avatar-160 photo avatar-default" />\n            \n            \n                \n                    สำนักพัฒนาการถ่ายทอดเทคโนโลยี',
        image: "assets/images/e60586fa4279.jpg",
        gallery: [
          "https://www.doae.go.th/wp-content/uploads/2026/12/sand-cover2027-4-1024x512-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/E0B984E0B882E0B988E0B981E0B8A1E0B8A5E0B887E0B894E0B8B3E0B8ABE0B899E0B8B2E0B8A1E0B8A1E0B8B0E0B89EE0B8A3E0B989E0B8B2E0B8A7-1024x768-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/E0B894E0B8B1E0B881E0B981E0B894E0B989E0B981E0B8A1E0B8A5E0B887E0B894E0B8B3E0B8ABE0B899E0B8B2E0B8A1E0B8A1E0B8B0E0B89EE0B8A3E0B989E0B8B2E0B8A7-1024x768-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/E0B888E0B8B2E0B881.E0B881E0B8A7E0B881.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/E0B981E0B8A1E0B8A5E0B887E0B894E0B8B3E0B8ABE0B899E0B8B2E0B8A1E0B897E0B8B3E0B8A5E0B8B2E0B8A2E0B8A1E0B8B0E0B89EE0B8A3E0B989E0B8B2E0B8A7-768x1024-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/E0B8ADE0B8B0E0B88BE0B8B4E0B982E0B884E0B980E0B894E0B8AA-1024x768-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/E0B8A2E0B8ADE0B894E0B8A1E0B8B0E0B89EE0B8A3E0B989E0B8B2E0B8A7E0B896E0B8B9E0B881E0B981E0B8A1E0B8A5E0B887E0B894E0B8B3E0B8ABE0B899E0B8B2E0B8A1E0B897E0B8B3E0B8A5E0B8B2E0B8A21-768x1024-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/12/E0B895E0B989E0B899E0B8A1E0B8B0E0B89EE0B8A3E0B989E0B8B2E0B8A7E0B896E0B8B9E0B881E0B981E0B8A1E0B8A5E0B887E0B894E0B8B3E0B8ABE0B899E0B8B2E0B8A1E0B897E0B8B3E0B8A5E0B8B2E0B8A2.jpg",
          "https://www.doae.go.th/wp-content/uploads/2024/06/plus_3_666aac2ff0ef3.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_fb.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_twitter.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_instagram.png",
          "https://www.doae.go.th/wp-content/uploads/2023/03/image_720-300x300.png",
        ],
      },
    ],
    "feed?id=eaddfd0ec0a27b6c": [
      {
        id: "eaddfd0ec0a27b6c",
        url: "https://www.doae.go.th/%e0%b8%81%e0%b8%a3%e0%b8%a1%e0%b8%aa%e0%b9%88%e0%b8%87%e0%b9%80%e0%b8%aa%e0%b8%a3%e0%b8%b4%e0%b8%a1%e0%b8%81%e0%b8%b2%e0%b8%a3%e0%b9%80%e0%b8%81%e0%b8%a9%e0%b8%95%e0%b8%a3-%e0%b8%9e%e0%b8%a5%e0%b8%b4/",
        title:
          "กรมส่งเสริมการเกษตร พลิกโฉม “ศูนย์ฯ กระบี่” สู่ Krabi Agri-innotech and Tourism Complex ยกระดับศูนย์กลางธุรกิจเกษตร และท่องเที่ยวเชิงเกษตรครบวงจร สร้างมูลค่าเพิ่มให้เกษตรกร",
        text: '<img decoding="async" fetchpriority="high" width="1024" height="512" src="https://www.doae.go.th/wp-content/uploads/2026/11/RTP-Cover-8-1024x512-1.jpg" alt="" class="wp-image-35307" srcset="https://www.doae.go.th/wp-content/uploads/2026/11/RTP-Cover-8-1024x512-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/RTP-Cover-8-300x150.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/RTP-Cover-8-768x384.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/RTP-Cover-8-1536x768.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/RTP-Cover-8.jpg 2000w" sizes="(max-width: 1024px) 100vw, 1024px">\nกรมส่งเสริมการเกษตร เดินหน้ายกระดับศูนย์ส่งเสริมและพัฒนาอาชีพการเกษตรจังหวัดกระบี่ สู่ “Krabi Agri-innotech and Tourism Complex” หรือ Agri Complex จังหวัดกระบี่ ภายใต้แนวคิดศูนย์กลางเกษตรครบวงจรและจุดหมายปลายทางการท่องเที่ยวเชิงเกษตรมูลค่าสูง เชื่อมโยงนวัตกรรม ธุรกิจ และอัตลักษณ์ท้องถิ่น เพื่อบูรณาการภาคการเกษตรตั้งแต่ต้นน้ำ กลางน้ำ ถึงปลายน้ำ เพิ่มขีดความสามารถในการแข่งขัน สร้างโอกาสทางธุรกิจ และยกระดับรายได้ให้แก่เกษตรกรและชุมชนในพื้นที่อย่างยั่งยืน\n<img decoding="async" width="1024" height="683" src="https://www.doae.go.th/wp-content/uploads/2026/11/S__1297408002-1024x683-1.jpg" alt="" class="wp-image-35310" srcset="https://www.doae.go.th/wp-content/uploads/2026/11/S__1297408002-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1297408002-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1297408002-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1297408002.jpg 1080w" sizes="(max-width: 1024px) 100vw, 1024px">\nนายกฤษ อุตตมะเวทิน อธิบดีกรมส่งเสริมการเกษตร เปิดเผยว่า การพัฒนา Krabi Agri-innotech and Tourism Complex เป็นไปตามข้อสั่งการของนางสาวปิยะรัฐชย์ ติยะไพรัช รัฐมนตรีช่วยว่าการกระทรวงเกษตรและสหกรณ์ โดยศูนย์ฯ ตั้งอยู่บนพื้นที่กว่า 481 ไร่ 3 งาน 12 ตารางวา ณ ตำบลเขาคราม อำเภอเมือง จังหวัดกระบี่ มีศักยภาพและความเชี่ยวชาญด้านไม้ผล ไม้ดอกไม้ประดับ รวมถึงเป็นแหล่งเรียนรู้ด้านสมุนไพร กาแฟ ปาล์มน้ำมัน ยางพารา และการขยายเมล็ดพันธุ์ผัก เพื่อสนับสนุนเกษตรกรในพื้นที่ 5 จังหวัดภาคใต้ ได้แก่ กระบี่ ภูเก็ต พังงา พัทลุง และตรัง\n<img decoding="async" width="683" height="1024" src="https://www.doae.go.th/wp-content/uploads/2026/11/S__1296973831-1-683x1024-1.jpg" alt="" class="wp-image-35311" srcset="https://www.doae.go.th/wp-content/uploads/2026/11/S__1296973831-1-683x1024-1.jpg 683w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973831-1-200x300.jpg 200w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973831-1-768x1152.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973831-1-1024x1536.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973831-1-1365x2048.jpg 1365w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973831-1-341x512.jpg 341w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973831-1.jpg 1672w" sizes="(max-width: 683px) 100vw, 683px">\nการพัฒนาศูนย์ฯ จะมุ่งเชื่อมโยงห่วงโซ่คุณค่าภาคการเกษตรใน 3 มิติ ได้แก่\n\nต้นน้ำ – การผลิต (Smart Farm Showcase) มุ่งพัฒนาการผลิตสินค้าเกษตรคุณภาพ โดยเชื่อมโยงเครือข่ายฟาร์มระหว่างศูนย์ฯ เกษตรกรรุ่นใหม่ (YSF/SF) กลุ่มเกษตรแปลงใหญ่ และวิสาหกิจชุมชน เพื่อแลกเปลี่ยนองค์ความรู้และพัฒนารูปแบบการผลิตที่มีประสิทธิภาพ\nกลางน้ำ – การพัฒนาและถ่ายทอดเทคโนโลยี (Agri Business Sandbox) ใช้พื้นที่ศูนย์ฯ เป็นฐานเรียนรู้ พัฒนา และทดสอบเทคโนโลยีการเกษตร ผ่านแปลงเรียนรู้ไม้ผลอัตลักษณ์ 7 จังหวัดภาคใต้ อาทิ ทุเรียน มังคุด ลองกอง และกล้วย แปลงไม้ดอกไม้ประดับ เช่น หน้าวัว ดาหลา สับปะรดสี ฟิโลเดนดรอน และกล้วยไม้รองเท้านารี รวมถึงแปลงพืชสมุนไพร กาแฟ ปาล์มน้ำมัน ยางพารา โรงเรือนแคคตัส อุทยานบัว และการเลี้ยงผึ้งชันโรง เพื่อเป็นแหล่งรวบรวมและถ่ายทอดองค์ความรู้ด้านการเกษตรที่หลากหลาย\nปลายน้ำ – การสร้างผู้ประกอบการธุรกิจเกษตร (Agripreneur) มุ่งเชื่อมโยงผลผลิตและผลิตภัณฑ์เกษตรสู่ตลาด พร้อมต่อยอดสู่การท่องเที่ยวเชิงเกษตร เพื่อสร้างโอกาสทางธุรกิจ เพิ่มมูลค่าสินค้า และกระจายรายได้สู่เกษตรกรและชุมชน\n\n<img decoding="async" loading="lazy" width="683" height="1024" src="https://www.doae.go.th/wp-content/uploads/2026/11/S__1296973832-683x1024-1.jpg" alt="" class="wp-image-35309" srcset="https://www.doae.go.th/wp-content/uploads/2026/11/S__1296973832-683x1024-1.jpg 683w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973832-200x300.jpg 200w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973832-768x1152.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973832-1024x1536.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973832-1365x2048.jpg 1365w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973832-341x512.jpg 341w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973832.jpg 1672w" sizes="(max-width: 683px) 100vw, 683px">\nด้านนายรพีทัศน์ อุ่นจิตตพันธ์ รองอธิบดีกรมส่งเสริมการเกษตร กล่าวเพิ่มเติมว่า การพัฒนาศูนย์ฯ สู่การเป็นแหล่งเรียนรู้และจุดหมายปลายทางการท่องเที่ยวเชิงเกษตรครบวงจร แบ่งการดำเนินงานเป็น 2 ระยะ ได้แก่\nระยะแรก พัฒนาเป็นศูนย์เรียนรู้และแหล่งบริการครบวงจร โดยจัดตั้งศูนย์กลางถ่ายทอดความรู้และจัดกิจกรรม Workshop ด้านไม้ผล ไม้ดอกไม้ประดับ สมุนไพร และกาแฟ พร้อมเปิดพื้นที่จำหน่ายสินค้าและผลิตภัณฑ์คุณภาพจากเครือข่ายเกษตรกรรุ่นใหม่ วิสาหกิจชุมชน กลุ่มเกษตรแปลงใหญ่ และผลผลิตของศูนย์ฯ อาทิ ดอกดาหลา ดอกหน้าวัว สับปะรดสี และกล้าพันธุ์ไม้ผล รวมถึงส่งเสริมการเปิดร้านกาแฟขนาดเล็กโดยเครือข่าย YSF/SF จัดกิจกรรมเรียนรู้ตามฐานต่าง ๆ และพัฒนาจุดเช็กอินภายในแปลงไม้ดอกไม้ประดับและโรงเรือนแคคตัส นอกจากนี้ ยังมีบริการที่พักและห้องประชุม รองรับผู้เข้ารับการอบรมได้สูงสุด 200 คน และเรือนนอนรองรับได้ 100 คน\nระยะที่สอง เชื่อมโยงสู่การท่องเที่ยวเชิงเกษตรและสร้างมูลค่าเพิ่ม โดยประสานความร่วมมือกับการท่องเที่ยวแห่งประเทศไทย (ททท.) พัฒนาเส้นทางท่องเที่ยวเชิงเกษตรที่เป็นมิตรกับสิ่งแวดล้อม เช่น กิจกรรมปั่นจักรยานชมสวน การใช้ศูนย์ฯ เป็นจุดเริ่มต้นของกิจกรรมการแข่งขันและกิจกรรมท่องเที่ยวต่าง ๆ ควบคู่กับการจัดแพ็กเกจ Workshop พร้อมที่พัก รวมถึงพัฒนาร้านกาแฟ “Horti Café” เพื่อรองรับนักท่องเที่ยวและเพิ่มกิจกรรมทางเศรษฐกิจภายในพื้นที่\n\n<img decoding="async" loading="lazy" width="1024" height="683" data-id="35313" src="https://www.doae.go.th/wp-content/uploads/2026/11/S__1296973834_0-1024x683-1.jpg" alt="" class="wp-image-35313" srcset="https://www.doae.go.th/wp-content/uploads/2026/11/S__1296973834_0-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973834_0-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973834_0-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973834_0-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973834_0-2048x1365.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" loading="lazy" width="1024" height="683" data-id="35312" src="https://www.doae.go.th/wp-content/uploads/2026/11/S__1296973835_0-1024x683-1.jpg" alt="" class="wp-image-35312" srcset="https://www.doae.go.th/wp-content/uploads/2026/11/S__1296973835_0-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973835_0-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973835_0-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973835_0-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973835_0-2048x1365.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\n\n“การยกระดับ Krabi Agri-innotech and Tourism Complex ไม่ใช่เพียงการปรับปรุงพื้นที่หรือพัฒนาแหล่งเรียนรู้เท่านั้น แต่เป็นการต่อยอดศักยภาพของศูนย์ฯ ให้เป็นพื้นที่เชื่อมโยงการผลิต เทคโนโลยี นวัตกรรม ธุรกิจการค้า และการท่องเที่ยวเข้าด้วยกัน พร้อมแก้ไขข้อจำกัดเดิม ทั้งการปรับปรุงอาคารบริการนักท่องเที่ยวและอาคารวิถีไทย การพัฒนาระบบน้ำ ตลอดจนการยกระดับสายพันธุ์ไม้ดอกไม้ประดับและไม้ผล เพื่อสร้างต้นแบบศูนย์กลางเกษตรครบวงจรที่สามารถสร้างโอกาสทางอาชีพ เพิ่มมูลค่าผลผลิต และสร้างรายได้ที่มั่นคงให้แก่เกษตรกรและชุมชนในพื้นที่ รวมถึงเป็นกลไกสำคัญในการพัฒนาเศรษฐกิจภาคการเกษตรของภูมิภาคต่อไป” อธิบดีกรมส่งเสริมการเกษตร” กล่าวทิ้งท้าย.-\n\n<img decoding="async" loading="lazy" width="1024" height="683" data-id="35314" src="https://www.doae.go.th/wp-content/uploads/2026/11/S__1296973845_0-1024x683-1.jpg" alt="" class="wp-image-35314" srcset="https://www.doae.go.th/wp-content/uploads/2026/11/S__1296973845_0-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973845_0-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973845_0-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973845_0-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973845_0-2048x1365.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" loading="lazy" width="1024" height="683" data-id="35316" src="https://www.doae.go.th/wp-content/uploads/2026/11/S__1296973846_0-1024x683-1.jpg" alt="" class="wp-image-35316" srcset="https://www.doae.go.th/wp-content/uploads/2026/11/S__1296973846_0-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973846_0-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973846_0-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973846_0-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973846_0-2048x1365.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" loading="lazy" width="1024" height="683" data-id="35315" src="https://www.doae.go.th/wp-content/uploads/2026/11/S__1296973847_0-1024x683-1.jpg" alt="" class="wp-image-35315" srcset="https://www.doae.go.th/wp-content/uploads/2026/11/S__1296973847_0-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973847_0-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973847_0-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973847_0-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__1296973847_0-2048x1365.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\n\n\nFavorite \n<img nopin=nopin alt=\'SOCIALICON\' title=\'SOCIALICON\' src=\'https://www.doae.go.th/wp-content/uploads/2024/06/plus_3_666aac2ff0ef3.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_custom_icon\' data-effect=\'\' /><img nopin=nopin alt=\'Facebook\' title=\'Facebook\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_fb.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon\' data-effect=\'\' /><img nopin=nopin alt=\'Twitter\' title=\'Twitter\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_twitter.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_twitter_icon\' data-effect=\'\' /><img nopin=nopin alt=\'Instagram\' title=\'Instagram\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_instagram.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_instagram_icon\' data-effect=\'\' />                \n                                        \n            \n                <img src="https://www.doae.go.th/wp-content/uploads/2023/03/image_720-300x300.png" width="160" height="160" alt="Avatar" class="avatar avatar-160 wp-user-avatar wp-user-avatar-160 photo avatar-default" />\n            \n            \n                \n                    สำนักพัฒนาการถ่ายทอดเทคโนโลยี',
        image: "assets/images/9fa650784399.jpg",
        gallery: [
          "https://www.doae.go.th/wp-content/uploads/2026/11/RTP-Cover-8-1024x512-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/S__1297408002-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/S__1296973831-1-683x1024-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/S__1296973832-683x1024-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/S__1296973834_0-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/S__1296973835_0-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/S__1296973845_0-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/S__1296973846_0-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/S__1296973847_0-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2024/06/plus_3_666aac2ff0ef3.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_fb.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_twitter.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_instagram.png",
          "https://www.doae.go.th/wp-content/uploads/2023/03/image_720-300x300.png",
        ],
      },
    ],
    "feed?id=af09c834aa88890f": [
      {
        id: "af09c834aa88890f",
        url: "https://www.doae.go.th/%e0%b8%82%e0%b8%b2%e0%b8%99%e0%b8%a3%e0%b8%b1%e0%b8%9a-%e0%b8%a3%e0%b8%a1%e0%b8%a7-%e0%b8%aa%e0%b8%b8%e0%b8%a3%e0%b8%b4%e0%b8%a2%e0%b8%b0-%e0%b8%ad%e0%b8%98%e0%b8%b4%e0%b8%9a/",
        title:
          "ขานรับ “รมว.สุริยะ” อธิบดีกฤษ พร้อมลุย “มิสเตอร์ลำไย”เกาะติดสถานการณ์ เร่งกระจายผลผลิต เพิ่มช่องทางตลาดเตรียมประชุม Fruit Board วางมาตรการรับมือลำไยยั่งยืน",
        text: '<img decoding="async" fetchpriority="high" width="1024" height="512" src="https://www.doae.go.th/wp-content/uploads/2026/11/E38090_EFBD83EFBD8FEFBD96EFBD85EFBD92E38080EFBCAEEFBD95EFBD9AEFBD9AEFBD89EFBD85E38091-6-1024x512-1.jpg" alt="" class="wp-image-35289" srcset="https://www.doae.go.th/wp-content/uploads/2026/11/E38090_EFBD83EFBD8FEFBD96EFBD85EFBD92E38080EFBCAEEFBD95EFBD9AEFBD9AEFBD89EFBD85E38091-6-1024x512-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/【_ｃｏｖｅｒ　Ｎｕｚｚｉｅ】-6-300x150.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/【_ｃｏｖｅｒ　Ｎｕｚｚｉｅ】-6-768x384.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/【_ｃｏｖｅｒ　Ｎｕｚｚｉｅ】-6-1536x768.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/【_ｃｏｖｅｒ　Ｎｕｚｚｉｅ】-6.jpg 2000w" sizes="(max-width: 1024px) 100vw, 1024px">\nกรมส่งเสริมการเกษตรติดตามสถานการณ์ราคาลำไยในพื้นที่จังหวัดเชียงใหม่ ลำพูน และจันทบุรี อย่างใกล้ชิด หลังเกษตรกรผู้ปลูกลำไยนอกฤดูและผู้ผลิตลำไยภาคตะวันออกได้รับผลกระทบจากการปรับมาตรการตรวจสอบสารตกค้างของประเทศจีน ประกอบกับภาวะเศรษฐกิจและกำลังซื้อที่ชะลอตัว ส่งผลให้ผู้ประกอบการบางส่วนชะลอหรือหยุดรับซื้อ ขณะที่ผลผลิตยังทยอยออกสู่ตลาดอย่างต่อเนื่อง กรมส่งเสริมการเกษตรจึงเร่งประสานหน่วยงานที่เกี่ยวข้องเพื่อกระจายผลผลิต เพิ่มช่องทางการจำหน่าย และบรรเทาความเดือดร้อนของเกษตรกร\n\n<img decoding="async" width="1024" height="683" data-id="35290" src="https://www.doae.go.th/wp-content/uploads/2026/11/925457855_1665627151923730_1224783982582961012_n-1024x683-1.jpg" alt="" class="wp-image-35290" srcset="https://www.doae.go.th/wp-content/uploads/2026/11/925457855_1665627151923730_1224783982582961012_n-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/925457855_1665627151923730_1224783982582961012_n-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/925457855_1665627151923730_1224783982582961012_n-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/925457855_1665627151923730_1224783982582961012_n-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/925457855_1665627151923730_1224783982582961012_n.jpg 1566w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" width="1024" height="683" data-id="35291" src="https://www.doae.go.th/wp-content/uploads/2026/11/488A1754-1024x683-1.jpg" alt="" class="wp-image-35291" srcset="https://www.doae.go.th/wp-content/uploads/2026/11/488A1754-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/488A1754-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/488A1754-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/488A1754-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/488A1754-2048x1365.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\n\nนายกฤษ อุตตมะเวทิน อธิบดีกรมส่งเสริมการเกษตร เปิดเผยว่า ตามข้อสั่งการและความห่วงใยของนายสุริยะ จึงรุ่งเรืองกิจ รัฐมนตรีว่าการกระทรวงเกษตรและสหกรณ์ ที่มอบหมายให้ตนรับหน้าที่ “มิสเตอร์ลำไย” เพื่อกำกับติดตามสถานการณ์และเร่งบริหารจัดการผลผลิตลำไยนอกฤดูที่กำลังจะออกสู่ตลาดในช่วงเดือนธันวาคม 2569 ถึงมกราคม 2570 โดยได้เตรียมเร่งดำเนินการประชุมคณะกรรมการพัฒนาและบริหารจัดการผลไม้ (Fruit Board) เพื่อหารือและกำหนดมาตรการรองรับสถานการณ์อย่างเร่งด่วน ครอบคลุมการบริหารจัดการผลผลิต การกระจายสินค้า การเพิ่มช่องทางการตลาด และการประสานความร่วมมือกับภาคส่วนที่เกี่ยวข้อง\nสำหรับสถานการณ์ลำไยนอกฤดู ปี 2569 ต่อเนื่องถึงต้นปี 2570 คาดว่าจะมีผลผลิตรวม 670,840 ตัน แบ่งเป็นภาคเหนือ (เชียงใหม่ ลำพูน และตาก) จำนวน 276,698 ตัน และภาคตะวันออก (จันทบุรี และสระแก้ว) จำนวน 394,142 ตัน โดยเก็บเกี่ยวแล้ว 186,137 ตัน คงเหลือผลผลิตรอการเก็บเกี่ยว 484,703 ตัน แบ่งเป็นภาคเหนือ 205,961 ตัน และภาคตะวันออก 278,742 ตัน ทั้งนี้ ผลผลิตส่วนใหญ่จะออกสู่ตลาดในช่วงเดือนธันวาคม 2569 จำนวน 174,935 ตัน และเดือนมกราคม 2570 จำนวน 208,266 ตัน\n\n<img decoding="async" loading="lazy" width="1024" height="683" data-id="35293" src="https://www.doae.go.th/wp-content/uploads/2026/11/839439-1024x683-1.jpg" alt="" class="wp-image-35293" srcset="https://www.doae.go.th/wp-content/uploads/2026/11/839439-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/839439-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/839439-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/839439-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/839439.jpg 1567w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" loading="lazy" width="1024" height="683" data-id="35294" src="https://www.doae.go.th/wp-content/uploads/2026/11/839565-1024x683-1.jpg" alt="" class="wp-image-35294" srcset="https://www.doae.go.th/wp-content/uploads/2026/11/839565-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/839565-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/839565-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/839565.jpg 1440w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" loading="lazy" width="1024" height="683" data-id="35292" src="https://www.doae.go.th/wp-content/uploads/2026/11/677297097_1336961518539810_1192430509227414108_n-1-1024x683-1.jpg" alt="" class="wp-image-35292" srcset="https://www.doae.go.th/wp-content/uploads/2026/11/677297097_1336961518539810_1192430509227414108_n-1-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/677297097_1336961518539810_1192430509227414108_n-1-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/677297097_1336961518539810_1192430509227414108_n-1-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/677297097_1336961518539810_1192430509227414108_n-1-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/677297097_1336961518539810_1192430509227414108_n-1.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\n\nทั้งนี้ กระทรวงเกษตรและสหกรณ์ได้สั่งการให้สำนักงานเกษตรจังหวัดในพื้นที่ปลูกลำไยติดตามสถานการณ์อย่างใกล้ชิด พร้อมลงพื้นที่สร้างความเข้าใจและชี้แจงข้อมูลแก่เกษตรกร เพื่อให้รับทราบข้อเท็จจริงและสามารถวางแผนการจำหน่ายผลผลิตได้อย่างเหมาะสม ขณะเดียวกัน จังหวัดเชียงใหม่ ลำพูน และจันทบุรี ได้ประสานสำนักงานพาณิชย์จังหวัดเพื่อกำหนดแนวทางช่วยเหลือเกษตรกร โดยจังหวัดจันทบุรีดำเนินการกระจายผลผลิตผ่านโครงการไทยช่วยไทย และโครงการธงฟ้าลดค่าครองชีพในพื้นที่กรุงเทพมหานคร ส่วนจังหวัดเชียงใหม่และลำพูนสนับสนุนบรรจุภัณฑ์แก่เกษตรกร เพื่อเพิ่มช่องทางการจำหน่ายและกระจายผลผลิตออกจากแหล่งผลิตสู่ผู้บริโภคให้มากขึ้น\nอธิบดีกรมส่งเสริมการเกษตร กล่าวเพิ่มเติมว่า แนวโน้มราคาลำไยยังคงมีความท้าทายจากปริมาณผลผลิตที่ทยอยออกสู่ตลาด ประกอบกับข้อจำกัดด้านการส่งออก ซึ่งคาดว่าผลกระทบจะต่อเนื่องไปจนสิ้นสุดฤดูกาลผลิต โดยปัจจัยสำคัญที่จะช่วยคลี่คลายสถานการณ์ ได้แก่ ความสามารถในการกระจายผลผลิต การเพิ่มช่องทางการตลาด และความต้องการซื้อจากตลาดส่งออก โดยเฉพาะประเทศจีนซึ่งเป็นตลาดสำคัญของลำไยไทย\n\n<img decoding="async" loading="lazy" width="1024" height="683" data-id="35295" src="https://www.doae.go.th/wp-content/uploads/2026/11/R6ON2118-1024x683-1.jpg" alt="" class="wp-image-35295" srcset="https://www.doae.go.th/wp-content/uploads/2026/11/R6ON2118-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/R6ON2118-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/R6ON2118-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/R6ON2118-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/R6ON2118-2048x1365.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" loading="lazy" width="1024" height="683" data-id="35296" src="https://www.doae.go.th/wp-content/uploads/2026/11/R6ON2155-1024x683-1.jpg" alt="" class="wp-image-35296" srcset="https://www.doae.go.th/wp-content/uploads/2026/11/R6ON2155-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/R6ON2155-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/R6ON2155-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/R6ON2155-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/R6ON2155-2048x1365.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\n\nกรมส่งเสริมการเกษตรจะติดตามสถานการณ์ผลผลิตและราคาอย่างต่อเนื่อง พร้อมบูรณาการความร่วมมือกับหน่วยงานที่เกี่ยวข้อง เพื่อบริหารจัดการผลผลิตให้สอดคล้องกับความต้องการของตลาด เพิ่มโอกาสในการจำหน่าย และลดผลกระทบต่อเกษตรกรผู้ปลูกลำไยให้ได้มากที่สุด .-\n\nFavorite \n<img nopin=nopin alt=\'SOCIALICON\' title=\'SOCIALICON\' src=\'https://www.doae.go.th/wp-content/uploads/2024/06/plus_3_666aac2ff0ef3.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_custom_icon\' data-effect=\'\' /><img nopin=nopin alt=\'Facebook\' title=\'Facebook\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_fb.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon\' data-effect=\'\' /><img nopin=nopin alt=\'Twitter\' title=\'Twitter\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_twitter.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_twitter_icon\' data-effect=\'\' /><img nopin=nopin alt=\'Instagram\' title=\'Instagram\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_instagram.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_instagram_icon\' data-effect=\'\' />                \n                                        \n            \n                <img src="https://www.doae.go.th/wp-content/uploads/2023/03/image_720-300x300.png" width="160" height="160" alt="Avatar" class="avatar avatar-160 wp-user-avatar wp-user-avatar-160 photo avatar-default" />\n            \n            \n                \n                    สำนักพัฒนาการถ่ายทอดเทคโนโลยี',
        image: "assets/images/c9de815c8f55.jpg",
        gallery: [
          "https://www.doae.go.th/wp-content/uploads/2026/11/E38090_EFBD83EFBD8FEFBD96EFBD85EFBD92E38080EFBCAEEFBD95EFBD9AEFBD9AEFBD89EFBD85E38091-6-1024x512-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/925457855_1665627151923730_1224783982582961012_n-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/488A1754-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/839439-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/839565-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/677297097_1336961518539810_1192430509227414108_n-1-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/R6ON2118-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/R6ON2155-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2024/06/plus_3_666aac2ff0ef3.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_fb.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_twitter.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_instagram.png",
          "https://www.doae.go.th/wp-content/uploads/2023/03/image_720-300x300.png",
        ],
      },
    ],
    "feed?id=ed9572bbd22b3135": [
      {
        id: "ed9572bbd22b3135",
        url: "https://www.doae.go.th/%e0%b8%81%e0%b8%a3%e0%b8%a1%e0%b8%aa%e0%b9%88%e0%b8%87%e0%b9%80%e0%b8%aa%e0%b8%a3%e0%b8%b4%e0%b8%a1%e0%b8%81%e0%b8%b2%e0%b8%a3%e0%b9%80%e0%b8%81%e0%b8%a9%e0%b8%95%e0%b8%a3-%e0%b8%9c%e0%b8%99-5/",
        title:
          "กรมส่งเสริมการเกษตร ผนึกกำลังภาคีเครือข่าย เดินหน้าโครงการ “ที่ว่าง สร้างค่า” พลิกฟื้นที่รกร้าง 24 แปลง กว่า 278 ไร่ รอบ กทม. และปริมณฑล สู่เกษตรนวัตกรรมใหม่ สร้างรายได้และเพิ่มมูลค่าการใช้ที่ดิน",
        text: '<img decoding="async" fetchpriority="high" width="1024" height="512" src="https://www.doae.go.th/wp-content/uploads/2026/11/RTP-Cover-7-1024x512-1.jpg" alt="" class="wp-image-35281" srcset="https://www.doae.go.th/wp-content/uploads/2026/11/RTP-Cover-7-1024x512-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/RTP-Cover-7-300x150.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/RTP-Cover-7-768x384.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/RTP-Cover-7-1536x768.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/RTP-Cover-7.jpg 2000w" sizes="(max-width: 1024px) 100vw, 1024px">\nกรมส่งเสริมการเกษตร บูรณาการความร่วมมือหน่วยงานในสังกัดกระทรวงเกษตรและสหกรณ์ ภาคีเครือข่ายเกษตรกรรุ่นใหม่ และสถาบันการศึกษา เดินหน้าขับเคลื่อนพัฒนาพื้นที่การเกษตรนวัตกรรมและเกษตรกรรุ่นใหม่ในเขตเมืองและพื้นที่ต่อเนื่อง “ที่ว่าง สร้างค่า” ปักหมุดลงพื้นที่สำรวจและพัฒนาแปลงทดสอบรวม 24 แปลง ครอบคลุมพื้นที่กว่า 278 ไร่ ในพื้นที่กรุงเทพมหานครและ 5 จังหวัดปริมณฑล มุ่งเปลี่ยนพื้นที่รกร้างว่างเปล่าให้เป็นแหล่งผลิตอาหารปลอดภัย ลดภาระภาษีที่ดินด้วยนวัตกรรมเกษตรแม่นยำ การจับคู่หุ้นส่วนบริหารจัดการแปลงกับเกษตรกรรุ่นใหม่และผู้ให้บริการทางการเกษตร พร้อมเชื่อมโยงตลาดสมัยใหม่สร้างรายได้อย่างยั่งยืน\n<img decoding="async" width="1024" height="683" src="https://www.doae.go.th/wp-content/uploads/2026/11/S__2736147-1-1024x683-1.jpg" alt="" class="wp-image-35273" srcset="https://www.doae.go.th/wp-content/uploads/2026/11/S__2736147-1-1024x683-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__2736147-1-300x200.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__2736147-1-768x512.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__2736147-1-1536x1024.jpg 1536w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/S__2736147-1-2048x1365.jpg 2048w" sizes="(max-width: 1024px) 100vw, 1024px">\nนายกฤษ อุตตมะเวทิน อธิบดีกรมส่งเสริมการเกษตร เปิดเผยว่า จากการลงพื้นที่สำรวจและติดตามความก้าวหน้าการดำเนินงานอย่างต่อเนื่องในพื้นที่ 6 จังหวัด ได้แก่ กรุงเทพมหานคร นนทบุรี ปทุมธานี สมุทรปราการ นครปฐม และสมุทรสาคร พบว่าพื้นที่ส่วนใหญ่เคยถูกปล่อยทิ้งรกร้างนาน 1–10 ปี กรมส่งเสริมการเกษตร โดยสำนักงานเกษตรพื้นที่กรุงเทพมหานคร และสำนักงานเกษตรจังหวัดทั้ง 5 แห่ง จึงได้ทำหน้าที่เป็น “โซ่ข้อกลาง” บูรณาการร่วมกับหน่วยงานวิชาการเฉพาะทาง อาทิ กรมวิชาการเกษตร กรมประมง กรมปศุสัตว์ กรมการข้าว กรมชลประทาน และกรมพัฒนาที่ดิน เพื่อสำรวจออกแบบ วางแผนการผลิตที่สอดคล้องกับศักยภาพของแต่ละพื้นที่ ควบคู่กับการส่งต่อองค์ความรู้และนวัตกรรมสมัยใหม่ให้เกษตรกรนำไปประยุกต์ใช้จริง\nสำหรับการยกระดับแปลงทดสอบทั้ง 24 แปลง ได้มุ่งเน้นการนำนวัตกรรมและเทคโนโลยีเกษตรอัจฉริยะ (Smart Farming) เข้ามาช่วยลดต้นทุน เพิ่มประสิทธิภาพการผลิต และยกระดับมาตรฐานสินค้าเกษตรปลอดภัย (GAP) แบ่งตามความโดดเด่นใน 4 ด้านหลัก ได้แก่\n\nด้านพืช ใช้ระบบน้ำอัจฉริยะ (IoT) สั่งการผ่านแอปพลิเคชันและตั้งเวลาอัตโนมัติ การใช้สารชีวภัณฑ์และปุ๋ยชีวภาพทดแทนสารเคมี รวมถึงเทคนิคการบังคับออกดอกนอกฤดู เพื่อสร้างมูลค่าเพิ่มให้แก่พืชผักปลอดภัย สมุนไพร กล้วยหอม ฝรั่งคุณภาพ และมะนาววงบ่อ\nด้านประมง นำพลังงานสะอาดอย่างระบบโซลาร์เซลล์ (Solar Cell) มาใช้ในการสูบน้ำและเครื่องตีน้ำ ใช้จุลินทรีย์ (ปม.1) บำบัดคุณภาพน้ำในร่องสวนและบ่อเลี้ยง รวมถึงพัฒนาเทคโนโลยีการเพาะเลี้ยงหอยแมลงภู่แบบแขวนในบ่อดิน และการเลี้ยงสัตว์น้ำผสมผสานครบวงจร\nด้านปศุสัตว์ ยกระดับฟาร์มไก่ไข่ ไก่พื้นเมือง เป็ดไข่ และแพะนม ด้วยระบบเซนเซอร์ตรวจวัดอุณหภูมิและความชื้น กล่องควบคุมอัจฉริยะ (Smart Control Box) ระบบให้อาหารและน้ำอัตโนมัติ ตลอดจนนำระบบดิจิทัล (ERP/CRM) มาช่วยบริหารจัดการฟาร์มและฐานข้อมูลลูกค้า\nด้านข้าว ส่งเสริมการใช้จุลินทรีย์ย่อยสลายตอซังและปุ๋ยชีวภาพ PGPR เพื่อลดต้นทุนการผลิต มุ่งสู่การผลิตข้าวอินทรีย์และข้าวพันธุ์ดีตามความต้องการเฉพาะของตลาด เช่น ข้าว กข43 สำหรับส่งโรงพยาบาล\n\n\n<img decoding="async" width="1024" height="768" data-id="35274" src="https://www.doae.go.th/wp-content/uploads/2026/11/399721-1024x768-1.jpg" alt="" class="wp-image-35274" srcset="https://www.doae.go.th/wp-content/uploads/2026/11/399721-1024x768-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/399721-300x225.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/399721-768x576.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/399721-683x512.jpg 683w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/399721.jpg 1477w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" loading="lazy" width="1024" height="768" data-id="35275" src="https://www.doae.go.th/wp-content/uploads/2026/11/399747-1024x768-1.jpg" alt="" class="wp-image-35275" srcset="https://www.doae.go.th/wp-content/uploads/2026/11/399747-1024x768-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/399747-300x225.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/399747-768x576.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/399747-683x512.jpg 683w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/399747.jpg 1477w" sizes="(max-width: 1024px) 100vw, 1024px">\n\nนายกฤษ กล่าวเพิ่มเติมว่า นอกจากการพัฒนาศักยภาพการผลิตของพื้นที่ว่างเปล่าแล้ว ยังให้ความสำคัญกับแนวทาง “ตลาดนำ นวัตกรรมเสริม เพิ่มรายได้” โดยได้ประสานเชื่อมโยงผลผลิตจากแปลงทดสอบเข้าสู่ช่องทางการตลาดที่หลากหลาย ทั้งตลาดค้าส่งขนาดใหญ่ ทั้งตลาดไท ตลาดสี่มุมเมือง ตลาดคลองเตย รวมทั้งตลาดชุมชน ตลาดเกษตรกร ร้านค้า Modern Trade โรงพยาบาล และช่องทางออนไลน์ พร้อมผลักดันให้แปลงทดสอบเหล่านี้เป็นศูนย์เรียนรู้เกษตรในเมือง และแหล่งท่องเที่ยวเชิงเกษตร เพื่อเป็นต้นแบบให้คนเมืองที่สนใจได้เข้ามาศึกษาดูงานและต่อยอดเป็นอาชีพในอนาคต\n“ในระยะต่อไป กรมส่งเสริมการเกษตรและหน่วยงานภาคีเครือข่ายจะเร่งขยายผลองค์ความรู้จากแปลงต้นแบบทั้ง 24 แปลง โดยรับสมัครพื้นที่ว่าง รกร้างและพื้นที่เกษตรที่ใช้ประโยชน์ไม่เต็มประสิทธิภาพในพื้นที่นำร่องกรุงเทพและปริมณฑล มีหน่วยงานวิชาการร่วมให้คำแนะนำระบบบริหารจัดการแปลง การจับคู่หุ้นส่วนการพัฒนาแปลงกับเกษตรกรรุ่นใหม่และผู้ให้บริการทางการเกษตร เพื่อสร้างความมั่นใจในการลงทุนของเจ้าของที่ดิน อันเป็นการสร้างความมั่นคงทางอาหารและยกระดับเศรษฐกิจฐานรากในเขตเมืองและปริมณฑลให้เติบโตอย่างเข้มแข็งและยั่งยืนต่อไป” นายกฤษ กล่าว.-\n\n<img decoding="async" loading="lazy" width="1024" height="768" data-id="35278" src="https://www.doae.go.th/wp-content/uploads/2026/11/399745-1024x768-1.jpg" alt="" class="wp-image-35278" srcset="https://www.doae.go.th/wp-content/uploads/2026/11/399745-1024x768-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/399745-300x225.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/399745-768x576.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/399745-683x512.jpg 683w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/399745.jpg 1477w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" loading="lazy" width="1024" height="768" data-id="35279" src="https://www.doae.go.th/wp-content/uploads/2026/11/399744-1024x768-1.jpg" alt="" class="wp-image-35279" srcset="https://www.doae.go.th/wp-content/uploads/2026/11/399744-1024x768-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/399744-300x225.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/399744-768x576.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/399744-683x512.jpg 683w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/399744.jpg 1477w" sizes="(max-width: 1024px) 100vw, 1024px">\n<img decoding="async" loading="lazy" width="1024" height="768" data-id="35276" src="https://www.doae.go.th/wp-content/uploads/2026/11/399740-1024x768-1.jpg" alt="" class="wp-image-35276" srcset="https://www.doae.go.th/wp-content/uploads/2026/11/399740-1024x768-1.jpg 1024w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/399740-300x225.jpg 300w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/399740-768x576.jpg 768w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/399740-683x512.jpg 683w, https://doaenews.doae.go.th/wp-content/uploads/2026/11/399740.jpg 1477w" sizes="(max-width: 1024px) 100vw, 1024px">\n\n\nFavorite \n<img nopin=nopin alt=\'SOCIALICON\' title=\'SOCIALICON\' src=\'https://www.doae.go.th/wp-content/uploads/2024/06/plus_3_666aac2ff0ef3.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_custom_icon\' data-effect=\'\' /><img nopin=nopin alt=\'Facebook\' title=\'Facebook\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_fb.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon\' data-effect=\'\' /><img nopin=nopin alt=\'Twitter\' title=\'Twitter\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_twitter.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_twitter_icon\' data-effect=\'\' /><img nopin=nopin alt=\'Instagram\' title=\'Instagram\' src=\'https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_instagram.png\' height=\'40\' width=\'40\' class=\'sfcm sfsi_premium_wicon sfsi_premium_instagram_icon\' data-effect=\'\' />                \n                                        \n            \n                <img src="https://www.doae.go.th/wp-content/uploads/2023/03/image_720-300x300.png" width="160" height="160" alt="Avatar" class="avatar avatar-160 wp-user-avatar wp-user-avatar-160 photo avatar-default" />\n            \n            \n                \n                    สำนักพัฒนาการถ่ายทอดเทคโนโลยี',
        image: "assets/images/b1c4f200448b.jpg",
        gallery: [
          "https://www.doae.go.th/wp-content/uploads/2026/11/RTP-Cover-7-1024x512-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/S__2736147-1-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/399721-1024x768-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/399747-1024x768-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/399745-1024x768-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/399744-1024x768-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/399740-1024x768-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2024/06/plus_3_666aac2ff0ef3.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_fb.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_twitter.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_instagram.png",
          "https://www.doae.go.th/wp-content/uploads/2023/03/image_720-300x300.png",
        ],
      },
    ],
    "feed?id=759e49788f84c60d": [
      {
        id: "759e49788f84c60d",
        url: "https://www.doae.go.th/%e0%b8%81%e0%b8%a3%e0%b8%a1%e0%b8%aa%e0%b9%88%e0%b8%87%e0%b9%80%e0%b8%aa%e0%b8%a3%e0%b8%b4%e0%b8%a1%e0%b8%81%e0%b8%b2%e0%b8%a3%e0%b9%80%e0%b8%81%e0%b8%a9%e0%b8%95%e0%b8%a3-%e0%b8%a2%e0%b8%81-5/",
        title:
          "กรมส่งเสริมการเกษตร ยกระดับมาตรฐานประกวดกล้วยไม้พืชสวนโลก อุดรฯ 2569 นำดิจิทัล-AI เสริมความโปร่งใสแม่นยำ ชูเกษตรกรทั่วไทยส่งผลงานประชันกว่า 1,500 ชิ้น",
        text: "กรมส่งเสริมการเกษตร โชว์ความสำเร็จการนำระบบสารสนเทศและปัญญาประดิษฐ์ (AI) มาใช้บริหารจัดการประกวดกล้วยไม้ระดับนานาชาติ ในงานมหกรรมพืชสวนโลก จังหวัดอุดรธานี พ.ศ. 2569 เผยยอดเกษตรกรทั่วประเทศส่งผลงานเข้าร่วมประชันกว่า 1,541 ชิ้น ยกระดับความโปร่งใสและแม่นยำตลอดกระบวนการตัดสิน พร้อมเปิดให้ประชาชนเข้าชมความงดงามได้ถึง 25 พฤศจิกายนนี้\n\nนายกฤษ อุตตมะเวทิน อธิบดีกรมส่งเสริมการเกษตร เปิดเผยถึงความสำเร็จในการนำเทคโนโลยีดิจิทัลและปัญญาประดิษฐ์ (AI) มาประยุกต์ใช้ในการบริหารจัดการ การประกวดกล้วยไม้และสวนกล้วยไม้ ครั้งที่ 2 ภายในงานมหกรรมพืชสวนโลก จังหวัดอุดรธานี พ.ศ. 2569 (Udon Thani Expo 2026) ณ อาคารเรือนกระจก โดยมุ่งยกระดับการทำงานสู่รูปแบบดิจิทัลเต็มรูปแบบตั้งแต่ต้นน้ำถึงปลายน้ำ เพื่อสร้างความเชื่อมั่นด้านความโปร่งใส รวดเร็ว และแม่นยำตามมาตรฐานสากล ซึ่งการจัดประกวดระดับนานาชาติที่มีการส่งเข้าประกวดจำนวนมาก จำเป็นต้องอาศัยระบบบริหารจัดการข้อมูลที่มีประสิทธิภาพสูง กรมส่งเสริมการเกษตรจึงได้ออกแบบกระบวนการทำงาน (Workflow) และพัฒนาระบบสารสนเทศกลางผ่านแพลตฟอร์ม contest.udonthaniexpo2026.com เพื่อลดความผิดพลาดและเพิ่มความคล่องตัว โดยมีนวัตกรรมสำคัญ 4 ด้าน ได้แก่\n\nระบบรับสมัครและบริหารจัดการแบบ Real-time โดยเปิดรับสมัครออนไลน์ควบคู่กับระบบลงทะเบียนหน้างาน (Check-in) และออกป้ายแท็ก (Tag) ประจำชิ้นประกวดอย่างเป็นระบบ ทำให้สามารถติดตามสถานะสิ่งประกวดและแสดงผลภาพรวมได้แบบเรียลไทม์\nเชื่อมโยงฐานข้อมูลชื่อวิทยาศาสตร์ผ่าน API บูรณาการระบบตรวจสอบความถูกต้องของชื่อวิทยาศาสตร์และสายพันธุ์กล้วยไม้ โดยเชื่อมต่อ API เข้ากับฐานข้อมูลทะเบียนกล้วยไม้ ช่วยคัดกรองและยืนยันความถูกต้องทางพฤกษศาสตร์ก่อนเข้าสู่กระบวนการตัดสิน\nระบบจับคู่ชุดแข่งขันและลงคะแนนดิจิทัล จัดระเบียบสิ่งประกวดเข้าสู่ชุดการแข่งขัน (Contest) อย่างเป็นหมวดหมู่ พร้อมระบบบันทึกคะแนนคุณภาพ (เหรียญทอง เงิน และทองแดง) ช่วยให้คณะกรรมการปฏิบัติงานได้อย่างสะดวกรวดเร็วและสามารถตรวจสอบย้อนกลับได้ทุกขั้นตอน\nนำ AI ตรวจสอบอัตลักษณ์ต้นไม้ที่ได้รับรางวัล เพิ่มความรัดกุมในขั้นตอนสุดท้าย ด้วยการนำเทคโนโลยี AI มาวิเคราะห์ภาพถ่ายของกล้วยไม้ที่ชนะการประกวด เพื่อตรวจสอบความสอดคล้องของข้อมูลสายพันธุ์กับชิ้นงานจริง ใช้เป็นหลักฐานยืนยันประกอบการสรุปผลและคำนวณเงินรางวัลอย่างโปร่งใส\n\n\n\n\n\nสำหรับภาพรวมการตัดสินระหว่างวันที่ 18–19 พฤศจิกายน ที่ผ่านมา พบว่าได้รับความสนใจจากเกษตรกรและผู้เพาะเลี้ยงกล้วยไม้ทั่วประเทศอย่างคึกคัก โดยมีข้อมูลสถิติจากระบบสารสนเทศกลาง (ณ วันที่ 19 พฤศจิกายน 2569) ยอดการส่งประกวดทั้งหมด 1,541 ชิ้น จาก 23 สวน ใน 12 จังหวัดทั่วประเทศ มีการตรวจสอบชื่อวิทยาศาสตร์และยืนยันความถูกต้อง 1,532 ชิ้น คิดเป็น 99.4% ของยอดส่งทั้งหมด สำหรับการลงทะเบียนหน้างาน (Check-in) นำส่งเข้าพื้นที่ประกวดจริง 1,422 ชิ้น คิดเป็น 92.3% ของยอดส่งทั้งหมด และมีการจัดชุดแข่งขันและให้คะแนนรวม 1,535 ชิ้น แบ่งเป็น 173 ชุดการประกวด\n\n\n\n\nนายกฤษ กล่าวเพิ่มเติมว่า ความสำเร็จของการนำเทคโนโลยีดิจิทัลและ AI มาใช้ในครั้งนี้ ไม่เพียงช่วยให้การบริหารจัดการประกวดที่มีปริมาณงานจำนวนมากสำเร็จลุล่วงอย่างราบรื่นภายในระยะเวลาเพียง 2 วัน แต่ยังเป็นการวางรากฐานข้อมูลดิจิทัลด้านพฤกษศาสตร์และไม้ดอกไม้ประดับของประเทศไทยให้ก้าวสู่ระดับสากลอย่างยั่งยืน\n“กรมส่งเสริมการเกษตร ขอเชิญชวนเกษตรกร นักวิชาการ และประชาชนผู้สนใจ ร่วมสัมผัสความตระการตาของกล้วยไม้นานาพันธุ์ที่ผ่านการคัดสรรและตัดสินรางวัล รวมถึงกล้วยไม้ไทยและสายพันธุ์หายากได้ตั้งแต่วันนี้ ถึงวันที่ 25 พฤศจิกายน 2569 ณ อาคารเรือนกระจก งานมหกรรมพืชสวนโลก จังหวัดอุดรธานี” นายกฤษ กล่าว.-\n\n\n\n\n\n\n\nFavorite \n                \n                                        \n            \n                \n            \n            \n                \n                    สำนักพัฒนาการถ่ายทอดเทคโนโลยี",
        image: "assets/images/7df2224dbc00.jpg",
        gallery: [
          "https://www.doae.go.th/wp-content/uploads/2026/11/RTP-Cover-5-1024x512-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/906013706_1521341856768441_6425156182036606954_n-1024x683-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/699300-1024x712-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/699301-1024x712-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/699152-1024x768-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/911566843_1134387765968215_8876381979250824052_n-1024x577-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/912575990_122189613314609337_6651564548751313708_n-1024x768-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/915607227_122189613248609337_238804314049198155_n-1024x768-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/915015282_122189613074609337_3232881567059020225_n-1024x768-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2026/11/916332401_122189613200609337_2512994303496184300_n-1024x768-1.jpg",
          "https://www.doae.go.th/wp-content/uploads/2024/06/plus_3_666aac2ff0ef3.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_fb.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_twitter.png",
          "https://www.doae.go.th/wp-content/plugins/Ultimate-Premium-Plugin/images/icons_theme/default/default_instagram.png",
          "https://www.doae.go.th/wp-content/uploads/2023/03/image_720-300x300.png",
        ],
      },
    ],
  };
}
````

## /shared/js/data/coupons.js

````javascript
import { app } from "../context.js";

export function register() {}

export function initializeOffers() {
  app.offers = [
    {
      name: "ส่วนลดข้าวหอมมะลิ",
      discount: "10%",
      discountType: "percent",
      discountValue: 10,
      minimumOrderTotal: 500,
      eligibleKeywords: ["ข้าว", "ธัญพืช", "เมล็ดพันธุ์"],
    },
    {
      name: "คูปองผักสดประจำวัน",
      discount: "฿50",
      discountType: "amount",
      discountValue: 50,
      minimumOrderTotal: 300,
      eligibleKeywords: ["ผัก", "ผลไม้", "สมุนไพร"],
    },
    {
      name: "ลดเครื่องมือเกษตร",
      discount: "15%",
      discountType: "percent",
      discountValue: 15,
      minimumOrderTotal: 800,
      eligibleKeywords: ["เครื่องมือ", "อุปกรณ์", "เกษตร"],
    },
    {
      name: "อาหารสัตว์คุ้มกว่า",
      discount: "฿30",
      discountType: "amount",
      discountValue: 30,
      minimumOrderTotal: 400,
      eligibleKeywords: ["อาหารสัตว์", "สัตว์", "ฟาร์ม"],
    },
  ];
}

export function initializeDailyRewards() {
  app.dailyRewards = [
    [10, 100],
    [10, 100],
    [30, 0],
    [20, 200],
    [20, 200],
    [30, 300],
    [50, 500],
  ].map(([discountValue, minimumOrderTotal], i) => ({
    name: "เช็กอินวันที่ " + (i + 1),
    discount: i === 2 ? "ส่งฟรี" : "฿" + discountValue,
    discountValue,
    minimumOrderTotal,
    eligibleKeywords: [],
  }));
}
````

## /shared/js/data/reviews.js

````javascript
import { app } from "../context.js";

export function register() {}

export function initializeExampleShopReviews() {
  app.exampleShopReviews = [
    {
      name: "สมชาย ก.",
      rating: 5,
      text: "แพ็กสินค้ามาเรียบร้อย ได้รับครบตามที่สั่ง ร้านตอบคำถามเรื่องสินค้าได้ชัดเจน",
    },
    { name: "วิไล พ.", rating: 5, text: "สินค้าตรงตามรายละเอียด จัดส่งตามกำหนด ใช้งานได้ดี" },
    {
      name: "ณัฐพล ส.",
      rating: 4,
      text: "สินค้าอยู่ในสภาพดี กล่องมีรอยเล็กน้อยแต่สินค้าด้านในไม่มีปัญหา",
    },
    { name: "สุภา ม.", rating: 5, text: "สั่งซื้อสะดวก มีแจ้งสถานะการจัดส่ง จะกลับมาอุดหนุนอีก" },
  ];
}
````

## /shared/js/events.js

````javascript
import { app } from "./context.js";

export function register() {}

export function installInteractions1() {
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-catalog-page]");
    if (!button) return;
    app.catalogPage = Number(button.dataset.catalogPage);
    if (document.querySelector("#workspace .product-results")) {
      app.render();
      document.querySelector("#workspace .result-count")?.scrollIntoView({ block: "start" });
    } else {
      app.showPreview(/^cat[1-4]$/.test(app.route) ? app.route.slice(3) : null);
      app.previewList.scrollIntoView({ block: "start" });
    }
  });
}

export function installInteractions2() {
  document.addEventListener("input", app.filterOrders);
}

export function installInteractions3() {
  document.addEventListener("click", async (e) => {
    const t = e.target.closest("[data-track]");
    if (t) {
      const list = t.closest(".km-record").querySelector("ol");
      list.hidden = !list.hidden;
      t.setAttribute("aria-expanded", String(!list.hidden));
    }
  });
}

export function installInteractions4() {
  if (history.state?.page !== app.currentPath()) app.markPage();
}

export function initializeOnRouteChange() {
  app.onRouteChange = (event) => {
    const from = new URL(event.oldURL).hash.slice(1) || "top";
    const to = app.currentPath();
    if (history.state?.page !== to) app.markPage(from);
    if (!app.s.user && !app.authRoutes.includes(to) && to !== "policy") {
      app.pendingCart = null;
      app.back = "";
    }
    app.transitionPage();
  };
}

export function installInteractions6() {
  document.addEventListener("click", (e) => {
    const anchor = e.target.closest("a[data-route]");
    if (!anchor || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.defaultPrevented) return;
    const dest = anchor.dataset.route;
    if (app.authRoutes.includes(app.route) && app.authRoutes.includes(dest)) {
      e.preventDefault();
      app.replacePage(dest);
    } else if (app.route === "addresses" && dest.startsWith("addresses/")) {
      e.preventDefault();
      app.replacePage(dest);
    }
  });
}

export function installInteractions7() {
  document.addEventListener("input", ({ target }) => {
    if (app.route === "product" && target.name === "q" && target.validity.valid && target.value)
      app.navigation.replaceState({ ...history.state, quantity: target.value }, "");
    if (app.route === "orders" && ["orderFilter", "orderQuery"].includes(target.id)) {
      const filters = {
        query: app.main.querySelector("#orderQuery").value,
        stage: app.main.querySelector("#orderFilter").value,
      };
      app.navigation.replaceState({ ...history.state, filters }, "");
    }
  });
}

export function installInteractions8() {
  document.addEventListener("change", (e) => {
    const x = e.target,
      d = x.dataset;
    if (d.qty) {
      app.s.cart[d.qty] = Math.min(app.product(d.qty).stock, Math.max(1, Math.floor(+x.value)));
      app.update();
    }
    if (x.id === "select-cart") {
      app.s.skip = x.checked ? [] : Object.keys(app.s.cart);
      return app.update();
    }
    if (d.select) {
      app.s.skip = app.s.skip.filter((k) => k !== d.select);
      if (!x.checked) app.s.skip.push(d.select);
      app.update();
    }
    if (x.name === "delivery") {
      app.fee = +x.value;
      app.render();
      app.main.querySelector('[name="delivery"]:checked')?.focus({ preventScroll: true });
    }
    if (x.id === "coupon") {
      app.chosen = +x.value;
      app.render();
      app.main.querySelector("#coupon")?.focus({ preventScroll: true });
    }
  });
}

export function installInteractions9() {
  document.addEventListener("click", async (e) => {
    if (e.target.closest('a[data-route="ai"]')) {
      e.preventDefault();
      return app.toggleChat(true);
    }
    const b = e.target.closest("[data-do]");
    if (!b) return;
    const a = b.dataset.do,
      v = b.dataset.v;
    if (a === "recalc") {
      delete app.s.farm;
      return app.update();
    }
    if (a === "closeChat") return app.toggleChat(false);
    if (a === "thaid" && app.route === "login" && !app.s.user) {
      b.disabled = true;
      const popup = document.createElement("dialog");
      popup.className = "thai-wait";
      popup.innerHTML = '<div role="status">กำลังเตรียมโปรไฟล์ ThaiD…</div>';
      app.main.append(popup);
      popup.showModal();
      setTimeout(() => {
        const proceed = popup.open && b.isConnected && app.route === "login";
        popup.remove();
        b.disabled = false;
        if (proceed) app.replacePage("thai-policy");
      }, 800);
      return;
    }
    if (a === "thaiAccept" && app.route === "thai-policy" && !app.s.user) {
      app.back = app.back || "profile";
      return app.enterAccount(null, {
        ...app.blank(),
        user: true,
        temporary: true,
        name: "สมศักดิ์ ศักดิ์สม",
        email: "",
      });
    }
    if (a === "reveal") {
      const x = b.previousElementSibling;
      x.type = x.type === "password" ? "text" : "password";
      b.textContent = x.type === "text" ? "ซ่อน" : "แสดง";
      return;
    }
    if (a === "code")
      return navigator.clipboard
        .writeText(v)
        .then(() => app.toast("คัดลอกแล้ว"))
        .catch(() => app.toast("คัดลอกไม่สำเร็จ"));
    if (a === "retry") return app.render();
    if (a === "plus" || a === "minus") {
      app.s.cart[v] = Math.max(
        1,
        Math.min(app.product(v).stock, app.s.cart[v] + (a === "plus" ? 1 : -1)),
      );
      return app.update();
    }
    if (a === "remove") {
      const keys = v ? [v] : app.lines().map((p) => String(p.id));
      if (!keys.length) return;
      const target = v ? `“${app.product(v).name}”` : `สินค้าที่เลือก ${keys.length} รายการ`;
      if (!(await app.mainPopup(`ลบ${target}ออกจากตะกร้าหรือไม่?`))) return;
      for (const k of keys) delete app.s.cart[k];
      app.s.skip = app.s.skip.filter((k) => app.s.cart[k]);
    }
    if (a === "logout" || a === "clear") {
      if (a === "clear" && !(await app.mainPopup("ลบบัญชีนี้และข้อมูลทั้งหมดของบัญชีอย่างถาวร?")))
        return;
      return app.signOut(a === "clear");
    }
    if (a === "pickAddress" && app.route === "addresses" && app.id === "checkout") {
      app.selectedShipping = app.s.addresses[Number(v)];
      return app.returnTo("checkout");
    }
    if (a === "default" && Number(v) > 0) {
      app.s.addresses.unshift(app.s.addresses.splice(Number(v), 1)[0]);
      app.save();
      return app.replacePage(app.id === "profile" ? "addresses/profile" : "addresses");
    }
    if (a === "delete") {
      if (!(await app.mainPopup("ลบที่อยู่นี้?"))) return;
      app.s.addresses.splice(Number(v), 1);
      app.save();
      return app.replacePage(app.id === "checkout" ? "addresses/checkout" : "addresses");
    }
    if (a === "collect") {
      app.s.coupons.push(app.offers[v]);
      app.note("เก็บคูปอง " + app.offers[v].name);
    }
    if (a === "claim" && app.s.last !== app.date()) {
      const i = app.s.days % app.dailyRewards.length;
      app.s.days = i + 1;
      app.s.last = app.date();
      app.s.coupons.push({ ...app.dailyRewards[i] });
      app.note("รับคูปองเช็กอินวันที่ " + app.s.days);
    }
    if (a === "order" && app.route === "checkout") {
      const items = app.checkoutItems(),
        coupon = app.s.coupons[app.chosen];
      if (!items.length || !app.shippingDestination()) return app.render();
      const split = app.splitStoreOrders(items, app.fee, coupon, app.shippingDestination());
      const n = split[0].id;
      app.s.orders.unshift(...split);
      if (!app.directPurchase) items.forEach((p) => delete app.s.cart[p.id]);
      app.directPurchase = null;
      app.chosen = -1;
      app.note("คำสั่งซื้อ KM" + n + " · รอชำระเงิน");
      app.save();
      return app.replacePage("pay/" + n);
    }
    if (a === "moveOrder") return app.moveOrder(Number(v));
    if (a === "restoreOrder") {
      const o = app.s.orders.find((x) => x.id == app.id);
      if (!o || o.returned || o.stage !== 0) return;
      if (o.items.some((p) => (app.s.cart[p.id] || 0) + p.q > app.product(p.id).stock))
        return app.toast("จำนวนรวมเกินสต็อก กรุณาตรวจสอบตะกร้า");
      if (!(await app.mainPopup("ยกเลิกรายการนี้และนำสินค้ากลับเข้าตะกร้า?"))) return;
      for (const p of o.items) app.s.cart[p.id] = (app.s.cart[p.id] || 0) + p.q;
      app.s.skip = app.s.skip.filter((k) => !o.items.some((p) => p.id == k));
      o.returned = true;
      app.note("นำสินค้า KM" + app.id + " กลับเข้าตะกร้าแล้ว");
      app.save();
      return app.go("cart");
    }
    if (a === "read") app.s.notes.forEach((n) => (n.read = true));
    if (a === "seen") app.s.notes[v].read = true;
    if (a === "delnote" && (await app.mainPopup("ลบข้อความ?"))) app.s.notes.splice(+v, 1);
    if (a === "ask") {
      const x = document.querySelector("[name=question]");
      x.value = v;
      return x.focus();
    }
    if (app.busyAI && ["new", "dark", "forget"].includes(a)) return app.toast("กรุณารอคำตอบก่อน");
    if (a === "new") app.historyAI = [];
    if (a === "dark") app.s.dark = !app.s.dark;
    if (a === "forget") app.s.recent = [];
    if (["dark", "new", "forget"].includes(a)) {
      app.save();
      return app.drawChat();
    }
    if (a === "copy")
      return navigator.clipboard
        .writeText(app.historyAI[v].content)
        .then(() => app.toast("คัดลอกแล้ว"))
        .catch(() => app.toast("คัดลอกไม่สำเร็จ"));
    app.update();
  });
}

export function installInteractions10() {
  document.addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target,
      d = Object.fromEntries(new FormData(f)),
      a = f.dataset.form;
    try {
      if (a === "search")
        return app.go(d.term.trim() ? "search/" + encodeURIComponent(d.term.trim()) : "shop");
      if (a === "login" || a === "register") return app.access(f, d, a);
      if (a === "profile") {
        d.name = d.name.trim();
        if (!d.name) return app.toast("กรุณากรอกชื่อและนามสกุล");
        if (!app.s.temporary) d.email = app.s.email;
        d.avatar = (await app.photo(d.avatar)) || app.s.avatar;
        return await app.commitProfile(d);
      }
      if (a === "address") {
        let t = app.addressKeys.map((_, i) => d["a" + i].trim()).join(" · ");
        if (app.sub !== undefined) app.s.addresses[app.sub] = t;
        else if (app.id === "checkout") app.s.addresses.push(t);
        else app.s.addresses.unshift(t);
        if (app.id === "checkout") app.selectedShipping = t;
        app.save();
        if (app.id === "checkout") return app.returnTo("checkout");
        if (history.state?.from === "profile") return app.returnTo("profile");
        return app.replacePage("addresses");
      }
      if (a === "add") {
        if (!app.s.user) {
          app.pendingCart = { id: app.id, q: Number(d.q), buy: e.submitter?.name === "buy" };
          app.back = app.pendingCart.buy ? "checkout" : "cart";
          return app.go("login");
        }
        if (e.submitter?.name === "buy") {
          app.directPurchase = { ...app.product(app.id), q: Number(d.q) };
          app.chosen = -1;
          app.fee = 30;
          return app.go("checkout");
        }
        const p = app.product(app.id),
          q = (app.s.cart[app.id] || 0) + Number(d.q);
        if (q > p.stock) return app.toast("จำนวนรวมเกินสต็อก");
        app.s.cart[app.id] = q;
        app.s.skip = app.s.skip.filter((k) => k !== app.id);

        app.save();
        return app.go("cart");
      }
      if (a === "farm") {
        if (!(await app.mainPopup(Object.values(d).join(" • ") + " คำนวณจำนวนกระสอบ?"))) return;
        app.s.farm = d;
      }
      if (a === "review") {
        if (app.s.orders.find((x) => x.id == app.id)?.stage !== 4) return;
        const o = app.s.orders.find((x) => x.id == app.id);
        const photoURL = await app.photo(d.photo);
        if (!f.isConnected || o.stage !== 4) return;
        app.s.reviews.push({
          rating: d.rating,
          text: d.text,
          ids: o.items.map((p) => p.id),
          photo: photoURL,
          orderId: o.id,
        });
        return app.moveOrder(4);
      }
      if (a === "ai") {
        const q = d.question.trim();
        if (!q || app.busyAI) return;
        app.busyAI = true;
        app.dock.querySelector(".chat-error").textContent = "";
        f.elements.question.readOnly = true;
        const conversation = app.historyAI;
        app.dock.querySelector(".pending").textContent = q;
        app.dock.querySelector(".messages").scrollTop = 1e6;
        f.querySelector("button").disabled = true;
        f.querySelector("button").textContent = "กำลังตอบ…";
        try {
          const r = await app.request("ai", {
            message: q,
            history: app.historyAI.slice(-6).map(({ role, content }) => ({ role, content })),
          });
          if (!r?.answer) throw Error("ไม่มีคำตอบ");
          if (conversation !== app.historyAI) return;
          app.historyAI.push(
            { role: "user", content: q },
            { role: "assistant", content: r.answer, sources: r.sources },
          );
          app.s.recent = [q, ...app.s.recent.filter((t) => t !== q)].slice(0, 10);
          app.save();
          app.drawChat();
        } catch {
          app.dock.querySelector(".chat-error").textContent =
            "ติดต่อ AI ไม่สำเร็จ กรุณาตรวจสอบอินเทอร์เน็ตแล้วส่งอีกครั้ง";
          app.dock.querySelector(".messages").scrollTop = 1e6;
        } finally {
          f.elements.question.readOnly = false;
          app.busyAI = false;
          app.dock.querySelector(".pending").textContent = "";
          f.querySelector("button").disabled = false;
          f.querySelector("button").textContent = "ส่ง";
        }
        return;
      }
      app.update(app.s.temporary ? "อัปเดตข้อมูลชั่วคราวแล้ว" : "บันทึกในเครื่องแล้ว");
    } catch (err) {
      app.toast(err.message);
    }
  });
}
````

## /shared/js/navigation.js

````javascript
const pages = new Set([
  "home",
  "products",
  "product",
  "cart",
  "checkout",
  "orders",
  "order",
  "pay",
  "login",
  "register",
  "forgot",
  "thai-policy",
  "policy",
  "profile",
  "addresses",
  "coupons",
  "farm",
  "notes",
  "sellers",
  "store",
  "store-reviews",
  "seller",
  "seller-register",
  "search",
  "bestsellers",
  "news",
  "benefits",
]);
const base = new URL("../../", import.meta.url);
const homeRoutes = new Set([
  "home",
  "top",
  "shop",
  "best",
  "categories",
  "ai",
  "cat1",
  "cat2",
  "cat3",
  "cat4",
]);
function routeFromLocation() {
  if (location.hash) return location.hash.slice(1);
  const relative = location.pathname.slice(base.pathname.length);
  const name = relative.match(/^pages\/([^/]+)\//)?.[1] || "home";
  const query = new URLSearchParams(location.search);
  return [name, query.get("id"), query.get("sub")].filter((x) => x !== null).join("/");
}
function routeURL(route) {
  const [name, id, sub] = route.replace(/^#/, "").split("/");
  if (homeRoutes.has(name))
    return new URL("index.html" + (name === "home" || name === "top" ? "" : "#" + name), base);
  const url = new URL("pages/" + (pages.has(name) ? name : "products") + "/index.html", base);
  if (id !== undefined) url.searchParams.set("id", id);
  if (sub !== undefined) url.searchParams.set("sub", sub);
  return url;
}
export function installNavigation(app) {
  let current = routeFromLocation();
  const nativeReplace = history.replaceState.bind(history);
  const replaceState = (state, title, url) => {
    if (typeof url === "string" && url.startsWith("#")) {
      current = url.slice(1);
      nativeReplace(state, title, routeURL(current));
    } else nativeReplace(state, title, url);
  };
  const change = (destination, replace = false) => {
    destination = destination.replace(/^#/, "");
    const from = current;
    current = destination;
    const state = { page: destination, from };
    if (replace) nativeReplace(state, "", routeURL(destination));
    else history.pushState(state, "", routeURL(destination));
    app.onRouteChange?.({ oldURL: new URL("#" + from, base).href });
  };
  app.navigation = {
    get hash() {
      return "#" + current;
    },
    set hash(value) {
      change(value);
    },
    replace: (value) => change(value, true),
    replaceState,
    page: () => (homeRoutes.has(current.split("/")[0]) ? "home" : current.split("/")[0]),
    refreshLinks() {
      for (const anchor of document.querySelectorAll("a[href]")) {
        const href = anchor.getAttribute("href");
        const destination = anchor.dataset.route ?? (href?.startsWith("#") ? href.slice(1) : null);
        if (destination === null) continue;
        anchor.dataset.route = destination;
        anchor.href = routeURL(destination).href;
      }
    },
    toURL: routeURL,
  };
  app.navigation.refreshLinks();
  const observer = new MutationObserver(() => app.navigation.refreshLinks());
  observer.observe(document.querySelector("#app"), { childList: true, subtree: true });

  document.addEventListener("click", (event) => {
    const anchor = event.target.closest("a[href]");
    if (
      !anchor ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const href = anchor.dataset.route;
    if (href === undefined) return;
    // Profile trigger opens its account menu, handled by the component.
    if (anchor.matches('.actions a[data-route="profile"]')) return;
    event.preventDefault();
    const isAuth = app.authRoutes?.includes(app.route) && app.authRoutes?.includes(href);
    change(href, isAuth || (app.route === "addresses" && href.startsWith("addresses/")));
  });
  window.addEventListener("popstate", () => {
    const old = current;
    current = routeFromLocation();
    app.onRouteChange?.({ oldURL: new URL("#" + old, base).href });
  });
  window.addEventListener("hashchange", (event) => {
    const route = routeFromLocation();
    if (route === current) return;
    current = route;
    app.onRouteChange?.(event);
  });
}
````

## /shared/js/router.js

````javascript
import { app } from "./context.js";

export function register() {
  app.markPage = function markPage(from = "") {
    app.navigation.replaceState({ page: app.currentPath(), from }, "");
  };

  app.replacePage = function replacePage(path, from = history.state?.from || "") {
    app.navigation.replaceState({ page: path, from }, "", "#" + path);
    app.transitionPage();
  };

  app.returnTo = function returnTo(path) {
    if (history.state?.from === path) history.back();
    else app.replacePage(path, "");
  };

  app.transitionPage = function transitionPage() {
    const draw = () => {
      app.render();
      if (!app.main.hidden) app.positionPage();
    };
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw();
      return;
    }
    app.activePageTransition?.skipTransition();
    app.activePageTransition = document.startViewTransition(draw);
    app.activePageTransition.finished.catch(() => {});
  };

  app.positionPage = function positionPage() {
    if (app.route === "addresses" && app.sub !== undefined) {
      const field = app.main.querySelector("[name=a0]");
      if (field) {
        field.focus({ preventScroll: true });
        field.closest("form").scrollIntoView({ block: "start", behavior: "instant" });
        return;
      }
    }
    if (app.route === "addresses" || app.route === "checkout" || app.route === "orders") {
      scrollTo({ top: 0, behavior: "instant" });
    } else scrollTo({ top: 0, behavior: "instant" });
  };
}

export function initializeCurrentPath() {
  app.currentPath = () => app.navigation.hash.slice(1) || "top";
}

export function initializeAuthRoutes() {
  app.authRoutes = ["login", "register", "forgot", "thai-policy"];
}

export function initializeActivePageTransition() {
  app.activePageTransition = undefined;
}
````

## /shared/js/services/addresses.js

````javascript
import { app } from "../context.js";

export function register() {
  app.shippingDestination = function shippingDestination() {
    return app.s.addresses.includes(app.selectedShipping)
      ? app.selectedShipping
      : app.s.addresses[0];
  };

  app.addressChoice = function addressChoice(address, i) {
    const checkoutMode = app.id === "checkout";
    const selected = i === (checkoutMode ? app.s.addresses.indexOf(app.shippingDestination()) : 0);
    const [name, phone, ...parts] = address.split(" · ");
    const label = selected
      ? checkoutMode
        ? "เลือกแล้ว"
        : "ที่อยู่หลัก"
      : checkoutMode
        ? "ส่งที่นี่"
        : "ตั้งเป็นที่อยู่หลัก";
    return `<div class="address-option ${selected ? "selected" : ""}">
 <button type="button" class="address-pick" aria-pressed="${selected}" data-do="${checkoutMode ? "pickAddress" : "default"}" data-v="${i}">
 <span class="address-mark" aria-hidden="true">${selected ? "✓" : ""}</span>
 <span><b>${app.esc(name)}</b> · ${app.esc(phone)}<span class="address-text">${app.esc(parts.filter(Boolean).join(" "))}</span></span>
 <span class="address-tag">${label}</span></button>
 <div class="address-tools">${app.link("addresses/" + (app.id || "book") + "/" + i, "แก้ไข", "manage")}${app.btn("delete", "ลบ", "remove-address", i)}</div></div>`;
  };

  app.shippingCard = function shippingCard(origin) {
    const destination = origin === "checkout" ? app.shippingDestination() : app.s.addresses[0];
    const [recipient, phone, ...parts] = (destination || "").split(" · ");
    return `<div class="ship-card"><div class="order-head"><h3>ที่อยู่จัดส่งหลัก</h3>${app.link("addresses/" + origin, app.s.addresses.length ? "เปลี่ยน" : "เพิ่มที่อยู่", "manage")}</div>
 ${recipient ? `<b>${app.esc(recipient)}</b> · ${app.esc(phone)}<div>${app.esc(parts.filter(Boolean).join(" "))}</div>` : `<div>${app.esc(app.s.name)} ${app.esc(app.s.phone)}</div>ยังไม่ได้เพิ่มที่อยู่จัดส่ง`}</div>`;
  };
}

export function initializeAddressKeys() {
  app.addressKeys = [
    "ผู้รับ",
    "โทรศัพท์",
    "บ้านเลขที่",
    "ถนน",
    "ตำบล",
    "อำเภอ",
    "จังหวัด",
    "รหัสไปรษณีย์",
    "หมายเหตุ",
  ];
}

export function initializeSelectedShipping() {
  app.selectedShipping = null;
}
````

## /shared/js/services/chat.js

````javascript
import { app } from "../context.js";

export function register() {
  app.toggleChat = function toggleChat(open) {
    app.dock.hidden = !open;
    app.launcher.hidden = open;
    app.launcher.setAttribute("aria-expanded", String(open));
    if (!open) return app.launcher.focus({ preventScroll: true });
    if (!app.dock.firstChild) app.drawChat();
    app.dock.querySelector("input").focus({ preventScroll: true });
  };

  app.drawChat = function drawChat() {
    const draft = app.busyAI ? "" : app.dock.querySelector("input")?.value || "";
    app.dock.classList.toggle("night", !!app.s.dark);
    app.dock.innerHTML = `<div class="chatbar"><img src="${app.pic("ai-assistant.png")}" alt=""><b>ผู้ช่วยเกษตร AI</b><button data-do="closeChat" aria-label="ปิดแชท">×</button></div>
 <div class="tools">${app.btn("new", "แชทใหม่", "")}${app.btn("dark", "สลับสี", "")}${app.btn("forget", "ล้างประวัติ", "")}</div>
 <div class="messages" aria-live="polite">
 <small>คำถามส่งไปยังบริการ AI โปรดอย่าส่งข้อมูลส่วนตัว</small>
 ${app.historyAI.length ? app.historyAI.map((m, i) => `<div class="bubble ${m.role}">${app.esc(m.content)}${app.references(m.sources)}${m.role === "assistant" ? app.btn("copy", "คัดลอก", "soft", i) : ""}</div>`).join("") : `<div class="bubble">สวัสดีครับ วันนี้อยากให้ช่วยเรื่องอะไรครับ?</div>${(app.s.recent.length ? app.s.recent : ["มีสินค้าเกษตรหมวดใดบ้าง", "ใช้คูปองอย่างไร"]).map((q) => app.btn("ask", app.esc(q), "soft", q)).join("")}`}
 <div class="pending"></div><div role="alert" class="chat-error"></div></div>
 <form data-form="ai"><input required name="question" placeholder="พิมพ์คำถาม…" aria-label="คำถาม" autocomplete="off"><button class="cta">ส่ง</button></form>`;
    app.dock.querySelector("input").value = draft;
    app.dock.querySelector(".messages").scrollTop = 1e6;
  };

  app.references = function references(list) {
    if (!Array.isArray(list)) return "";
    return list
      .map((x) => {
        if (/^https:\/\//i.test(x.url))
          return `<p><a target="_blank" rel="noopener" href="${app.esc(x.url)}">${app.esc(x.label || x.title || "เอกสารอ้างอิง")} ↗</a></p>`;
        const path = x.docId
          ? "/" + encodeURIComponent(x.docId)
          : x.referenceId
            ? "?referenceId=" + encodeURIComponent(x.referenceId)
            : x.filePath
              ? "?filePath=" + encodeURIComponent(x.filePath)
              : "";
        return path
          ? '<p><a target="_blank" rel="noopener" href="https://gateway.we-builds.com/kaset-mall-api/reference' +
              app.esc(path) +
              '">' +
              app.icon("file-text") +
              " " +
              app.esc(x.title || x.fileName || "เอกสารอ้างอิง") +
              "</a></p>"
          : "";
      })
      .join("");
  };
}

export function installInteractions1() {
  document.addEventListener("reset", (e) => {
    if (e.target.dataset.form === "profile") {
      e.preventDefault();
      app.render();
    }
  });
}

export function installInteractions2() {
  document.addEventListener("change", async (e) => {
    const input = e.target;
    if (input.name !== "avatar" || input.form?.dataset.form !== "profile") return;
    try {
      const url = await app.photo(input.files[0]);
      if (url && input.isConnected) {
        const img = new Image();
        img.src = url;
        img.alt = "รูปโปรไฟล์ใหม่";
        document.getElementById("avatarPreview").replaceChildren(img);
      }
    } catch (err) {
      input.value = "";
      app.toast(err.message);
    }
  });
}

export function initializeHistoryAI() {
  app.historyAI = [];
}

export function initializeDock() {
  app.dock = document.querySelector("#dock");
}

export function initializeLauncher() {
  app.launcher = document.querySelector("#assistant");
}

export function initializeBusyAI() {
  app.busyAI = false;
}

export function installInteractions7() {
  app.launcher.addEventListener("click", () => app.toggleChat(true));
}

export function installInteractions8() {
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !app.dock.hidden) app.toggleChat(false);
  });
}
````

## /shared/js/services/checkout.js

````javascript
import { app } from "../context.js";

export function register() {
  app.checkoutItems = function checkoutItems() {
    return app.directPurchase ? [app.directPurchase] : app.lines();
  };

  app.actionFor = function actionFor(o) {
    if (o.returned) return app.link("cart", "ดูตะกร้า", "cta");
    if (!o.deadline && !o.stage) return app.btn("restoreOrder", "นำสินค้ากลับเข้าตะกร้า", "soft");
    if (o.stage === 0)
      return (
        app.link("pay/" + o.id, "ชำระเงินด้วย QR Code", "cta") +
        app.btn("restoreOrder", "นำสินค้ากลับเข้าตะกร้า", "soft")
      );
    if (o.shopId && o.stage < 3) return "<p>ร้านค้าจะอัปเดตสถานะการจัดส่งที่นี่</p>";
    if (o.stage < 4)
      return app.btn(
        "moveOrder",
        ["", "ย้ายไปจัดส่ง", "ย้ายไปสำเร็จ", "กดรับสินค้า"][o.stage],
        "cta",
        o.stage,
      );
    if (o.stage === 4)
      return app.form(
        "review",
        app.field("rating", "คะแนน 1–5", 5, "number", 'min="1" max="5" required') +
          app.field("text", "ความคิดเห็น") +
          app.field("photo", "ภาพประกอบ", "", "file", 'accept="image/jpeg,image/png,image/webp"'),
        "บันทึกรีวิว",
      );
    const review = app.s.reviews.find((x) => x.orderId === o.id);
    return review ? `<p>${app.esc(review.rating)} / 5 · ${app.esc(review.text)}</p>` : "รีวิวแล้ว";
  };
}

export function initializeFee() {
  app.fee = 30;
}

export function initializeChosen() {
  app.chosen = -1;
}

export function initializeDirectPurchase() {
  app.directPurchase = null;
}
````

## /shared/js/services/feed.js

````javascript
import { app } from "../context.js";

export function register() {
  app.newsItems = async function newsItems(path) {
    const key = path.split("=")[1];
    if (key && app.contentCache[path]) return app.contentCache[path];
    try {
      if (!app.latestNews) {
        const response = await fetch(
          "https://www.doae.go.th/wp-json/wp/v2/posts?categories=184&per_page=12&_embed=wp:featuredmedia",
          { signal: AbortSignal.timeout(12000) },
        );
        if (!response.ok) throw Error();
        const strip = (html) =>
          new DOMParser()
            .parseFromString(html.replace(/<[^>]*>/g, " "), "text/html")
            .body.textContent.trim();
        app.latestNews = (await response.json()).map((x) => ({
          id: x.id,
          title: strip(x.title.rendered),
          text: strip(x.content.rendered),
          image: x._embedded?.["wp:featuredmedia"]?.[0]?.source_url || "",
          gallery: [...x.content.rendered.matchAll(/<img[^>]+src="(https:[^"]+)"/gi)].map(
            (m) => m[1],
          ),
        }));
      }
      return key ? app.latestNews.filter((x) => String(x.id) === key) : app.latestNews;
    } catch {
      return app.contentCache[path] || [];
    }
  };

  app.request = async function request(path, body) {
    const base = "https://gateway.we-builds.com/kaset-mall-api/";
    if (path.startsWith("feed")) return app.newsItems(path);
    const ai = path === "ai";
    try {
      const res = await fetch(base + (ai ? "AiWebChat" : "m/privilege/read"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(ai ? body : { limit: 999 }),
        signal: AbortSignal.timeout(ai ? 90000 : 10000),
      });
      if (!res.ok) throw Error();
      const json = await res.json(),
        data = json.data || json;
      if (ai) {
        if (!data.answer) throw Error();
        return data;
      }
      const list = json.objectData || data;
      if (!list.length) throw Error();
      return list.map((x) => ({
        title: x.title,
        image: /^https:/.test(x.imageUrl) ? x.imageUrl : "",
        text: (x.description || "").replace(/<[^>]*>/g, " "),
        code: x.code,
      }));
    } catch (err) {
      if (!ai) return app.contentCache.benefit;
      throw err;
    }
  };

  app.loadFeed = async function loadFeed(name) {
    const el = document.getElementById(name);
    try {
      const items = [
        ...(await app.request(
          name + (app.id && app.route === "news" ? "?id=" + encodeURIComponent(app.id) : ""),
        )),
      ];
      if (!items.length) throw Error();
      if (name === "benefit" && app.id && app.route === "benefits") {
        const selected = app.contentCache.benefit[Number(app.id)];
        if (selected) {
          items.splice(0, items.length, items.find((x) => x.title === selected.title) || selected);
        }
      }
      el.innerHTML = items
        .map((x) =>
          name === "feed" && (!app.id || app.route === "home")
            ? app.link(
                "news/" + x.id,
                (x.image ? '<img src="' + app.esc(x.image) + '" alt="">' : "") +
                  "<b>" +
                  app.esc(x.title) +
                  "</b>",
                "story",
              )
            : app.route === "home" && name === "benefit"
              ? app.link(
                  "benefits",
                  '<img src="' + app.esc(x.image) + '" alt=""><b>' + app.esc(x.title) + "</b>",
                  "story",
                )
              : '<article class="panel article"><h3>' +
                app.esc(x.title) +
                "</h3>" +
                (x.image ? '<img src="' + app.esc(x.image) + '">' : "") +
                '<p class="preserve-lines">' +
                app.esc(x.text) +
                "</p>" +
                (x.gallery || [])
                  .filter((g) => g !== x.image)
                  .map(
                    (g) =>
                      '<a target="_blank" rel="noopener" href="' +
                      app.esc(g) +
                      '"><img loading="lazy" src="' +
                      app.esc(g) +
                      '"></a>',
                  )
                  .join("") +
                (x.code ? app.btn("code", "คัดลอก " + app.esc(x.code), "soft", x.code) : "") +
                "</article>",
        )
        .slice(0, app.route === "home" ? 3 : 99)
        .join("");
    } catch {
      el.innerHTML = "โหลดข้อมูลไม่ได้ " + app.btn("retry", "ลองใหม่", "soft");
    }
  };
}

export function initializeLatestNews() {
  app.latestNews = undefined;
}
````

## /shared/js/services/marketplace-events.js

````javascript
import { app } from "../context.js";

export function register() {}

export function installInteractions1() {
  app.products.forEach(
    (p) => (p.shopId = app.mockShops.find((shop) => shop.name === p.shopName).id),
  );
}

export function installInteractions5() {
  document.addEventListener(
    "submit",
    (event) => {
      const f = event.target;
      if (!["seller-register", "seller-ship"].includes(f.dataset.form)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      if (!f.reportValidity()) return;
      const d = Object.fromEntries(new FormData(f));
      if (f.dataset.form === "seller-register") {
        const shop = {
          ...d,
          name: d.name.trim(),
          id: "seller-" + Date.now(),
          code: "S" + String(app.allShops().length + 1).padStart(3, "0"),
          status: "pending",
        };
        if (!shop.name) return;
        (app.s.sellerApplications ??= []).push(shop);
        app.save();
        app.go("seller/" + shop.id);
        app.toast("ส่งใบสมัครแล้ว");
      } else {
        const o = app.s.orders.find((x) => x.id == f.dataset.order);
        if (!o || o.stage !== 1 || !d.carrier.trim() || !d.tracking.trim()) return;
        o.carrier = d.carrier.trim();
        o.trackingNumber = d.tracking.trim();
        o.stage = 2;
        o.timestamps[2] = Date.now();
        app.note(o.shopName + " · จัดส่งคำสั่งซื้อ " + app.orderRef(o) + " แล้ว");
        app.update("บันทึกเลขพัสดุแล้ว");
      }
    },
    true,
  );
}
````

## /shared/js/services/marketplace.js

````javascript
import { app } from "../context.js";

export function register() {
  app.allShops = function allShops() {
    return [...app.mockShops, ...(app.s.sellerApplications || [])];
  };

  app.storeCode = function storeCode(shopId) {
    const shops = app.allShops(),
      index = shops.findIndex((x) => x.id === shopId);
    return index < 0 ? "S000" : shops[index].code || "S" + String(index + 1).padStart(3, "0");
  };

  app.purchaseRef = function purchaseRef(o) {
    return "KM" + (o.paymentId || o.id);
  };

  app.orderRef = function orderRef(o) {
    return (
      app.purchaseRef(o) +
      (o.paymentId && o.shopId ? "-" + (o.shopCode || app.storeCode(o.shopId)) : "")
    );
  };

  app.shopGroups = function shopGroups(items) {
    return [...new Set(items.map((p) => p.shopId || app.product(p.id)?.shopId))].map((shopId) => ({
      shopId,
      shopName: app.allShops().find((x) => x.id === shopId)?.name || "เกษตร Mall",
      items: items.filter((p) => (p.shopId || app.product(p.id)?.shopId) === shopId),
    }));
  };

  app.marketplaceQuote = function marketplaceQuote(items, shipping, coupon) {
    return app.quote(items, shipping * app.shopGroups(items).length, coupon);
  };

  app.splitStoreOrders = function splitStoreOrders(items, shipping, coupon, address) {
    const groups = app.shopGroups(items),
      bill = app.marketplaceQuote(items, shipping, coupon);
    const paymentId = Date.now(),
      free = !!bill.eligible && coupon.discount === "ส่งฟรี";
    let allocated = 0;
    return groups.map((g, i) => {
      const base = app.total(g.items);
      const discount =
        i === groups.length - 1
          ? bill.discount - allocated
          : free
            ? shipping
            : Math.floor((bill.discount * base) / bill.base);
      allocated += discount;
      return {
        ...g,
        shopCode: app.storeCode(g.shopId),
        id: paymentId + i,
        paymentId,
        base,
        fee: shipping,
        discount,
        sum: base + shipping - discount,
        address,
        stage: 0,
        deadline: paymentId + 600000,
        localFlow: true,
        timestamps: [paymentId],
        couponName: bill.eligible ? coupon.name : "",
        carrier: "",
        trackingNumber: "",
      };
    });
  };

  app.paymentOrders = function paymentOrders(o) {
    return o.paymentId
      ? app.s.orders.filter((x) => x.paymentId === o.paymentId && !x.returned)
      : [o];
  };

  app.shopOrderSummary = function shopOrderSummary(items) {
    return app
      .shopGroups(items)
      .map(
        (g) =>
          '<section class="store-group"><div class="store-group-head"><b>' +
          app.esc(g.shopName) +
          "</b><span>" +
          g.items.length +
          " รายการ</span></div>" +
          g.items.map((p) => app.orderRow(p, false)).join("") +
          "</section>",
      )
      .join("");
  };
}

export function initializeMockShops() {
  app.mockShops = [...new Set(app.products.map((p) => p.shopName))].map((name, i) => ({
    id: "shop-" + (i + 1),
    code: "S" + String(i + 1).padStart(3, "0"),
    name,
    description: "สินค้าและอุปกรณ์สำหรับเกษตรกร",
    status: "active",
  }));
}
````

## /shared/js/services/member.js

````javascript
import { app } from "../context.js";

export function register() {
  app.bytes = function bytes(n) {
    return crypto.getRandomValues(new Uint8Array(n));
  };

  app.pack = function pack(buffer) {
    const a = new Uint8Array(buffer);
    let out = "";
    for (let i = 0; i < a.length; i += 8192) out += String.fromCharCode(...a.subarray(i, i + 8192));
    return btoa(out);
  };

  app.unlock = async function unlock(secret, salt) {
    const base = await crypto.subtle.importKey("raw", app.encode.encode(secret), "PBKDF2", false, [
      "deriveKey",
    ]);
    return crypto.subtle.deriveKey(
      { name: "PBKDF2", hash: "SHA-256", salt, iterations: 600000 },
      base,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"],
    );
  };

  app.accountRequest = async function accountRequest(action, data, token) {
    const local = ["localhost", "127.0.0.1"].includes(location.hostname);
    const base = local ? "http://127.0.0.1:5510" : "";
    if (!local && location.protocol !== "https:")
      throw Error("กรุณาเปิดเว็บผ่าน http://127.0.0.1:5510");
    let res;
    try {
      res = await fetch(base + "/api/" + action, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: "Bearer " + token } : {}),
        },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(15000),
      });
    } catch {
      throw Error("เชื่อมต่อระบบสมาชิกไม่ได้ กรุณาตรวจสอบเซิร์ฟเวอร์");
    }
    if (res.status === 409)
      throw Error(
        action === "register"
          ? "อีเมลนี้มีบัญชีอยู่แล้ว กรุณาเข้าสู่ระบบ"
          : "ข้อมูลเปลี่ยนในหน้าต่างอื่น โปรดเข้าสู่ระบบใหม่",
      );
    if (res.status === 401)
      throw Error(token ? "กรุณาเข้าสู่ระบบใหม่" : "อีเมลหรือรหัสผ่านไม่ถูกต้อง");
    if (res.status === 429) throw Error("กรุณารอ 1 นาทีแล้วลองอีกครั้ง");
    if (!res.ok) throw Error("ไม่สามารถดำเนินการได้ กรุณาตรวจสอบข้อมูล");
    return res.json();
  };

  app.persist = async function persist(account, payload, registration) {
    const iv = app.bytes(12);
    const cipher = await crypto.subtle.encrypt(
      { name: "AES-GCM", iv },
      account.key,
      app.encode.encode(payload),
    );
    const value = JSON.stringify({
      salt: app.pack(account.salt),
      iv: app.pack(iv),
      cipher: app.pack(cipher),
    });
    if (registration) {
      const { token, revision } = await app.accountRequest("register", {
        ...registration,
        payload: value,
      });
      Object.assign(account, { token, revision });
      return;
    }
    if (account.token) {
      await app.accountRequest(
        "save",
        { payload: value, revision: account.revision },
        account.token,
      );
      account.revision++;
      return;
    }
    if (localStorage.getItem(account.id) !== account.previous)
      throw Error("ข้อมูลเปลี่ยนในแท็บอื่น โปรดเข้าสู่ระบบใหม่");
    localStorage.setItem(account.id, value);
    account.previous = value;
  };

  app.save = function save() {
    if (!app.member) return;
    const account = app.member,
      payload = JSON.stringify(app.s);
    app.writing = app.writing
      .then(() => app.persist(account, payload))
      .catch((e) =>
        app.toast(e.name === "QuotaExceededError" ? "พื้นที่ไม่พอสำหรับบันทึกข้อมูล" : e.message),
      );
  };

  app.access = async function access(f, d, action) {
    const submit = f.querySelector("[type=submit]"),
      alert = f.querySelector("[role=alert]");
    if (submit.disabled) return;
    submit.disabled = true;
    alert.textContent = "";
    try {
      const email = d.email.trim().toLowerCase(),
        register = action === "register";
      if (!crypto.subtle) throw Error("กรุณาเปิดผ่าน localhost หรือ HTTPS");
      if (register && (!d.name.trim() || d.secret !== d.repeat))
        throw Error(!d.name.trim() ? "กรุณากรอกชื่อ" : "รหัสผ่านไม่ตรงกัน");
      const id = app.prefix + email,
        previous = localStorage.getItem(id);
      if (register && previous) throw Error("อีเมลนี้มีบัญชีอยู่แล้ว กรุณาเข้าสู่ระบบ");
      const credentials = { email, password: d.secret };
      const remote = !register && !previous ? await app.accountRequest("login", credentials) : null;
      const record = JSON.parse(remote?.payload ?? previous),
        salt = register ? app.bytes(16) : app.unpack(record.salt);
      const key = await app.unlock(d.secret, salt);
      let state;
      if (register)
        state = {
          ...app.blank(),
          email,
          name: d.name.trim(),
          phone: d.phone,
          user: true,
        };
      else {
        try {
          state = JSON.parse(
            new TextDecoder().decode(
              await crypto.subtle.decrypt(
                { name: "AES-GCM", iv: app.unpack(record.iv) },
                key,
                app.unpack(record.cipher),
              ),
            ),
          );
        } catch {
          throw Error("อีเมลหรือรหัสผ่านไม่ถูกต้อง");
        }
      }
      if (!f.isConnected) return;
      const account = { id, previous, salt, key };
      if (remote) Object.assign(account, { token: remote.token, revision: remote.revision });
      if (register) await app.persist(account, JSON.stringify(state), credentials);
      if (!f.isConnected) return;
      app.enterAccount(account, state);
      app.toast(register ? "สมัครสมาชิกสำเร็จ" : "เข้าสู่ระบบสำเร็จ");
    } catch (e) {
      alert.textContent = e.message;
    } finally {
      submit.disabled = false;
    }
  };

  app.signOut = async function signOut(remove) {
    const account = app.member;
    if (account?.token) {
      await app.writing;
      try {
        await app.accountRequest(remove ? "delete" : "logout", {}, account.token);
      } catch (err) {
        if (remove) return app.toast(err.message);
      }
    }
    app.member = null;
    app.s = app.blank();
    app.back = "";
    app.pendingCart = app.directPurchase = null;
    app.chosen = -1;
    app.fee = 30;
    app.historyAI = [];
    app.dock.replaceChildren();
    app.toggleChat(false);
    app.replacePage("home", "");
    await app.writing;
    if (
      remove &&
      account &&
      !account.token &&
      localStorage.getItem(account.id) === account.previous
    )
      localStorage.removeItem(account.id);
  };

  app.enterAccount = function enterAccount(account, state) {
    app.member = account;
    app.s = state;
    if (app.pendingCart) {
      const { id, q, buy } = app.pendingCart;
      if (buy) app.directPurchase = { ...app.product(id), q };
      else {
        app.s.cart[id] = Math.min(app.product(id).stock, (app.s.cart[id] || 0) + q);
        app.s.skip = app.s.skip.filter((k) => k !== id);
      }
      app.pendingCart = null;
      app.save();
    }
    const next = app.back || "profile";
    app.back = "";
    app.replacePage(next);
  };

  app.commitProfile = async function commitProfile(fields) {
    const { localPass, localRepeat, ...details } = fields;
    const next = { ...app.s, ...details };
    if (app.s.temporary && (localPass || localRepeat)) {
      if (!details.email?.trim()) throw Error("กรุณากรอกอีเมลเพื่อบันทึกบัญชี");
      if (localPass !== localRepeat || localPass.length < 8)
        throw Error("ตรวจสอบรหัสผ่านทั้งสองช่องให้ตรงกันและมีอย่างน้อย 8 ตัวอักษร");
      next.email = details.email.trim().toLowerCase();
      const id = app.prefix + next.email;
      if (localStorage.getItem(id) !== null) throw Error("อีเมลนี้มีบัญชีแล้ว กรุณาใช้อีเมลอื่น");
      const salt = app.bytes(16),
        key = await app.unlock(localPass, salt);
      const account = { id, key, salt, previous: null };
      next.temporary = false;
      await app.persist(account, JSON.stringify(next), { email: next.email, password: localPass });
      app.member = account;
    } else if (app.member) {
      const account = app.member;
      await app.writing;
      if (app.member !== account) return;
      await app.persist(account, JSON.stringify(next));
    }
    app.s = next;
    app.render();
    app.toast(app.s.temporary ? "อัปเดตโปรไฟล์ชั่วคราวแล้ว" : "บันทึกโปรไฟล์แล้ว");
  };
}

export function initializePendingCart() {
  app.pendingCart = undefined;
}

export function initializeMember() {
  app.member = undefined;
}

export function initializeWriting() {
  app.writing = Promise.resolve();
}

export function initializeEncode() {
  app.encode = new TextEncoder();
}

export function initializeUnpack() {
  app.unpack = (value) => Uint8Array.from(atob(value), (x) => x.charCodeAt(0));
}
````

## /shared/js/services/orders.js

````javascript
import { app } from "../context.js";

export function register() {
  app.orderStatus = function orderStatus(o) {
    if (o.returned) return "คืนสินค้าเข้าตะกร้าแล้ว";
    if (!o.deadline && !o.stage) return "ฉบับร่าง";
    return app.steps[o.stage];
  };

  app.moveOrder = async function moveOrder(expected, orderId = app.id) {
    const o = app.s.orders.find((x) => x.id == orderId);
    if (!o || o.returned || o.stage !== expected || expected >= 5 || (!o.deadline && !expected))
      return;
    clearInterval(app.orderTimer);
    if (expected === 0 && o.paymentId && app.route === "pay") {
      app
        .paymentOrders(o)
        .filter((x) => x.id !== o.id && x.stage === 0)
        .forEach((x) => {
          x.stage = 1;
          x.timestamps[1] = Date.now();
          app.note(x.shopName + " · รับคำสั่งซื้อ " + app.orderRef(x));
        });
    }
    o.stage++;
    o.timestamps ??= [o.id];
    o.timestamps[o.stage] = Date.now();
    app.note(app.orderRef(o) + " · " + app.orderStatus(o));
    app.save();
    if (app.route === "orders") {
      const query = document.getElementById("orderQuery").value;
      const filter = document.getElementById("orderFilter").value;
      app.render();
      const input = document.getElementById("orderQuery");
      input.value = query;
      document.getElementById("orderFilter").value = filter;
      app.filterOrders({ target: input });
      app.toast(app.orderRef(o) + " · " + app.orderStatus(o));
      return;
    }
    if (expected === 0) {
      const paymentPage = app.currentPath();
      const track = await app.mainPopup(
        "รายการซื้อ " +
          app.purchaseRef(o) +
          " อยู่ระหว่างจัดเตรียมสินค้า คุณสามารถติดตามสถานะคำสั่งซื้อได้",
        {
          title: "อัปเดตคำสั่งซื้อเรียบร้อย",
          symbol: "✓",
          cancelLabel: "กลับหน้าหลัก",
          confirmLabel: "ติดตามคำสั่งซื้อ",
        },
      );
      if (app.currentPath() === paymentPage) app.replacePage(track ? "orders" : "top");
    } else if (expected >= 3) app.replacePage("orders/" + o.stage);
    else app.render();
  };

  app.watchOrder = function watchOrder() {
    clearInterval(app.orderTimer);
    const el = document.getElementById("remaining");
    if (!el) return;
    const end = Date.now() + 30000;
    app.orderTimer = setInterval(() => {
      if (!el.isConnected) {
        clearInterval(app.orderTimer);
        return;
      }
      const secs = Math.ceil((end - Date.now()) / 1000);
      if (secs <= 0) {
        clearInterval(app.orderTimer);
        el.textContent = "พร้อมยืนยัน";
        return;
      }
      el.textContent = "00:" + String(secs).padStart(2, "0");
    }, 1000);
  };
}

export function initializeSteps() {
  app.steps = [
    "รอชำระเงิน",
    "กำลังจัดเตรียมสินค้า",
    "กำลังจัดส่ง",
    "รอรับสินค้า",
    "รอรีวิว",
    "รีวิวแล้ว",
  ];
}

export function initializeOrderTimer() {
  app.orderTimer = undefined;
}
````

## /shared/js/services/reviews.js

````javascript
import { app } from "../context.js";

export function register() {
  app.shopReviewData = function shopReviewData(shopId) {
    return app.mockShops.some((x) => x.id === shopId) ? app.exampleShopReviews : [];
  };
}
````

## /shared/js/services/state.js

````javascript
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
````

## /shared/js/styles.js

````javascript
const pages = [
  "home",
  "products",
  "product",
  "cart",
  "checkout",
  "orders",
  "order",
  "pay",
  "login",
  "register",
  "forgot",
  "thai-policy",
  "policy",
  "profile",
  "addresses",
  "coupons",
  "farm",
  "notes",
  "sellers",
  "store",
  "store-reviews",
  "seller",
  "seller-register",
  "search",
  "bestsellers",
  "news",
  "benefits",
];
const links = new Map();
export async function loadPageStyles(page, activate = true) {
  if (!pages.includes(page)) page = "home";
  if (!links.has(page)) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.media = activate ? "all" : "not all";
    link.href = new URL("../../pages/" + page + "/style.css", import.meta.url).href;
    const ready = new Promise((resolve, reject) => {
      link.onload = resolve;
      link.onerror = () => reject(new Error("โหลดรูปแบบหน้าไม่สำเร็จ"));
    });
    document.head.append(link);
    links.set(page, { link, ready });
  }
  await links.get(page).ready;
  if (activate) activatePageStyles(page);
}

export function activatePageStyles(page) {
  for (const [key, { link }] of links) {
    link.disabled = key !== page;
    link.media = key === page ? "all" : "not all";
  }
}
````

## /shared/js/utils/images.js

````javascript
import { app } from "../context.js";

export function register() {
  app.photo = async function photo(f) {
    if (!f?.size) return "";
    if (f.size > 600000 || !/^image\/(jpeg|png|webp)$/.test(f.type))
      throw Error("เลือกรูป JPG PNG หรือ WebP ไม่เกิน 600 KB");
    return new Promise((ok, no) => {
      let r = new FileReader();
      r.onload = () => ok(r.result);
      r.onerror = no;
      r.readAsDataURL(f);
    });
  };
}

export function installInteractions1() {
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
}
````

## /shared/js/utils/pagination.js

````javascript
import { app } from "../context.js";

export function register() {
  app.pageFor = function pageFor(key, count) {
    if (app.catalogPageKey !== key) {
      app.catalogPage = 1;
      app.catalogPageKey = key;
    }
    app.catalogPage = Math.max(
      1,
      Math.min(app.catalogPage, Math.ceil(count / app.catalogPageSize) || 1),
    );
    return (app.catalogPage - 1) * app.catalogPageSize;
  };

  app.catalogPagination = function catalogPagination(count) {
    const pages = Math.ceil(count / app.catalogPageSize);
    if (pages <= 1) return "";
    const button = (page, label) =>
      '<button type="button" data-catalog-page="' +
      page +
      '" ' +
      (page === app.catalogPage ? 'aria-current="page"' : "") +
      ' aria-label="หน้า ' +
      page +
      '">' +
      label +
      "</button>";
    return (
      '<nav class="catalog-pagination" aria-label="หน้ารายการสินค้า">' +
      (app.catalogPage > 1 ? button(app.catalogPage - 1, "‹") : "") +
      Array.from({ length: pages }, (_, i) => button(i + 1, i + 1)).join("") +
      (app.catalogPage < pages ? button(app.catalogPage + 1, "›") : "") +
      "</nav>"
    );
  };
}

export function initializeCatalogPageSize() {
  app.catalogPageSize = 12;
}

export function initializeCatalogPage() {
  app.catalogPage = 1;
}

export function initializeCatalogPageKey() {
  app.catalogPageKey = "";
}
````

## /accounts.py

````python
"""Local KasetMall website and account API. Run python3 accounts.py."""
import hashlib, hmac, json, os, re, secrets, sqlite3, time
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DATA = Path.home() / '.kasetmall'
PORT = 5510
ORIGINS = {f'http://{host}:{port}' for host in ('localhost','127.0.0.1') for port in (5500,PORT)}
os.umask(0o077)
DATA.mkdir(mode=0o700, exist_ok=True)
DB = DATA / 'members.sqlite3'
with sqlite3.connect(DB) as db:
    db.executescript("""
    CREATE TABLE IF NOT EXISTS members(email TEXT PRIMARY KEY, salt BLOB, verifier BLOB, payload TEXT, revision INTEGER);
    CREATE TABLE IF NOT EXISTS sessions(token BLOB PRIMARY KEY, email TEXT, expires REAL);
    CREATE TABLE IF NOT EXISTS attempts(email TEXT, at REAL);
    """)

class Site(SimpleHTTPRequestHandler):
    def end_headers(self):
        if self.headers.get("Origin") in ORIGINS:
            self.send_header("Access-Control-Allow-Origin",self.headers["Origin"])
        self.send_header("Cache-Control","no-store")
        super().end_headers()

    def send_head(self):
        path = Path(self.translate_path(self.path)).resolve()
        if path == ROOT:
            self.path = '/index.html'
        elif path != ROOT/'index.html' and not any(path.is_relative_to(ROOT/d) for d in ('assets','css','js')):
            return self.send_error(404)
        return super().send_head()

    def list_directory(self, path):
        return self.send_error(404)

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header('Access-Control-Allow-Headers','Content-Type, Authorization')
        self.send_header('Access-Control-Allow-Methods','POST')
        self.end_headers()

    def reply(self,status,**data):
        body=json.dumps(data).encode()
        self.send_response(status)
        self.send_header('Content-Type','application/json')
        self.send_header('Content-Length',str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self):
        if self.headers.get('Origin') not in ORIGINS or self.headers.get_content_type() != 'application/json':
            return self.reply(403)
        try:
            size=int(self.headers.get('Content-Length',0))
            if not 0 < size <= 12000000:
                return self.reply(413)
            data=json.loads(self.rfile.read(size))
            if not isinstance(data,dict):
                return self.reply(400)
            with sqlite3.connect(DB, timeout=10) as db:
                db.execute('BEGIN IMMEDIATE')
                status, result=self.account(db,data)
            self.reply(status,**result)
        except (TypeError, ValueError, KeyError):
            self.reply(400)

    def account(self,db,data):
        now=time.time()
        op=self.path
        db.execute('DELETE FROM sessions WHERE expires<=?',(now,))
        if op in ('/api/register','/api/login'):
            email,password=data['email'],data['password']
            if len(email)>254 or not re.fullmatch(r'[^@\s]+@[^@\s]+',email) or not isinstance(password,str) or not 8<=len(password)<=1024:
                return 400,{}
            email=email.strip().lower()
            db.execute('DELETE FROM attempts WHERE at<?',(now-60,))
            if db.execute('SELECT count(*) FROM attempts WHERE email=?',(email,)).fetchone()[0]>=8:
                return 429,{}
            row=db.execute('SELECT salt, verifier, payload, revision FROM members WHERE email=?',(email,)).fetchone()
            salt=row[0] if row else secrets.token_bytes(16)
            verifier=hashlib.pbkdf2_hmac('sha256',password.encode(),salt,600000)
            if op=='/api/register':
                if row:
                    return 409,{}
                payload=data['payload']
                if not isinstance(payload,str):
                    return 400,{}
                db.execute('INSERT INTO members VALUES(?,?,?,?,1)',(email,salt,verifier,payload))
                revision=1
            else:
                if not row or not hmac.compare_digest(verifier,row[1]):
                    db.execute('INSERT INTO attempts VALUES(?,?)',(email,now))
                    return 401,{}
                payload,revision=row[2:]
            token=secrets.token_urlsafe(32)
            db.execute('INSERT INTO sessions VALUES(?,?,?)',(hashlib.sha256(token.encode()).digest(),email,now+86400))
            return 200,dict(token=token,payload=payload,revision=revision)
        token=hashlib.sha256(self.headers.get('Authorization','').removeprefix('Bearer ').encode()).digest()
        session=db.execute('SELECT email FROM sessions WHERE token=?',(token,)).fetchone()
        if not session:
            return 401,{}
        email=session[0]
        if op=='/api/save':
            if not isinstance(data['payload'],str):
                return 400,{}
            changed=db.execute('UPDATE members SET payload=?, revision=revision+1 WHERE email=? AND revision=?',(data['payload'],email,data['revision']))
            if not changed.rowcount:
                return 409,{}
        elif op=='/api/logout':
            db.execute('DELETE FROM sessions WHERE token=?',(token,))
        elif op=='/api/delete':
            db.execute('DELETE FROM members WHERE email=?',(email,))
            db.execute('DELETE FROM sessions WHERE email=?',(email,))
        else:
            return 404,{}
        return 200,{}

if __name__=='__main__':
    os.chdir(ROOT)
    server=ThreadingHTTPServer(('127.0.0.1',PORT),Site)
    print(f'KasetMall http://127.0.0.1:{PORT}',flush=True)
    server.serve_forever()
````

## /README.md

````markdown
# เกษตร Mall Web 2026

เว็บ HTML, CSS และ JavaScript ล้วน ใช้ ES Modules และไม่ต้อง build ก่อนเปิดใช้งาน

## เปิดเว็บในเครื่อง

เปิด HTTP server จากโฟลเดอร์โปรเจกต์ เช่น

```sh
python3 -m http.server 5500
```

เปิด http://127.0.0.1:5500/ ผ่านเบราว์เซอร์ การเปิดด้วย file:// ไม่รองรับการโหลด ES Modules

ระบบสมาชิกเดิมมีตัวช่วย accounts.py ซึ่งใช้พอร์ต 5510 ตามการตั้งค่าเดิม การจัดโครงสร้างครั้งนี้ไม่ได้เปลี่ยนระบบบัญชีหรือรูปแบบข้อมูลที่บันทึกไว้

## โครงสร้าง

- index.html เป็น entry point หน้าแรก
- pages/home/script.js และ style.css เป็นส่วนเฉพาะหน้าแรก
- หน้าอื่นมี pages/<ชื่อหน้า>/index.html, style.css และ script.js
- shared/css/tokens.css เก็บค่าธีมพื้นฐาน
- shared/css/reset.css เก็บการรีเซ็ตพื้นฐาน
- shared/css/layout.css เก็บโครงร่างร่วม
- shared/css/components.css เก็บสไตล์ที่หลายหน้าใช้ร่วมกัน รวมกฎ responsive
- shared/js/components สร้างส่วนร่วม เช่น header, footer, บัญชี, การ์ดสินค้า, รีวิว และป๊อปอัป
- shared/js/services เก็บการทำงานร่วม เช่น บัญชี ตะกร้า การสั่งซื้อ และร้านค้า
- shared/js/utils เก็บ pagination และการจัดการรูป
- shared/js/data เก็บสินค้า คูปอง และข้อมูลตัวอย่าง
- assets/images และ assets/fonts เก็บไฟล์สื่อเดิม

## การเริ่มระบบและการเปลี่ยนหน้า

HTML ทุกหน้าโหลด shared/js/bootstrap.js ด้วย type="module" โดยไม่มี inline script, inline style หรือ event handler ใน HTML

bootstrap.js สร้าง header/footer จาก components เพียงชุดเดียว แล้วลงทะเบียนโมดูลของแต่ละหน้าและบริการที่เกี่ยวข้อง ส่วนเริ่มต้นแต่ละโมดูลใช้ฟังก์ชันชื่อชัดเจน บริการและหน้าต่าง ๆ ใช้ app จาก shared/js/context.js เป็นสถานะร่วมภายใน ES Module และไม่ได้ผูก app ไว้กับ window

หน้าเว็บมี URL ที่เปิดตรงได้ เช่น

- /pages/products/index.html
- /pages/product/index.html?id=4
- /pages/store/index.html?id=shop-2
- /pages/store-reviews/index.html?id=shop-2
- /pages/orders/index.html

ตัว router ใช้ History API เพื่อเปลี่ยนหน้าโดยรักษาสถานะการซื้อ และรองรับปุ่ม Back/Forward เมื่อต้องเปิดรายละเอียดจะส่ง id ผ่าน query string ลิงก์เดิมแบบ #product/4 และ #store/shop-2 ยังเปิดได้

โมดูล JS โหลดผ่าน ES imports เพื่อให้การลงทะเบียนเกิดครั้งเดียว ส่วน CSS เฉพาะหน้าจะโหลดเมื่อเปิดหน้านั้น และเปิดใช้เฉพาะหน้าปัจจุบัน

## การเพิ่มหรือแก้หน้า

1. แก้ฟังก์ชันแสดงผลใน pages/<ชื่อหน้า>/script.js และสไตล์ใน style.css
2. เมื่อส่วนหนึ่งถูกใช้ตั้งแต่สองหน้าขึ้นไป ให้ย้ายไป shared/js/components หรือ shared/js/services และ shared/css/components.css
3. เพิ่มหน้าใหม่ใน navigation.js, styles.js, application.js และนำเข้าที่ bootstrap.js
4. เรียก app.link() สำหรับลิงก์ภายใน เพื่อให้ URL และ browser history ทำงานร่วมกัน
5. ใช้ addEventListener สำหรับ interaction และใช้ class สำหรับรูปลักษณ์

ไฟล์หน้า login/register/forgot ใช้ฟอร์มบัญชีจาก shared/js/components/auth.js หน้า order/pay ใช้รายละเอียดคำสั่งซื้อร่วมกันใน shared/js/components/order-detail.js โดยหน้า pay มี entry ของตัวเองที่เรียกส่วนร่วมนี้

## โค้ดครบทุกไฟล์

docs/FULL_SOURCE.md รวมโครงสร้างไฟล์และเนื้อหาไฟล์ HTML, CSS, JavaScript และตัวช่วย Python ครบ พร้อม path ของแต่ละไฟล์ ไฟล์สื่ออยู่ใน assets ตามเดิม

## ขอบเขตข้อมูลตัวอย่าง

ระบบร้านค้า รีวิว และการติดตามการจัดส่งยังเป็นต้นแบบตาม MARKETPLACE.md การย้ายโครงสร้างไม่ได้เพิ่มระบบชำระเงินจริงหรือบริการหลังบ้านใหม่
````

## /MARKETPLACE.md

````markdown
# Marketplace prototype

The website contains local example stores derived from catalog shop names. This prototype is intended for frontend review and does not dispatch real orders to merchants.

## Pages

- #sellers — store directory and seller entry points
- #store/shop-1 — catalog filtered by store
- #seller-register — seller application form
- #seller — example seller dashboard with a store selector
- #seller/shop-1 — orders for one store

The dashboard can add example orders through “เพิ่มคำสั่งซื้อตัวอย่าง”. These records are marked as sample data. Applications are stored with status pending. No automatic approval is implied.

## Data

Products have shopId. Each order contains shopId, shopName, items, address, base, fee, discount, sum, stage, timestamps, carrier and trackingNumber.

One checkout creates separate orders with a shared paymentId. Payment is displayed as an aggregate of those orders. Confirmation advances unpaid orders from the same checkout to preparation. Delivery fees are charged per store. A fixed discount is distributed proportionally with the remainder assigned to the final order. Free shipping removes all store delivery fees.

After payment, each store updates only its own order. The example seller workflow supports adding a carrier and tracking number, dispatch, and arrival at the destination. Buyers can confirm receipt through the existing order workflow.

Existing orders without shopId or paymentId retain their prior behavior.

## Backend integration work

Replace browser-side store selection with authenticated merchant permissions. Validate product prices, inventory, fees and coupon eligibility on the server. Create checkout and store orders atomically with idempotency. Confirm payment through a verified provider callback, then dispatch each store order through the backend. Seller updates must verify ownership and allowed status transitions. Store registration needs review and approval before publishing products.

The current merchant dashboard reads the active account's stored order data. It is not a shared seller service or an authorization boundary. No payment verification, real carrier integration, or external merchant notification is implemented.
````

## /package-lock.json

````json
{
  "name": "KasetMall",
  "lockfileVersion": 3,
  "requires": true,
  "packages": {}
}
````
