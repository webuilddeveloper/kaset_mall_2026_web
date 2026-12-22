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
