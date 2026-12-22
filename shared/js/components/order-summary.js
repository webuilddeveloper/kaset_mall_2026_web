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
