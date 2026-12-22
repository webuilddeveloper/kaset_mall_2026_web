import { app } from "../context.js";

export function register() {
  app.auth = function auth() {
    if (app.route === "forgot")
      return app.box(
        "ลืมรหัสผ่าน",
        "<p>ระบบยังไม่รองรับการส่งอีเมลกู้คืน โปรดตรวจสอบรหัสผ่านที่บันทึกไว้ในตัวจัดการรหัสผ่านของคุณ</p>" +
          app.link("login", "กลับไปเข้าสู่ระบบ"),
      );
    const reg = app.route === "register";
    return `<section class="access">${reg ? '<div class="access-art"><img src="assets/images/sprout-farmer.png" alt="น้องต้นกล้า มาสคอตเกษตร Mall"></div>' : ""}<div class="access-body">
 <img class="seal" src="${app.logo}" alt="เกษตร Mall">
 <h2>${reg ? "สมัครสมาชิก" : "ยินดีต้อนรับกลับ"}</h2><p>${reg ? "สร้างบัญชีเกษตร Mall" : "เข้าสู่ระบบด้วยบัญชีผู้ซื้อหรือร้านค้า"}</p>
 <form data-form="${app.route}">
 ${reg ? app.field("name", "ชื่อและนามสกุล", "", "text", 'required autocomplete="name" maxlength="80"') + app.field("phone", "เบอร์โทรศัพท์", "", "tel", 'required autocomplete="tel" pattern="[0-9]{10}"') : ""}
 ${app.field("email", "อีเมล", "", "email", 'required autocomplete="username" placeholder="name@example.com"')}
 <label>รหัสผ่าน<div class="passline"><input required name="secret" type="password" minlength="8" autocomplete="${reg ? "new" : "current"}-password" placeholder="อย่างน้อย 8 ตัวอักษร"><button type="button" data-do="reveal">แสดง</button></div></label>
 ${reg ? app.field("repeat", "ยืนยันรหัสผ่าน", "", "password", 'required autocomplete="new-password"') + '<label><input type="checkbox" required> ยอมรับ ' + app.link("policy", "นโยบายการใช้งาน", "") + "</label>" : app.link("forgot", "ลืมรหัสผ่าน?", "forgot-link")}
 <div role="alert"></div><button class="cta" type="submit">${reg ? "สมัครสมาชิก" : "เข้าสู่ระบบ"}</button></form>
 ${reg ? "" : '<div class="or">หรือ</div><button type="button" class="thaid" data-do="thaid" aria-describedby="thai-info"><img src="assets/images/icon_thaid.png" alt="">เข้าสู่ระบบด้วย ThaiD</button><div id="thai-info">เริ่มด้วยโปรไฟล์ชั่วคราว ไม่มีการยืนยันตัวตนกับ ThaID</div>'}
 <div class="switch-member">${reg ? "มีบัญชีอยู่แล้ว? " : "ยังไม่มีบัญชี? "}${app.link(reg ? "login" : "register", reg ? "เข้าสู่ระบบ" : "สมัครสมาชิก", "")}</div>
 </div></section>`;
  };
}
