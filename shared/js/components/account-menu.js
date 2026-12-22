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
          app.link("register", "สมัครสมาชิก", "km-register") + app.link("seller-register", "สมัครร้านค้า", "km-seller-register")) +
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
