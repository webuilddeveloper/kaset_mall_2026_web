import { app } from '../../shared/js/context.js';

function node(tag, text, cls) {
  const item = document.createElement(tag);
  if (text) item.textContent = text;
  if (cls) item.className = cls;
  return item;
}
export function shopEditor(shop) {
  const details = node('details', '', 'shop-editor');
  const trigger = node('summary', '', 'shop-edit-trigger');
  const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  icon.setAttribute('viewBox', '0 0 24 24');
  icon.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', 'm16 3 5 5M4 20l5-1L21 7a2.8 2.8 0 0 0-4-4L5 15z');
  icon.append(path);
  trigger.append(icon, node('span', 'แก้ไขร้านค้า'));
  trigger.setAttribute('aria-label', 'แก้ไขข้อมูลร้านค้า');
  details.append(trigger);
  const form = node('form');
  form.dataset.form = 'seller-shop';
  const profile = app.s.sellerProfile || { type: 'individual', documents: [] };
  const grid = node('div', '', 'shop-edit-grid');
  function field(name, title, value, type = 'text', required = false, max = 160) {
    const label = node('label', title);
    const input = node(type === 'textarea' ? 'textarea' : 'input');
    if (type !== 'textarea') input.type = type;
    else input.rows = 3;
    input.name = name;
    if (type !== 'file') { input.value = value || ''; input.defaultValue = value || ''; input.maxLength = max; }
    input.required = required;
    label.append(input);
    grid.append(label);
    return input;
  }
  const logo = field('logo', 'โลโก้ร้าน (JPG, PNG, WebP ไม่เกิน 600 KB)', '', 'file');
  logo.accept = 'image/jpeg,image/png,image/webp';
  const preview = node('img', '', 'shop-logo-preview');
  preview.alt = 'ตัวอย่างโลโก้ร้าน';
  const originalLogo = shop.logoId ? app.accountBase + '/api/product-image/' + shop.logoId : '';
  preview.hidden = !originalLogo;
  if (originalLogo) preview.src = originalLogo;
  logo.closest('label').append(preview);
  let newLogo;
  logo.addEventListener('change', async () => {
    try {
      newLogo = logo.files[0] ? await app.photo(logo.files[0]) : undefined;
      preview.hidden = !(newLogo || originalLogo);
      if (!preview.hidden) preview.src = newLogo || originalLogo;
      alert.textContent = '';
    } catch (error) { logo.value = ''; newLogo = undefined; preview.hidden = !originalLogo; if(originalLogo) preview.src=originalLogo; alert.textContent = error.message; }
  });
  field('shopName', 'ชื่อร้านที่แสดงให้ลูกค้า', shop.name, 'text', true, 100);
  field('description', 'คำแนะนำร้านค้า', shop.description, 'textarea', true, 500);
  field('name', 'ชื่อผู้ติดต่อภายในร้าน', app.s.name, 'text', true, 80);
  field('phone', 'เบอร์ผู้ติดต่อ / ผู้ส่งพัสดุ', app.s.phone, 'tel', true, 10).pattern = '[0-9]{10}';
  field('address', 'ที่อยู่ผู้ส่ง / รับคืนพัสดุ', app.s.shopAddress, 'textarea', true, 500);
  field('publicPhone', 'เบอร์หน้าร้าน (เว้นว่างใช้เบอร์ผู้ติดต่อ)', shop.phone || app.s.phone, 'tel', false, 20);
  field('publicEmail', 'อีเมลติดต่อบนหน้าร้าน (ไม่บังคับ)', shop.contactEmail, 'email', false, 254);
  field('legalName', 'ชื่อผู้ประกอบการ / นิติบุคคล', profile.legalName || app.s.name, 'text', true);
  field('businessNumber', 'เลขทะเบียนนิติบุคคล (ถ้ามี)', profile.businessNumber, 'text', profile.type === 'company', 13).pattern = '[0-9]{13}';
  field('bankName', 'ธนาคาร (ไม่บังคับ)', profile.bankName);
  field('bankHolder', 'ชื่อบัญชีรับเงิน (ไม่บังคับ)', profile.bankHolder);
  field('bankNumber', 'เลขบัญชีรับเงิน (ไม่บังคับ)', profile.bankNumber, 'text', false, 30).pattern = '[0-9 -]{6,30}';
  form.append(grid);
  const docs = node('section', '', 'shop-edit-docs');
  docs.append(node('h4', 'ส่งเอกสารฉบับใหม่'), node('p', 'ไม่เลือกไฟล์จะเก็บฉบับเดิมไว้ เอกสารเป็นข้อมูลส่วนตัว การส่งไฟล์ยังไม่ถือว่าผ่านการตรวจสอบ'));
  const types = [['identityDocument','เอกสารยืนยันตัวตน'],['businessDocument','เอกสารประกอบธุรกิจ'],['bankDocument','หลักฐานบัญชีรับเงิน'],['licenseDocument','เอกสารประกอบสินค้า']];
  for (const [type,title] of types) {
    const label = node('label', title);
    const input = node('input'); input.type='file'; input.name=type;input.accept='application/pdf,image/jpeg,image/png';
    const old = profile.documents?.find(d=>d.type===type);
    label.append(node('span', old ? 'ไฟล์เดิม · '+old.name : 'ยังไม่มีเอกสาร'),input);
    docs.append(label);
  }
  docs.append(node('p','PDF, JPG หรือ PNG ไฟล์ละไม่เกิน 1 MB'));
  const alert = node('div'); alert.setAttribute('role','alert');alert.setAttribute('aria-live','polite');
  const actions = node('div','','inventory-form-actions');
  const cancel=node('button','ยกเลิก','soft');cancel.type='button';cancel.addEventListener('click',()=>{form.reset();newLogo=undefined;preview.hidden=!originalLogo;if(originalLogo)preview.src=originalLogo;alert.textContent='';form.closest('details').open=false;});
  const submit=node('button','บันทึกข้อมูลร้าน','cta');submit.type='submit';actions.append(cancel,submit);
  form.append(docs,alert,actions);details.append(form);
  form.addEventListener('submit',async event=>{
    event.preventDefault();event.stopImmediatePropagation();
    if(submit.disabled)return;
    submit.disabled=true;cancel.disabled=true;alert.textContent='';
    const account=app.member;
    try {
      const data=Object.fromEntries(new FormData(form));
      const documents=[...(profile.documents||[])];
      let documentsChanged=false;
      for(const [type]of types){
        const file=form.elements[type].files[0];if(!file?.size)continue;
        if(file.size>1000000 || !['application/pdf','image/jpeg','image/png'].includes(file.type))throw Error('เอกสารต้องเป็น PDF, JPG หรือ PNG ไม่เกิน 1 MB');
        const content=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(Error('อ่านเอกสารไม่ได้'));r.readAsDataURL(file);});
        const index=documents.findIndex(d=>d.type===type);
        const entry={type,name:file.name,mime:file.type,content};
        if(index<0)documents.push(entry);else documents[index]=entry;
        documentsChanged=true;
      }
      const changed=documentsChanged || data.legalName.trim()!==(profile.legalName||app.s.name) || data.businessNumber.trim()!==(profile.businessNumber||'') || ['bankName','bankHolder','bankNumber'].some(k=>data[k].trim()!==(profile[k]||''));
      const next={...app.s,name:data.name.trim(),phone:data.phone,shopAddress:data.address.trim(),sellerProfile:{...profile,legalName:data.legalName.trim(),businessNumber:data.businessNumber.trim(),bankName:data.bankName.trim(),bankHolder:data.bankHolder.trim(),bankNumber:data.bankNumber.trim(),documents,verification:changed?'pending_review':profile.verification||'not_verified',...(changed?{submittedAt:new Date().toISOString()}: {})}};
      const update={name:data.shopName.trim(),description:data.description.trim(),phone:data.publicPhone.trim() || data.phone.trim(),contactEmail:data.publicEmail.trim()};
      // Read the selected logo again so submitting immediately after selection is safe.
      if(logo.files[0])update.logo=await app.photo(logo.files[0]);
      await app.writing;
      if(app.member!==account)return;
      const write=app.persist(account,JSON.stringify(next),undefined,undefined,update);
      app.writing=write.catch(()=>{});
      await write;
      if(app.member!==account)return;
      app.s=next;form.closest('details').open=false;
      try { await app.refreshMarket(); } catch { Object.assign(shop,update); }
      app.render();app.toast(changed?'บันทึกข้อมูลแล้ว สถานะรอตรวจสอบ':'บันทึกข้อมูลร้านแล้ว');
    } catch(error){alert.textContent=error.message;}finally{submit.disabled=false;cancel.disabled=false;}
  });
  return details;
}
