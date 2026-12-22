import { farmOptions } from "./options.js";
import { app } from "../../shared/js/context.js";

function optionMarkup(values, placeholder = "กรุณาเลือก") {
  return (
    `<option value="" disabled selected>${placeholder}</option>` +
    values.map((value) => `<option value="${value}">${value}</option>`).join("")
  );
}
function selectField(name, label, values, placeholder, disabled = false) {
  return `<label>${label}<select name="${name}" required ${disabled ? "disabled" : ""}>${optionMarkup(values, placeholder)}</select></label>`;
}
function toggleOther(form, name, visible) {
  const target = form.querySelector(`[data-other="${name}"]`);
  if (visible && !target.hidden) return;
  target.hidden = !visible;
  target.innerHTML = visible
    ? app.field(name + "Other", "โปรดระบุเพิ่มเติม", "", "text", 'required maxlength="80"')
    : "";
}
export function register() {
  document.addEventListener("click", (event) => {
    if (!event.target.closest('[data-do="farm-new"]')) return;
    delete app.s.farm;
    app.update();
  });
  document.addEventListener("submit", async (event) => {
    const form = event.target;
    if (!form.matches('[data-form="farm-claim"]')) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    const submit = form.querySelector('[type="submit"]');
    if (submit.disabled) return;
    const index = Number(form.elements.address.value);
    const address = app.s.addresses[index];
    if (!address || !app.s.farm) return app.toast("กรุณาเลือกที่อยู่จัดส่ง");
    submit.disabled = true;
    const account = app.member;
    const snapshot = app.s.farm;
    try {
      if (!(await app.mainPopup("บันทึกคำขอรับปุ๋ย " + Math.min(10, Number(snapshot.area)) + " กระสอบ ตามที่อยู่ที่เลือกหรือไม่?", { title: "ยืนยันคำขอรับปุ๋ย", confirmLabel: "ยืนยันคำขอ" }))) return;
      if (app.member !== account || app.s.farm !== snapshot || !form.isConnected) return;
      const request = { ...snapshot, id: "FERT-" + crypto.randomUUID().slice(0, 8).toUpperCase(), address, bags: Math.min(10, Number(snapshot.area)), createdAt: new Date().toISOString(), status: "recorded" };
      const next = { ...app.s, farm: { ...snapshot, request }, farmRequests: [...(app.s.farmRequests || []), request] };
      if (account && !account.temporary) {
        await app.writing;
        if (app.member !== account) return;
        const writing = app.persist(account, JSON.stringify(next));
        app.writing = writing.catch(() => {});
        await writing;
      }
      if (app.member !== account) return;
      app.s = next;
      app.render();
      app.toast("บันทึกคำขอรับปุ๋ยแล้ว");
    } catch (error) {
      form.querySelector('[role="alert"]').textContent = error.message;
    } finally {
      submit.disabled = false;
    }
  }, true);
  document.addEventListener("change", (event) => {
    const form = event.target.closest('form[data-form="farm"]');
    if (!form) return;
    const { name, value } = event.target;
    if (name === "kind") {
      const crop = form.elements.crop;
      crop.innerHTML = optionMarkup(farmOptions.products[value] || []);
      crop.disabled = false;
      toggleOther(form, "kind", value === "อื่น ๆ");
      toggleOther(form, "crop", false);
    }
    if (name === "crop") toggleOther(form, "crop", value === "อื่น ๆ");
    if (name === "trend") {
      const reasons = farmOptions.reasons[value] || [];
      form.querySelector(".farm-reasons").hidden = !reasons.length;
      form.querySelector(".farm-reason-options").innerHTML = reasons
        .map(
          (reason) =>
            `<label><input type="checkbox" name="reason" value="${reason}"><span>${reason}</span></label>`,
        )
        .join("");
      toggleOther(form, "reason", false);
    }
    if (name === "reason")
      toggleOther(
        form,
        "reason",
        [...form.querySelectorAll('[name="reason"]:checked')].some(
          (input) => input.value === "อื่น ๆ",
        ),
      );
  });
  app.farmFormData = function (form) {
    const data = new FormData(form);
    const trend = data.get("trend");
    const reasons = data.getAll("reason");
    if (farmOptions.reasons[trend] && !reasons.length) {
      app.toast("กรุณาเลือกเหตุผลอย่างน้อย 1 ข้อ");
      form.querySelector('[name="reason"]').focus();
      return null;
    }
    const selected = (name) =>
      data.get(name) === "อื่น ๆ" ? data.get(name + "Other").trim() : data.get(name);
    if (
      ["kind", "crop"].some((name) => !selected(name)) ||
      (reasons.includes("อื่น ๆ") && !data.get("reasonOther").trim())
    ) {
      app.toast("กรุณาระบุรายละเอียดเพิ่มเติม");
      return null;
    }
    return {
      kind: selected("kind"),
      crop: selected("crop"),
      area: Number(data.get("area")),
      trend,
      reason: reasons
        .map((reason) => (reason === "อื่น ๆ" ? data.get("reasonOther").trim() : reason))
        .join("、"),
    };
  };
  app.farm = function farm() {
    const request = app.s.farm?.request;
    if (request) return app.box("รับปุ๋ยฟรี", `<section class="farm-success" role="status"><span class="farm-success-icon" aria-hidden="true">✓</span><h2>บันทึกคำขอเรียบร้อยแล้ว</h2><p>เลขอ้างอิง <strong>${app.esc(request.id)}</strong></p><div class="farm-estimate"><span>จำนวนปุ๋ยโดยประมาณ</span><strong>${request.bags} <small>กระสอบ</small></strong></div><dl><div><dt>วันที่บันทึก</dt><dd>${app.esc(new Date(request.createdAt).toLocaleString("th-TH"))}</dd></div><div><dt>ผลผลิตหลัก</dt><dd>${app.esc(request.crop)}</dd></div><div><dt>ที่อยู่จัดส่ง</dt><dd>${app.esc(request.address)}</dd></div></dl><p class="farm-disclaimer">บันทึกข้อมูลคำขอแล้ว ยังไม่มีการตรวจสิทธิ์ อนุมัติ หรือจัดส่งปุ๋ยจริง${app.member?.temporary ? " ข้อมูลบัญชีชั่วคราวอยู่ในเซสชันนี้" : ""}</p><div class="farm-actions">${app.link("home", "กลับหน้าหลัก", "cta")}${app.btn("farm-new", "กรอกข้อมูลใหม่", "soft")}</div></section>`);
    return app.box(
      "รับปุ๋ยฟรี",
      app.s.farm
        ? `<div class="farm-result"><div class="farm-estimate"><span>จำนวนปุ๋ยโดยประมาณ</span><strong>${Math.min(10, app.s.farm.area)} <small>กระสอบ</small></strong></div><dl>${Object.entries(
            {
              kind: "ประเภทการเกษตร",
              crop: "ผลผลิตหลัก",
              area: "พื้นที่ (ไร่)",
              trend: "แนวโน้มการผลิต",
              reason: "เหตุผล",
            },
          )
            .map(
              ([key, label]) =>
                `<div><dt>${label}</dt><dd>${app.esc(app.s.farm[key] || "—")}</dd></div>`,
            )
            .join(
              "",
            )}</dl><div class="farm-address"><h3>เลือกที่อยู่จัดส่ง</h3><p>ตรวจสอบข้อมูลและที่อยู่ก่อนยืนยันคำขอ</p>${app.s.addresses.length ? `<form data-form="farm-claim"><label>ที่อยู่รับปุ๋ย<select name="address" required>${app.s.addresses.map((address, i) => '<option value="' + i + '">' + app.esc(address) + '</option>').join("")}</select></label><p class="farm-disclaimer">จำนวนนี้เป็นการประมาณจากข้อมูลที่กรอก ยังไม่มีการตรวจสิทธิ์หรือยืนยันการจัดส่ง</p><div role="alert" aria-live="polite"></div><button class="cta" type="submit">ยืนยันคำขอรับปุ๋ย</button></form>` : '<p class="farm-empty-address">กรุณาเพิ่มที่อยู่จัดส่งก่อนยืนยันคำขอ</p>'}</div><div class="farm-actions">${app.link("addresses/farm", app.s.addresses.length ? "เพิ่ม / แก้ไขที่อยู่" : "เพิ่มที่อยู่จัดส่ง", "soft")}${app.btn("recalc", "แก้ไขข้อมูลการเกษตร", "soft")}</div>`
        : `<form data-form="farm" class="farm-form">
          <p class="farm-intro">เลือกข้อมูลการเกษตรของคุณ เพื่อคำนวณจำนวนปุ๋ย 1 กระสอบต่อไร่ สูงสุด 10 กระสอบ</p>
          ${selectField("kind", "ประเภทการเกษตร", Object.keys(farmOptions.products))}
          <div data-other="kind" hidden></div>
          ${selectField("crop", "ผลผลิตหลัก", [], "เลือกประเภทการเกษตรก่อน", true)}
          <div data-other="crop" hidden></div>
          ${app.field("area", "พื้นที่ทำเกษตร (ไร่)", 1, "number", 'min="1" step="1" required')}
          ${selectField("trend", "ผลผลิตเทียบกับรอบก่อน", ["ดีขึ้น", "ใกล้เคียงเดิม", "ลดลง"])}
          <fieldset class="farm-reasons" hidden><legend>เหตุผล <small>เลือกได้มากกว่า 1 ข้อ</small></legend><div class="farm-reason-options"></div><div data-other="reason" hidden></div></fieldset>
          <button class="cta" type="submit">คำนวณจำนวนกระสอบ</button>
        </form>`,
    );
  };
}
