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
