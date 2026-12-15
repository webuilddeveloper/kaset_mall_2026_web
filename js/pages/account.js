const addressKeys = [
  "ผู้รับ",
  "โทรศัพท์",
  "บ้านเลขที่",
  "ถนน",
  "ตำบล",
  "อำเภอ",
  "จังหวัด",
  "รหัสไปรษณีย์",
  "หมายเหตุ",
];
function box(t, b) {
  return '<div class="narrow panel"><h2>' + t + "</h2>" + b + "</div>";
}
function auth() {
  if (route === "forgot")
    return box(
      "ลืมรหัสผ่าน",
      "<p>ระบบยังไม่รองรับการส่งอีเมลกู้คืน โปรดตรวจสอบรหัสผ่านที่บันทึกไว้ในตัวจัดการรหัสผ่านของคุณ</p>" +
        link("login", "กลับไปเข้าสู่ระบบ"),
    );
  const reg = route === "register";
  return `<section class="access">${reg ? '<div class="access-art"><img src="assets/images/sprout-farmer.png" alt="น้องต้นกล้า มาสคอตเกษตร Mall"></div>' : ''}<div class="access-body">
 <img class="seal" src="${logo}" alt="เกษตร Mall">
 <h2>${reg ? "สมัครสมาชิก" : "ยินดีต้อนรับกลับ"}</h2><p>${reg ? "สร้างบัญชีเกษตร Mall" : "เข้าสู่ระบบเพื่อจัดการบัญชีและตะกร้าของคุณ"}</p>
 <form data-form="${route}">
 ${reg ? field("name", "ชื่อและนามสกุล", "", "text", 'required autocomplete="name" maxlength="80"') + field("phone", "เบอร์โทรศัพท์", "", "tel", 'required autocomplete="tel" pattern="[0-9]{10}"') : ""}
 ${field("email", "อีเมล", "", "email", 'required autocomplete="username" placeholder="name@example.com"')}
 <label>รหัสผ่าน<div class="passline"><input required name="secret" type="password" minlength="8" autocomplete="${reg ? "new" : "current"}-password" placeholder="อย่างน้อย 8 ตัวอักษร"><button type="button" data-do="reveal">แสดง</button></div></label>
 ${reg ? field("repeat", "ยืนยันรหัสผ่าน", "", "password", 'required autocomplete="new-password"') + '<label><input type="checkbox" required> ยอมรับ ' + link("policy", "นโยบายการใช้งาน", "") + "</label>" : link("forgot", "ลืมรหัสผ่าน?", "forgot-link")}
 <div role="alert"></div><button class="cta" type="submit">${reg ? "สมัครสมาชิก" : "เข้าสู่ระบบ"}</button></form>
 ${reg ? "" : '<div class="or">หรือ</div><button type="button" class="thaid" data-do="thaid" aria-describedby="thai-info"><img src="assets/images/icon_thaid.png" alt="">เข้าสู่ระบบด้วย ThaiD</button><div id="thai-info">เริ่มด้วยโปรไฟล์ชั่วคราว ไม่มีการยืนยันตัวตนกับ ThaID</div>'}
 <div class="switch-member">${reg ? "มีบัญชีอยู่แล้ว? " : "ยังไม่มีบัญชี? "}${link(reg ? "login" : "register", reg ? "เข้าสู่ระบบ" : "สมัครสมาชิก", "")}</div>
 </div></section>`;
}
const accountIcons = {
  "geo-alt":
    '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-geo-alt" viewBox="0 0 16 16">\n  <path d="M12.166 8.94c-.524 1.062-1.234 2.12-1.96 3.07A32 32 0 0 1 8 14.58a32 32 0 0 1-2.206-2.57c-.726-.95-1.436-2.008-1.96-3.07C3.304 7.867 3 6.862 3 6a5 5 0 0 1 10 0c0 .862-.305 1.867-.834 2.94M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10"/>\n  <path d="M8 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4m0 1a3 3 0 1 0 0-6 3 3 0 0 0 0 6"/>\n</svg>',
  person:
    '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-person" viewBox="0 0 16 16">\n  <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"/>\n</svg>',
  "box-seam":
    '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-box-seam" viewBox="0 0 16 16">\n  <path d="M8.186 1.113a.5.5 0 0 0-.372 0L1.846 3.5l2.404.961L10.404 2zm3.564 1.426L5.596 5 8 5.961 14.154 3.5zm3.25 1.7-6.5 2.6v7.922l6.5-2.6V4.24zM7.5 14.762V6.838L1 4.239v7.923zM7.443.184a1.5 1.5 0 0 1 1.114 0l7.129 2.852A.5.5 0 0 1 16 3.5v8.662a1 1 0 0 1-.629.928l-7.185 2.874a.5.5 0 0 1-.372 0L.63 13.09a1 1 0 0 1-.63-.928V3.5a.5.5 0 0 1 .314-.464z"/>\n</svg>',
  "ticket-perforated":
    '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-ticket-perforated" viewBox="0 0 16 16">\n  <path d="M4 4.85v.9h1v-.9zm7 0v.9h1v-.9zm-7 1.8v.9h1v-.9zm7 0v.9h1v-.9zm-7 1.8v.9h1v-.9zm7 0v.9h1v-.9zm-7 1.8v.9h1v-.9zm7 0v.9h1v-.9z"/>\n  <path d="M1.5 3A1.5 1.5 0 0 0 0 4.5V6a.5.5 0 0 0 .5.5 1.5 1.5 0 1 1 0 3 .5.5 0 0 0-.5.5v1.5A1.5 1.5 0 0 0 1.5 13h13a1.5 1.5 0 0 0 1.5-1.5V10a.5.5 0 0 0-.5-.5 1.5 1.5 0 0 1 0-3A.5.5 0 0 0 16 6V4.5A1.5 1.5 0 0 0 14.5 3zM1 4.5a.5.5 0 0 1 .5-.5h13a.5.5 0 0 1 .5.5v1.05a2.5 2.5 0 0 0 0 4.9v1.05a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5v-1.05a2.5 2.5 0 0 0 0-4.9z"/>\n</svg>',
  bell: '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-bell" viewBox="0 0 16 16">\n  <path d="M8 16a2 2 0 0 0 2-2H6a2 2 0 0 0 2 2M8 1.918l-.797.161A4 4 0 0 0 4 6c0 .628-.134 2.197-.459 3.742-.16.767-.376 1.566-.663 2.258h10.244c-.287-.692-.502-1.49-.663-2.258C12.134 8.197 12 6.628 12 6a4 4 0 0 0-3.203-3.92zM14.22 12c.223.447.481.801.78 1H1c.299-.199.557-.553.78-1C2.68 10.2 3 6.88 3 6c0-2.42 1.72-4.44 4.005-4.901a1 1 0 1 1 1.99 0A5 5 0 0 1 13 6c0 .88.32 4.2 1.22 6"/>\n</svg>',
  "shield-check":
    '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-shield-check" viewBox="0 0 16 16">\n  <path d="M5.338 1.59a61 61 0 0 0-2.837.856.48.48 0 0 0-.328.39c-.554 4.157.726 7.19 2.253 9.188a10.7 10.7 0 0 0 2.287 2.233c.346.244.652.42.893.533q.18.085.293.118a1 1 0 0 0 .101.025 1 1 0 0 0 .1-.025q.114-.034.294-.118c.24-.113.547-.29.893-.533a10.7 10.7 0 0 0 2.287-2.233c1.527-1.997 2.807-5.031 2.253-9.188a.48.48 0 0 0-.328-.39c-.651-.213-1.75-.56-2.837-.855C9.552 1.29 8.531 1.067 8 1.067c-.53 0-1.552.223-2.662.524zM5.072.56C6.157.265 7.31 0 8 0s1.843.265 2.928.56c1.11.3 2.229.655 2.887.87a1.54 1.54 0 0 1 1.044 1.262c.596 4.477-.787 7.795-2.465 9.99a11.8 11.8 0 0 1-2.517 2.453 7 7 0 0 1-1.048.625c-.28.132-.581.24-.829.24s-.548-.108-.829-.24a7 7 0 0 1-1.048-.625 11.8 11.8 0 0 1-2.517-2.453C1.928 10.487.545 7.169 1.141 2.692A1.54 1.54 0 0 1 2.185 1.43 63 63 0 0 1 5.072.56"/>\n  <path d="M10.854 5.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7.5 7.793l2.646-2.647a.5.5 0 0 1 .708 0"/>\n</svg>',
  "box-arrow-right":
    '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-box-arrow-right" viewBox="0 0 16 16">\n  <path fill-rule="evenodd" d="M10 12.5a.5.5 0 0 1-.5.5h-8a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 .5.5v2a.5.5 0 0 0 1 0v-2A1.5 1.5 0 0 0 9.5 2h-8A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h8a1.5 1.5 0 0 0 1.5-1.5v-2a.5.5 0 0 0-1 0z"/>\n  <path fill-rule="evenodd" d="M15.854 8.354a.5.5 0 0 0 0-.708l-3-3a.5.5 0 0 0-.708.708L14.293 7.5H5.5a.5.5 0 0 0 0 1h8.793l-2.147 2.146a.5.5 0 0 0 .708.708z"/>\n</svg>',
  "chevron-right":
    '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-chevron-right" viewBox="0 0 16 16">\n  <path fill-rule="evenodd" d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708"/>\n</svg>',
  camera:
    '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-camera" viewBox="0 0 16 16">\n  <path d="M15 12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h1.172a3 3 0 0 0 2.12-.879l.83-.828A1 1 0 0 1 6.827 3h2.344a1 1 0 0 1 .707.293l.828.828A3 3 0 0 0 12.828 5H14a1 1 0 0 1 1 1zM2 4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-1.172a2 2 0 0 1-1.414-.586l-.828-.828A2 2 0 0 0 9.172 2H6.828a2 2 0 0 0-1.414.586l-.828.828A2 2 0 0 1 3.172 4z"/>\n  <path d="M8 11a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5m0 1a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M3 6.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0"/>\n</svg>',
};
function accountLayout(content) {
 const menus = memberMenus();
 return `<div class="account-layout">
 <aside class="account-menu">
 <h2>บัญชีของฉัน</h2>
 ${menus.map(([path, iconName, label, count]) => `<a href="#${path}" ${path === route ? 'aria-current="page"' : ""}>${accountIcons[iconName]}${label}${count === undefined ? "" : `<b>${count}</b>`}</a>`).join("")}
 <button data-do="logout">${accountIcons["box-arrow-right"]}ออกจากระบบ</button>
 </aside>
 <div class="member-content">${content}</div></div>`;
}
function profile() {
  const avatar = s.avatar
    ? '<img src="' + esc(s.avatar) + '" alt="">'
    : esc(Array.from(s.name.trim())[0] || "K");
  return `<section class="account-card">
 <form data-form="profile">
 <div class="account-person"><label class="avatar-picker"><span id="avatarPreview">${avatar}</span><i>${accountIcons.camera}</i><input type="file" name="avatar" aria-label="เปลี่ยนรูปโปรไฟล์" accept="image/jpeg,image/png,image/webp"></label>
 <div><strong>${esc(s.name)}</strong><div>กรมส่งเสริมการเกษตร</div>
 <span class="identity">${s.temporary ? "โปรไฟล์ชั่วคราว" : "บัญชีอีเมล"}</span></div></div>
 <div class="account-details"><h2>ข้อมูลส่วนตัว</h2>
 ${s.temporary ? '<div class="temp-note">หากต้องการเก็บข้อมูล ให้กรอกอีเมลและตั้งรหัสผ่านด้านล่างก่อนออกจากระบบ</div>' : ""}
 <div class="account-fields">
 ${field("name", "ชื่อและนามสกุล", s.name, "text", 'required maxlength="80" autocomplete="name"')}
 ${field("email", "อีเมล", s.email, "email", s.temporary ? 'placeholder="ระบุอีเมล" autocomplete="email"' : "readonly")}
 ${field("phone", "เบอร์โทรศัพท์", s.phone, "tel", 'pattern="[0-9]{10}" maxlength="10" autocomplete="tel" placeholder="เบอร์โทรศัพท์ 10 หลัก"')}
 ${field("birth", "วันเกิด", s.birth, "date", 'max="' + date() + '"')}
 </div>
 ${s.temporary ? `<fieldset class="keep-profile"><legend>สร้างบัญชีด้วยอีเมล</legend><div class="account-fields">${field("localPass", "ตั้งรหัสผ่าน", "", "password", 'minlength="8" placeholder="อย่างน้อย 8 ตัวอักษร" autocomplete="new-password"')}${field("localRepeat", "ยืนยันรหัสผ่าน", "", "password", 'autocomplete="new-password"')}</div><p>ครั้งต่อไปเข้าใช้ด้วยอีเมลและรหัสผ่าน หากเว้นว่างจะใช้ได้เฉพาะครั้งนี้</p></fieldset>` : ""}
 <div class="account-buttons"><button type="reset" class="soft">ยกเลิก</button><button type="submit" class="cta">บันทึกการเปลี่ยนแปลง</button></div></div>
 </form><div class="profile-shipping">${shippingCard("profile")}</div></section>
 ${s.temporary ? "" : '<details class="account-delete"><summary>จัดการบัญชี</summary><button data-do="clear">ลบบัญชีนี้</button></details>'}`;
}
document.addEventListener("reset", (e) => {
  if (e.target.dataset.form === "profile") {
    e.preventDefault();
    render();
  }
});
document.addEventListener("change", async (e) => {
  const input = e.target;
  if (input.name !== "avatar" || input.form?.dataset.form !== "profile") return;
  try {
    const url = await photo(input.files[0]);
    if (url && input.isConnected) {
      const img = new Image();
      img.src = url;
      img.alt = "รูปโปรไฟล์ใหม่";
      document.getElementById("avatarPreview").replaceChildren(img);
    }
  } catch (err) {
    input.value = "";
    toast(err.message);
  }
});
let selectedShipping = null;
function shippingDestination() {
  return s.addresses.includes(selectedShipping) ? selectedShipping : s.addresses[0];
}
function addressChoice(address,i){
 const checkoutMode=id==="checkout";
 const selected=i===(checkoutMode? s.addresses.indexOf(shippingDestination()):0);
 const [name,phone,...parts]=address.split(" · ");
 const label=selected?(checkoutMode?"เลือกแล้ว":"ที่อยู่หลัก"):(checkoutMode?"ส่งที่นี่":"ตั้งเป็นที่อยู่หลัก");
 return `<div class="address-option ${selected?'selected':''}">
 <button type="button" class="address-pick" aria-pressed="${selected}" data-do="${checkoutMode?'pickAddress':'default'}" data-v="${i}">
 <span class="address-mark" aria-hidden="true">${selected?'✓':''}</span>
 <span><b>${esc(name)}</b> · ${esc(phone)}<span class="address-text">${esc(parts.filter(Boolean).join(' '))}</span></span>
 <span class="address-tag">${label}</span></button>
 <div class="address-tools">${link("addresses/"+(id||"book")+"/"+i,"แก้ไข","manage")}${btn("delete","ลบ","remove-address",i)}</div></div>`
}
function shippingCard(origin) {
  const destination = origin === "checkout" ? shippingDestination() : s.addresses[0];
  const [recipient, phone, ...parts] = (destination || "").split(" · ");
  return `<div class="ship-card"><div class="order-head"><h3>ที่อยู่จัดส่งหลัก</h3>${link("addresses/" + origin, s.addresses.length ? "เปลี่ยน" : "เพิ่มที่อยู่", "manage")}</div>
 ${recipient ? `<b>${esc(recipient)}</b> · ${esc(phone)}<div>${esc(parts.filter(Boolean).join(" "))}</div>` : `<div>${esc(s.name)} ${esc(s.phone)}</div>ยังไม่ได้เพิ่มที่อยู่จัดส่ง`}</div>`;
}
function addresses() {
  const choosing = id === "checkout";
  const editing = sub !== undefined;
  const formTitle = editing ? "แก้ไขที่อยู่" : "เพิ่มที่อยู่ใหม่";
  const addressForm =
      '<form data-form="address">' +
      addressKeys
        .map((n, i) =>
          field(
            "a" + i,
            n,
            s.addresses[sub]?.split(" · ")[i] ?? ([s.name, s.phone][i] || ""),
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
      (choosing ? "บันทึกและใช้ที่อยู่นี้" : "บันทึกที่อยู่") + "</button></div></form>";
  const list = s.addresses.map(addressChoice).join("");
  if (!choosing) return box("ที่อยู่จัดส่ง", list + "<h3>" + formTitle + "</h3>" + addressForm);
  return box("เลือกที่อยู่จัดส่ง",
    '<div class="delivery-book">' +
    (list ? '<p>เลือกที่อยู่สำหรับคำสั่งซื้อนี้</p>' + list : "") +
    '<details ' + (editing || !list ? "open" : "") + '><summary>' + formTitle +
    '</summary>' + addressForm + '</details></div>');
}
function couponTicket(c,i){
const owned=i===undefined||s.coupons.some(x=>x.name===c.name)
return `<div class="voucher"><div class="voucher-value">${accountIcons['ticket-perforated']}<strong>${esc(c.discount)}</strong></div><div class="voucher-info"><b>${esc(c.name)}</b><div>${c.minimumOrderTotal?'ซื้อขั้นต่ำ '+money(c.minimumOrderTotal):'ไม่มีขั้นต่ำ'}</div>${c.eligibleKeywords.length?`<div>${esc(c.eligibleKeywords.join(' · '))}</div>`:''}</div>${owned?'<span>✓ '+(i===undefined?'เก็บแล้ว':'มีแล้ว')+'</span>':btn("collect","เก็บ","cta",i)}</div>`
}
function coupons(){
const claimed=s.last===date(),done=claimed?s.days:s.days%dailyRewards.length
const current=claimed?done-1:done
const today=dailyRewards[current]
return `<div class="coupon-page"><h2>คูปองวันนี้</h2>
<section class="reward-week"><div class="reward-top"><div><strong>${claimed?'รับแล้ววันนี้':'เช็กอินรับ'} · ${today.discount}</strong><div>วันที่ ${current+1} จาก 7 วัน · ${today.minimumOrderTotal?'ซื้อขั้นต่ำ '+money(today.minimumOrderTotal):'ไม่มีขั้นต่ำ'}</div></div>
${claimed?'<span>✓ เช็กอินแล้ว</span>':btn("claim","เช็กอินวันนี้")}</div>
<div class="reward-days">${dailyRewards.map((r,i)=>`<div class="${i<done?'earned':i===current?'today':''}"><span>${i===current?'วันนี้':'วันที่ '+(i+1)}</span>${i<done?checkoutIcons['check-circle-fill']:i===2?checkoutIcons.truck:accountIcons['ticket-perforated']}<b>${r.discount}</b></div>`).join('')}</div></section>
<h3>คูปองของฉัน <span>${s.coupons.length}</span></h3>
${s.coupons.length?`<div class="voucher-list">${s.coupons.map(c=>couponTicket(c)).join('')}</div>`:'<div class="voucher-empty">ยังไม่มีคูปอง เช็กอินหรือเลือกเก็บคูปองด้านล่างได้เลย</div>'}
<h3>เก็บคูปอง</h3><div class="voucher-list">${offers.map(couponTicket).join('')}</div></div>`
}

function farm() {
  return box(
    "รับปุ๋ยฟรี",
    s.farm
      ? `<div class="farm-result"><div class="farm-estimate"><span>จำนวนปุ๋ยโดยประมาณ</span><strong>${Math.min(10, s.farm.area)} <small>กระสอบ</small></strong></div><dl>${Object.entries({kind:"ประเภทการเกษตร",crop:"ผลผลิตหลัก",area:"พื้นที่ (ไร่)",trend:"แนวโน้มการผลิต",reason:"เหตุผล"}).map(([key,label])=>`<div><dt>${label}</dt><dd>${esc(s.farm[key] || "—")}</dd></div>`).join("")}</dl><div class="farm-address"><b>ที่อยู่จัดส่ง</b><p>${esc(s.addresses[0] || "ยังไม่ได้เพิ่มที่อยู่จัดส่ง")}</p></div><div class="farm-actions">${link("addresses","จัดการที่อยู่")}${btn("recalc","คำนวณใหม่")}</div></div>`
      : form(
          "farm",
          field("kind", "ประเภทการเกษตร") +
            field("crop", "ผลผลิตหลัก") +
            field(
              "area",
              "พื้นที่ (ไร่) • 1 กระสอบต่อไร่ สูงสุด 10",
              1,
              "number",
              'min="1" required',
            ) +
            field("trend", "แนวโน้มการผลิต") +
            field("reason", "เหตุผล"),
          "คำนวณจำนวนกระสอบ",
        ),
  );
}
function notices() {
  const unread = s.notes.filter(n => !n.read).length;
  const date = new Intl.DateTimeFormat("th-TH", {dateStyle:"medium", timeStyle:"short"});
  const rows = s.notes.map((n,i) => {
    const coupon = n.t.includes("คูปอง");
    const order = n.t.includes("KM");
    const icon = coupon ? "ticket-perforated" : order ? "box-seam" : "bell";
    const label = coupon ? "คูปอง" : order ? "คำสั่งซื้อ" : "ทั่วไป";
    const message = esc(n.t.replace(/ \(ในเครื่อง\)$/, ""));
    const tag = n.read ? "div" : "button";
    return `<li class="notice-row ${n.read ? "" : "fresh"}">
      <${tag} class="notice-body" ${n.read ? "" : 'type="button" data-do="seen" data-v="'+i+'" title="ทำเครื่องหมายว่าอ่านแล้ว"'}>
        <span class="notice-icon ${coupon ? "voucher-icon" : ""}">${accountIcons[icon]}</span>
        <span class="notice-text"><span class="notice-meta">${label}${n.read ? "" : '<b>ใหม่</b>'}
        ${n.createdAt ? '<time>'+date.format(n.createdAt)+'</time>' : ""}</span>${message}</span>
      </${tag}>
      <button type="button" class="notice-delete" data-do="delnote" data-v="${i}" aria-label="ลบการแจ้งเตือน ${message}" title="ลบการแจ้งเตือน">
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/></svg>
      </button></li>`;
  }).join("");
  return `<section class="notice-center">
    <div class="notice-top"><h2>การแจ้งเตือน</h2>
    ${unread ? '<button type="button" data-do="read">อ่านทั้งหมด</button>' : ""}</div>
    ${rows ? `<div class="notice-summary" role="status">${accountIcons.bell}${unread ? "ยังไม่ได้อ่าน "+unread+" รายการ" : "อ่านครบแล้ว"}</div><ul>${rows}</ul>` :
    `<div class="notice-empty"><span class="notice-icon">${accountIcons.bell}</span><strong>ยังไม่มีการแจ้งเตือน</strong>เมื่อมีความเคลื่อนไหวของคำสั่งซื้อหรือคูปองใหม่ คุณจะเห็นที่นี่</div>`}
  </section>`;
}
let historyAI = [];
const dock = document.querySelector("#dock"),
  launcher = document.querySelector("#assistant");
let busyAI = false;
function toggleChat(open) {
  dock.hidden = !open;
  launcher.hidden = open;
  launcher.setAttribute("aria-expanded", String(open));
  if (!open) return launcher.focus({ preventScroll: true });
  if (!dock.firstChild) drawChat();
  dock.querySelector("input").focus({ preventScroll: true });
}
launcher.onclick = () => toggleChat(true);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !dock.hidden) toggleChat(false);
});
function drawChat() {
  const draft = busyAI ? "" : dock.querySelector("input")?.value || "";
  dock.classList.toggle("night", !!s.dark);
  dock.innerHTML = `<div class="chatbar"><img src="${pic("ai-assistant.png")}" alt=""><b>ผู้ช่วยเกษตร AI</b><button data-do="closeChat" aria-label="ปิดแชท">×</button></div>
 <div class="tools">${btn("new", "แชทใหม่", "")}${btn("dark", "สลับสี", "")}${btn("forget", "ล้างประวัติ", "")}</div>
 <div class="messages" aria-live="polite">
 <small>คำถามส่งไปยังบริการ AI โปรดอย่าส่งข้อมูลส่วนตัว</small>
 ${historyAI.length ? historyAI.map((m, i) => `<div class="bubble ${m.role}">${esc(m.content)}${references(m.sources)}${m.role === "assistant" ? btn("copy", "คัดลอก", "soft", i) : ""}</div>`).join("") : `<div class="bubble">สวัสดีครับ วันนี้อยากให้ช่วยเรื่องอะไรครับ?</div>${(s.recent.length ? s.recent : ["มีสินค้าเกษตรหมวดใดบ้าง", "ใช้คูปองอย่างไร"]).map((q) => btn("ask", esc(q), "soft", q)).join("")}`}
 <div class="pending"></div><div role="alert" class="chat-error"></div></div>
 <form data-form="ai"><input required name="question" placeholder="พิมพ์คำถาม…" aria-label="คำถาม" autocomplete="off"><button class="cta">ส่ง</button></form>`;
  dock.querySelector("input").value = draft;
  dock.querySelector(".messages").scrollTop = 1e6;
}
function references(list) {
  if (!Array.isArray(list)) return "";
  return list
    .map((x) => {
      if (/^https:\/\//i.test(x.url))
        return `<p><a target="_blank" rel="noopener" href="${esc(x.url)}">${esc(x.label || x.title || "เอกสารอ้างอิง")} ↗</a></p>`;
      const path = x.docId
        ? "/" + encodeURIComponent(x.docId)
        : x.referenceId
          ? "?referenceId=" + encodeURIComponent(x.referenceId)
          : x.filePath
            ? "?filePath=" + encodeURIComponent(x.filePath)
            : "";
      return path
        ? '<p><a target="_blank" rel="noopener" href="https://gateway.we-builds.com/kaset-mall-api/reference' +
            esc(path) +
            '">' +
            icon("file-text") +
            " " +
            esc(x.title || x.fileName || "เอกสารอ้างอิง") +
            "</a></p>"
        : "";
    })
    .join("");
}

function usagePolicy() {
  const thai = route === "thai-policy";
  return `<section class="narrow panel thai-policy policy-page">
 <h2>นโยบายการใช้งานเกษตร Mall</h2>
 <div class="terms" tabindex="0" aria-label="รายละเอียดนโยบาย">
 <p>โปรดอ่านเงื่อนไขการใช้เว็บไซต์และวิธีจัดการข้อมูลของคุณก่อนใช้บริการ</p>
 ${thai ? "<small>ThaiD</small>" : ""} <small>ข้อมูลส่วนบุคคล</small> <small>ความปลอดภัย</small>
 <h3>1. ขอบเขตบริการ</h3><p>เว็บไซต์ใช้สำหรับค้นหาสินค้าเกษตร ดูราคา อ่านข่าว ตรวจสอบสิทธิประโยชน์ และจัดเตรียมรายการสินค้า เมื่อสมัครสมาชิกหรือกดยอมรับ คุณยอมรับเงื่อนไขการใช้งานที่แสดงในหน้านี้</p>
 <h3>2. บัญชีผู้ใช้</h3><p>บัญชีอีเมลเก็บข้อมูลแบบเข้ารหัสในฐานข้อมูลของเซิร์ฟเวอร์บนเครื่องนี้ บัญชีเดิมที่เก็บในเบราว์เซอร์ยังใช้ได้ในเบราว์เซอร์เดิม โปรไฟล์ที่เปิดจากปุ่ม ThaiD เป็นโปรไฟล์ชั่วคราว ไม่มีการยืนยันตัวตนกับ ThaID และหากต้องการเก็บข้อมูล ให้กรอกอีเมลและตั้งรหัสผ่านด้านล่างก่อนออกจากระบบ</p>
 <h3>3. ข้อมูลที่ใช้</h3><p>เว็บไซต์ใช้ชื่อ อีเมล เบอร์โทรศัพท์ วันเกิด และรูปที่คุณระบุเพื่อแสดงโปรไฟล์ ใช้ที่อยู่ ตะกร้า คูปอง และรายการที่บันทึกเพื่อคำนวณและแสดงรายละเอียดการสั่งซื้อ</p>
 <h3>4. การจัดเก็บและความปลอดภัย</h3><p>บัญชีใหม่ใช้ที่อยู่อีเมลระบุบัญชีในฐานข้อมูล SQLiteและเข้ารหัสเนื้อหาโปรไฟล์ด้วยกุญแจที่สร้างจากรหัสผ่าน โปรดใช้รหัสผ่านเฉพาะและออกจากระบบเมื่อใช้เครื่องร่วมกับผู้อื่น ปัจจุบันไม่มีบริการรีเซ็ตรหัสผ่านทางอีเมล</p>
 <h3>5. ราคาและรายการสินค้า</h3><p>ราคา จำนวนสินค้า ค่าจัดส่ง และยอดรวมใช้ประกอบการวางแผน การยืนยันคำสั่งซื้อเก็บข้อมูลในเครื่องเท่านั้น ไม่ส่งไปยังร้านค้า ไม่ตัดเงิน และไม่เริ่มการจัดส่ง</p>
 <h3>6. คูปองและสิทธิประโยชน์</h3><p>การเช็กอินและเก็บคูปองบันทึกในบัญชีที่ใช้อยู่ การคำนวณจำนวนปุ๋ยเป็นเพียงการประมาณการ ไม่ถือเป็นการยื่นคำขอหรือการอนุมัติสิทธิ์ โปรดตรวจสอบเงื่อนไขกับผู้จัดโครงการ</p>
 <h3>7. ข่าวสารและการแจ้งเตือน</h3><p>เว็บไซต์ดึงข่าวและสิทธิประโยชน์จากบริการภายนอก และอาจแสดงสำเนาที่บันทึกไว้หากเชื่อมต่อไม่ได้ ข้อความในเมนูกระดิ่งเป็นการแจ้งเตือนภายในเว็บไซต์ คุณสามารถอ่านหรือลบข้อความได้</p>
 <h3>8. ผู้ช่วย AI และบริการภายนอก</h3><p>เมื่อส่งคำถาม เว็บไซต์ส่งข้อความและประวัติสนทนาล่าสุดไม่เกิน 6 ข้อความไปยังบริการ AI และเก็บคำถามล่าสุดไว้ในบัญชีที่ใช้งาน อย่าส่งรหัสผ่าน เลขประจำตัว หรือข้อมูลส่วนตัว โปรดตรวจสอบคำตอบกับแหล่งอ้างอิงก่อนนำไปใช้</p>
 <h3>9. การแก้ไขและลบข้อมูล</h3><p>คุณแก้ไขข้อมูลส่วนตัวและที่อยู่ได้ในบัญชีของฉัน หากต้องการลบบัญชีอีเมล ให้เลือกจัดการบัญชี แล้วเลือกลบบัญชีนี้ การล้างข้อมูลเบราว์เซอร์จะลบบัญชีเดิมที่เก็บไว้เฉพาะในเบราว์เซอร์ แต่ไม่ลบบัญชีที่สมัครบนเซิร์ฟเวอร์</p>
 <h3>10. การเปลี่ยนแปลงและสอบถามข้อมูล</h3><p>โปรดตรวจสอบนโยบายหน้านี้เมื่อบริการมีการเปลี่ยนแปลง สำหรับข้อสงสัยเกี่ยวกับข่าวหรือโครงการของกรมส่งเสริมการเกษตร ดูช่องทางติดต่อได้ที่ <a href="https://www.doae.go.th/" target="_blank" rel="noopener">เว็บไซต์กรมส่งเสริมการเกษตร ↗</a></p></div>
 ${thai ? '<button class="cta" data-do="thaiAccept">ยอมรับและเข้าสู่ระบบ</button><a class="soft" href="#login">ยังไม่ยอมรับ</a>' : ""}</section>`;
}

function memberMenus() {
  const menus = [
    ["profile", "person", "ข้อมูลส่วนตัว"],
    ["orders", "box-seam", "คำสั่งซื้อ", s.orders.length],
    ["addresses", "geo-alt", "ที่อยู่จัดส่ง", s.addresses.length],
    ["coupons", "ticket-perforated", "คูปองของฉัน", s.coupons.length],
    ["policy", "shield-check", "นโยบายการใช้งาน"],
  ];
  return menus;
}
function memberLinks(side) {
  const menus = memberMenus();
  return (
    '<div class="km-links">' +
    menus
      .map(([path, key, label, count]) =>
        link(
          path,
          accountIcons[key] +
            label +
            (side && count !== undefined ? "<b>" + count + "</b>" : ""),
          side && path === "orders" ? "km-active" : "",
        ),
      )
      .join("") +
    '</div><div class="km-access">' +
    (s.user
      ? btn("logout", accountIcons["box-arrow-right"] + "ออกจากระบบ", "km-out")
      : link("login", "เข้าสู่ระบบ", "km-login") +
        link("register", "สมัครสมาชิก", "km-register")) +
    "</div>"
  );
}
const memberTrigger = document.querySelector('.actions a[href="#profile"]');
const memberPanel = document.createElement("div");
memberPanel.className = "km-pop";
memberPanel.id = "memberPanel";
memberTrigger.after(memberPanel);
memberTrigger.setAttribute("aria-controls", memberPanel.id);
function toggleMember(open) {
  memberPanel.hidden = !open;
  memberTrigger.setAttribute("aria-expanded", String(open));
  memberPanel.innerHTML = open
    ? '<div class="km-greet"><b>' +
      esc(s.user ? s.name || "บัญชีของฉัน" : "ยินดีต้อนรับสู่เกษตร Mall") +
      "</b><div>จัดการบัญชีและคำสั่งซื้อของคุณ</div></div>" +
      memberLinks(false)
    : "";
}
toggleMember(false);
memberTrigger.addEventListener("click", (e) => {
  e.preventDefault();
  toggleMember(memberPanel.hidden);
});
document.addEventListener("click", (e) => {
  if (
    !memberPanel.hidden &&
    !memberTrigger.contains(e.target) &&
    (!memberPanel.contains(e.target) || e.target.closest("a,button"))
  )
    toggleMember(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !memberPanel.hidden) {
    toggleMember(false);
    memberTrigger.focus();
  }
});
