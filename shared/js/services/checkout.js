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
    if (o.stage === 2 && o.shopId?.startsWith("local-"))
      return app.btn("moveOrder", "กดรับสินค้า", "cta", 2);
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
