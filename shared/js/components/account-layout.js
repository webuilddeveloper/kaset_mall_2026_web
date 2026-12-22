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
