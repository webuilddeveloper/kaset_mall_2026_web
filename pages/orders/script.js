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
