import { app } from "../../shared/js/context.js";
export function register() {
  document.addEventListener("change", (event) => {
    if (!event.target.matches('form[data-form="seller-register"] [name="sellerType"]')) return;
    const company = event.target.value === "company";
    const field = event.target.form.elements.businessNumber;
    field.required = company;
    field.closest("label").firstChild.textContent = company ? "เลขทะเบียนนิติบุคคล (13 หลัก)" : "เลขทะเบียนนิติบุคคล (ถ้ามี)";
  });
  app.sellerRegister = () => {
    const field = (name, title, attrs = "", type = "text") => app.field(name, title, "", type, attrs);
    const doc = (name, title) => `<label class="seller-document">${title}<input type="file" name="${name}" accept="application/pdf,image/jpeg,image/png"><span>PDF, JPG หรือ PNG ไม่เกิน 1 MB</span></label>`;
    return `<section class="seller-registration">
      <div class="seller-register-heading"><span>เริ่มต้นขายกับเกษตร Mall</span><h2>สมัครร้านค้า</h2><p>เตรียมข้อมูลผู้ขาย ร้านค้า และที่อยู่จัดส่งให้ครบ</p></div>
      <form data-form="seller-register">
        <fieldset><legend>1. บัญชีและผู้ติดต่อ</legend><p>ใช้อีเมลนี้สำหรับเข้าสู่ศูนย์ผู้ขาย</p><div class="registration-grid">
          ${field("name", "ชื่อ–นามสกุลผู้ติดต่อ", 'required maxlength="80" autocomplete="name"')}
          ${field("phone", "เบอร์โทรศัพท์ติดต่อร้าน (แสดงบนหน้าร้าน)", 'required pattern="[0-9]{10}" maxlength="10" autocomplete="tel"', "tel")}
          ${field("email", "อีเมลสำหรับเข้าสู่ระบบ", 'required autocomplete="username"', "email")}
          ${field("secret", "รหัสผ่าน", 'required minlength="8" autocomplete="new-password"', "password")}
          ${field("repeat", "ยืนยันรหัสผ่าน", 'required minlength="8" autocomplete="new-password"', "password")}
        </div></fieldset>
        <fieldset><legend>2. ข้อมูลผู้ประกอบการและร้านค้า</legend><p>ชื่อร้านและคำแนะนำร้านจะแสดงให้ลูกค้าเห็น</p><div class="registration-grid">
          <label>ประเภทผู้ขาย<select name="sellerType" required><option value="individual">บุคคลธรรมดา</option><option value="company">นิติบุคคล</option></select></label>
          ${field("legalName", "ชื่อผู้ประกอบการ / ชื่อนิติบุคคล", 'required maxlength="160"')}
          ${field("shopName", "ชื่อร้านค้า", 'required maxlength="100"')}
          <label>หมวดสินค้าหลัก<select name="sellerCategory" required>${app.categories.map(c => '<option value="' + app.esc(c.id) + '">' + app.esc(c.name) + '</option>').join("")}</select></label>
          <label class="registration-wide">แนะนำร้านค้า<textarea name="description" required maxlength="500" rows="3"></textarea></label>
          ${field("businessNumber", "เลขทะเบียนนิติบุคคล (ถ้ามี)", 'pattern="[0-9]{13}" maxlength="13" inputmode="numeric"')}
        </div></fieldset>
        <fieldset><legend>3. ที่อยู่รับและคืนพัสดุ</legend><p>ใช้เป็นที่อยู่ผู้ส่งบนใบปะหน้าพัสดุ กรุณาระบุที่อยู่ที่ติดต่อได้</p>
          <label>ที่อยู่ร้าน / ที่อยู่รับคืนพัสดุ<textarea name="address" required maxlength="500" rows="3" placeholder="บ้านเลขที่ ถนน ตำบล/แขวง อำเภอ/เขต จังหวัด รหัสไปรษณีย์"></textarea></label>
        </fieldset>
        <fieldset><legend>4. ข้อมูลรับเงินและเอกสาร</legend><p>เลือกกรอกได้ ระบบยังไม่รองรับการตรวจเอกสารหรือโอนเงินให้ผู้ขาย</p>
          <details class="seller-documents"><summary>เพิ่มข้อมูลบัญชีและแนบเอกสาร</summary><div class="registration-grid">
              ${field("bankName", "ธนาคาร", 'maxlength="80"')}
              ${field("bankHolder", "ชื่อเจ้าของบัญชี", 'maxlength="160"')}
              ${field("bankNumber", "เลขบัญชี", 'pattern="[0-9 -]{6,30}" maxlength="30" inputmode="numeric"')}
            </div>
            <p>แนวทางเอกสารที่ควรเตรียม</p><ul><li>บุคคลธรรมดา — เอกสารยืนยันตัวตนและหลักฐานบัญชีรับเงิน</li><li>นิติบุคคล — หนังสือรับรองนิติบุคคล เอกสารผู้มีอำนาจลงนาม และหลักฐานบัญชีในนามนิติบุคคล</li><li>เอกสารประกอบการจำหน่ายตามประเภทสินค้าที่เกี่ยวข้อง</li></ul>
            <p>ในระบบทดสอบนี้ แนะนำให้ใช้เอกสารตัวอย่าง การแนบไฟล์ยังไม่ใช่การยืนยันตัวตน</p>
            ${doc("identityDocument", "เอกสารยืนยันตัวตน")}
            ${doc("businessDocument", "เอกสารประกอบธุรกิจ")}
            ${doc("bankDocument", "หลักฐานบัญชีรับเงิน")}
            ${doc("licenseDocument", "เอกสารประกอบสินค้า")}
          </details>
        </fieldset>
        <label class="seller-agreement"><input type="checkbox" name="sellerAgreement" required><span>ฉันรับรองว่าข้อมูลร้านค้าถูกต้อง และได้อ่าน ${app.link("policy", "นโยบายการใช้งาน", "")}</span></label>
        <div role="alert" aria-live="polite"></div><button type="submit" class="cta">สมัครและเข้าสู่ศูนย์ผู้ขาย</button>
      </form><div class="switch-member">มีบัญชีร้านค้าแล้ว? ${app.link("login", "เข้าสู่ระบบ", "")}</div>
    </section>`;
  };
}
