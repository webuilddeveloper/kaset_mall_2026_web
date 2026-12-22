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
