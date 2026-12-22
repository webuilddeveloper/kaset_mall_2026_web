import { app } from "../context.js";

export function register() {
  app.shippingDestination = function shippingDestination() {
    return app.s.addresses.includes(app.selectedShipping)
      ? app.selectedShipping
      : app.s.addresses[0];
  };

  app.addressChoice = function addressChoice(address, i) {
    const checkoutMode = app.id === "checkout";
    const selected = i === (checkoutMode ? app.s.addresses.indexOf(app.shippingDestination()) : 0);
    const [name, phone, ...parts] = address.split(" · ");
    const label = selected
      ? checkoutMode
        ? "เลือกแล้ว"
        : "ที่อยู่หลัก"
      : checkoutMode
        ? "ส่งที่นี่"
        : "ตั้งเป็นที่อยู่หลัก";
    return `<div class="address-option ${selected ? "selected" : ""}">
 <button type="button" class="address-pick" aria-pressed="${selected}" data-do="${checkoutMode ? "pickAddress" : "default"}" data-v="${i}">
 <span class="address-mark" aria-hidden="true">${selected ? "✓" : ""}</span>
 <span><b>${app.esc(name)}</b> · ${app.esc(phone)}<span class="address-text">${app.esc(parts.filter(Boolean).join(" "))}</span></span>
 <span class="address-tag">${label}</span></button>
 <div class="address-tools">${app.link("addresses/" + (app.id || "book") + "/" + i, "แก้ไข", "manage")}${app.btn("delete", "ลบ", "remove-address", i)}</div></div>`;
  };

  app.shippingCard = function shippingCard(origin) {
    const destination = origin === "checkout" ? app.shippingDestination() : app.s.addresses[0];
    const [recipient, phone, ...parts] = (destination || "").split(" · ");
    return `<div class="ship-card"><div class="order-head"><h3>ที่อยู่จัดส่งหลัก</h3>${app.link("addresses/" + origin, app.s.addresses.length ? "เปลี่ยน" : "เพิ่มที่อยู่", "manage")}</div>
 ${recipient ? `<b>${app.esc(recipient)}</b> · ${app.esc(phone)}<div>${app.esc(parts.filter(Boolean).join(" "))}</div>` : `<div>${app.esc(app.s.name)} ${app.esc(app.s.phone)}</div>ยังไม่ได้เพิ่มที่อยู่จัดส่ง`}</div>`;
  };
}

export function initializeAddressKeys() {
  app.addressKeys = [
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
}

export function initializeSelectedShipping() {
  app.selectedShipping = null;
}
