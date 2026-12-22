import { app } from "../../shared/js/context.js";

export function register() {
  app.profile = function profile() {
    const avatar = app.s.avatar
      ? '<img src="' + app.esc(app.s.avatar) + '" alt="">'
      : app.esc(Array.from(app.s.name.trim())[0] || "K");
    return `<section class="account-card">
 <form data-form="profile">
 <div class="account-person"><label class="avatar-picker"><span id="avatarPreview">${avatar}</span><i>${app.accountIcons.camera}</i><input type="file" name="avatar" aria-label="เปลี่ยนรูปโปรไฟล์" accept="image/jpeg,image/png,image/webp"></label>
 <div><strong>${app.esc(app.s.name)}</strong><div>กรมส่งเสริมการเกษตร</div>
 <span class="identity">${app.s.temporary ? "โปรไฟล์ชั่วคราว" : "บัญชีอีเมล"}</span></div></div>
 <div class="account-details"><h2>ข้อมูลส่วนตัว</h2>
 ${app.s.temporary ? '<div class="temp-note">หากต้องการเก็บข้อมูล ให้กรอกอีเมลและตั้งรหัสผ่านด้านล่างก่อนออกจากระบบ</div>' : ""}
 <div class="account-fields">
 ${app.field("name", "ชื่อและนามสกุล", app.s.name, "text", 'required maxlength="80" autocomplete="name"')}
 ${app.field("email", "อีเมล", app.s.email, "email", app.s.temporary ? 'placeholder="ระบุอีเมล" autocomplete="email"' : "readonly")}
 ${app.field("phone", "เบอร์โทรศัพท์", app.s.phone, "tel", 'pattern="[0-9]{10}" maxlength="10" autocomplete="tel" placeholder="เบอร์โทรศัพท์ 10 หลัก"')}
 ${app.field("birth", "วันเกิด", app.s.birth, "date", 'max="' + app.date() + '"')}
 </div>
 ${app.s.temporary ? `<fieldset class="keep-profile"><legend>สร้างบัญชีด้วยอีเมล</legend><div class="account-fields">${app.field("localPass", "ตั้งรหัสผ่าน", "", "password", 'minlength="8" placeholder="อย่างน้อย 8 ตัวอักษร" autocomplete="new-password"')}${app.field("localRepeat", "ยืนยันรหัสผ่าน", "", "password", 'autocomplete="new-password"')}</div><p>ครั้งต่อไปเข้าใช้ด้วยอีเมลและรหัสผ่าน หากเว้นว่างจะใช้ได้เฉพาะครั้งนี้</p></fieldset>` : ""}
 <div class="account-buttons"><button type="reset" class="soft">ยกเลิก</button><button type="submit" class="cta">บันทึกการเปลี่ยนแปลง</button></div></div>
 </form><div class="profile-shipping">${app.shippingCard("profile")}</div></section>
 ${app.s.temporary ? "" : '<details class="account-delete"><summary>จัดการบัญชี</summary><button data-do="clear">ลบบัญชีนี้</button></details>'}`;
  };
}
