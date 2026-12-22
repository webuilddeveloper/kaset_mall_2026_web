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
