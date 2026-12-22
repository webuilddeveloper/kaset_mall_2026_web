import { app } from "../context.js";

export function register() {
  app.mainPopup = function mainPopup(message, options = {}) {
    return new Promise((resolve) => {
      const previous = document.activeElement;
      const dialog = document.createElement("dialog");
      dialog.className = "main-popup";
      dialog.setAttribute("aria-labelledby", "main-popup-title");
      dialog.innerHTML =
        '<form method="dialog"><button class="popup-close" value="cancel" aria-label="ปิด">×</button><span class="popup-symbol">?</span><h2 id="main-popup-title">ยืนยันการดำเนินการ</h2><p></p><div class="popup-actions"><button value="cancel" autofocus>ยกเลิก</button><button value="confirm">ยืนยัน</button></div></form>';
      dialog.querySelector("form").addEventListener("submit", (event) => {
        event.preventDefault();
        event.stopPropagation();
        dialog.close(event.submitter?.value || "cancel");
      });
      dialog.querySelector("p").textContent = message;
      if (options.title) dialog.querySelector("h2").textContent = options.title;
      if (options.symbol) dialog.querySelector(".popup-symbol").textContent = options.symbol;
      if (options.cancelLabel)
        dialog.querySelector('.popup-actions [value="cancel"]').textContent = options.cancelLabel;
      if (options.confirmLabel)
        dialog.querySelector('.popup-actions [value="confirm"]').textContent = options.confirmLabel;
      document.body.append(dialog);
      dialog.addEventListener(
        "close",
        () => {
          const accepted = dialog.returnValue === "confirm";
          dialog.remove();
          previous?.focus({ preventScroll: true });
          resolve(accepted);
        },
        { once: true },
      );
      dialog.addEventListener("click", (event) => {
        if (event.target === dialog) {
          const r = dialog.getBoundingClientRect();
          if (
            event.clientX < r.left ||
            event.clientX > r.right ||
            event.clientY < r.top ||
            event.clientY > r.bottom
          )
            dialog.close("cancel");
        }
      });
      dialog.showModal();
    });
  };
}
