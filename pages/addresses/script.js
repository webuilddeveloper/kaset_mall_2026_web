import { app } from "../../shared/js/context.js";

export function register() {
  app.addresses = function addresses() {
    const choosing = app.id === "checkout";
    const editing = app.sub !== undefined;
    const formTitle = editing ? "แก้ไขที่อยู่" : "เพิ่มที่อยู่ใหม่";
    const addressForm =
      '<form data-form="address">' +
      app.addressKeys
        .map((n, i) =>
          app.field(
            "a" + i,
            n,
            app.s.addresses[app.sub]?.split(" · ")[i] ?? ([app.s.name, app.s.phone][i] || ""),
            "text",
            i === 1
              ? 'required pattern="[0-9]{10}"'
              : i === 7
                ? 'required pattern="[0-9]{5}"'
                : [3, 8].includes(i)
                  ? ""
                  : "required",
          ),
        )
        .join("") +
      '<div class="address-actions">' +
      '<button class="cta" type="submit">' +
      (choosing ? "บันทึกและใช้ที่อยู่นี้" : "บันทึกที่อยู่") +
      "</button></div></form>";
    const list = app.s.addresses.map(app.addressChoice).join("");
    if (!choosing)
      return app.box("ที่อยู่จัดส่ง", list + "<h3>" + formTitle + "</h3>" + addressForm);
    return app.box(
      "เลือกที่อยู่จัดส่ง",
      '<div class="delivery-book">' +
        (list ? "<p>เลือกที่อยู่สำหรับคำสั่งซื้อนี้</p>" + list : "") +
        "<details " +
        (editing || !list ? "open" : "") +
        "><summary>" +
        formTitle +
        "</summary>" +
        addressForm +
        "</details></div>",
    );
  };
}
