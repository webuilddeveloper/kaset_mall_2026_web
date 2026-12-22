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
