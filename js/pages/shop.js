const catalogPageSize = 12;
let catalogPage = 1, catalogPageKey = "";
function pageFor(key, count) {
  if (catalogPageKey !== key) { catalogPage = 1; catalogPageKey = key; }
  catalogPage = Math.max(1, Math.min(catalogPage, Math.ceil(count / catalogPageSize) || 1));
  return (catalogPage - 1) * catalogPageSize;
}
function catalogPagination(count) {
  const pages = Math.ceil(count / catalogPageSize);
  if (pages <= 1) return "";
  const button = (page, label) => '<button type="button" data-catalog-page="'+page+'" '+(page===catalogPage?'aria-current="page"':'')+' aria-label="หน้า '+page+'">'+label+'</button>';
  return '<nav class="catalog-pagination" aria-label="หน้ารายการสินค้า">'+
    (catalogPage>1?button(catalogPage-1,"‹"):"")+
    Array.from({length:pages},(_,i)=>button(i+1,i+1)).join("")+
    (catalogPage<pages?button(catalogPage+1,"›"):"")+'</nav>';
}
document.addEventListener("click", event => {
  const button = event.target.closest("[data-catalog-page]");
  if (!button) return;
  catalogPage = Number(button.dataset.catalogPage);
  if (document.querySelector("#workspace .product-results")) {
    render();
    document.querySelector("#workspace .result-count")?.scrollIntoView({block:"start"});
  } else {
    showPreview(/^cat[1-4]$/.test(route) ? route.slice(3) : null);
    previewList.scrollIntoView({block:"start"});
  }
});
function grid(list) {
  const cards = route === "bestsellers" ? document.querySelectorAll("#best-track .product") : previewCards;
  const byLink = new Map(Array.from(cards, card => [card.hash, card.outerHTML]));
  return '<div class="four product-results">' +
    list.map(p => byLink.get("#product/" + p.id)).join("") + "</div>";
}
function tile(r, img, t, d = "") {
  return link(
    r,
    img +
      "<div><b>" +
      t +
      "</b>" +
      (d ? "<small>" + d + "</small>" : "") +
      "</div>" +
      icon("chevron-right"),
    route === "products" && r === "products/" + id ? "tile selected" : "tile",
  );
}
function cats() {
  return (
    '<div class="cats">' +
    categories
      .map((c) =>
        tile("products/" + c.id, '<img src="' + c.img + '" alt="">', c.name),
      )
      .join("") +
    "</div>"
  );
}
function listing() {
  // Older links indexed subcategories across the entire catalog.
  if (!id && sub) {
    const name = [...new Set(products.map((p) => p.subcategory))][
      Number(sub) - 1
    ];
    const match = products.find((p) => p.subcategory === name);
    if (match) {
      id = match.type;
      const names = [
        ...new Set(
          products.filter((p) => p.type === id).map((p) => p.subcategory),
        ),
      ];
      sub = String(names.indexOf(name) + 1);
      history.replaceState(history.state, "", "#products/" + id + "/" + sub);
    }
  }
  const category = cat(id);
  const items = category
    ? products.filter((p) => p.type === category.id)
    : products;
  const names = [...new Set(items.map((p) => p.subcategory))];
  const selected = category && names[Number(sub) - 1];
  const visible = selected
    ? items.filter((p) => p.subcategory === selected)
    : items;
  const base = "products/" + category?.id;
  const filters = category
    ? '<div class="subfilters" role="group" aria-label="หมวดหมู่ย่อย">' +
      link(base, "ทั้งหมด", selected ? "soft" : "cta") +
      names
        .map((name, i) =>
          link(base + "/" + (i + 1), name, selected === name ? "cta" : "soft"),
        )
        .join("") +
      "</div>"
    : "";
  return (
    title(category?.name || "สินค้าทั้งหมด") +
    cats() +
    filters +
    '<div class="result-count">' +
    esc(selected || category?.name || "สินค้าทั้งหมด") +
    " · " +
    visible.length +
    " รายการ</div>" +
    grid(visible.slice(pageFor("listing/"+id+"/"+sub, visible.length), catalogPage * catalogPageSize)) +
    catalogPagination(visible.length)
  );
}
function detail(p) {
  if (!p) return listing();
  return (
    title(p.subcategory) +
    '<div class="split"><div class="panel">' +
    image(p, "detail") +
    '</div><div class="panel"><small>' +
    esc(p.shopName) +
    "</small><h2>" +
    esc(p.name) +
    '</h2><p class="price">' +
    money(p.price) +
    '</p><div class="stock-count" data-empty="' + (p.stock === 0) + '">' +
    accountIcons["box-seam"] + ' คงเหลือ <strong>' + p.stock + '</strong> ชิ้น</div><p>' +
    esc(p.description) + "</p>" +
    (p.stock
      ? form(
          "add",
          field(
            "q",
            "จำนวน",
            1,
            "number",
            'required min="1" max="' + p.stock + '"',
          ) + '<button class="soft me-2" name="buy" value="1">ซื้อเลย</button>',
          "เพิ่มลงตะกร้า",
        )
      : "สินค้าหมด") +
    "</div></div>" +
    title("รีวิวสินค้า") +
    (s.reviews
      .filter((r) => r.ids.includes(p.id))
      .map(
        (r) =>
          '<div class="panel">' +
          esc(r.rating) +
          " / 5 · " +
          esc(r.text) +
          (r.photo ? '<img class="thumb" src="' + r.photo + '">' : "") +
          "</div>",
      )
      .join("") || "ยังไม่มีรีวิว")
  );
}
function summary(q) {
  return ["ราคาสินค้า", "ค่าจัดส่ง", "ส่วนลด", "ยอดรวม"]
    .map(
      (x, i) =>
        '<p class="between">' +
        x +
        "<b>" +
        money([q.base, q.fee, -q.discount || 0, q.sum][i]) +
        "</b></p>",
    )
    .join("");
}
function orderRow(p, editable) {
  const k = String(p.id);
  return `<div class="purchase-row ${editable ? "editable" : ""}">
 ${editable ? `<input type="checkbox" aria-label="เลือก ${esc(p.name)}" data-select="${k}" ${s.skip.includes(k) ? "" : "checked"}>` : ""}
 ${image(p, "thumb")}
 <div class="purchase-name">${link("product/" + k, esc(p.name), "")}<span>${money(p.price)} / ชิ้น</span></div>
 ${editable ? `<div class="stepper"><button data-do="minus" data-v="${k}" aria-label="ลดจำนวน" ${p.q <= 1 ? "disabled" : ""}>−</button><input type="number" min="1" max="${p.stock}" data-qty="${k}" value="${p.q}" aria-label="จำนวน"><button data-do="plus" data-v="${k}" aria-label="เพิ่มจำนวน" ${p.q >= p.stock ? "disabled" : ""}>+</button></div>` : `<span class="units">× ${p.q}</span>`}
 <strong>${money(p.price * p.q)}</strong>
 ${editable ? `<button data-do="remove" data-v="${k}" aria-label="ลบ ${esc(p.name)}">ลบ</button>` : ""}
 </div>`;
}
function purchaseSummary(items, q) {
  const count = items.reduce((n, x) => n + x.q, 0);
  return `<aside class="order-box purchase-summary"><h3>สรุปรายการ</h3>
 <div><span>รายการที่เลือก</span><b>${items.length} รายการ · ${count} ชิ้น</b></div>
 ${q ? summary(q) : `<p class="between">ยอดสินค้า<b>${money(total(items))}</b></p>`}
 ${q ? (s.addresses.length ? btn("order", "ยืนยันและแสดง QR Code") : link("addresses/checkout", "เพิ่มที่อยู่จัดส่ง", "cta")) : count ? link("checkout", "ตรวจสอบรายการ", "cta") : "กรุณาเลือกสินค้า"}
 <span>${q ? "คำสั่งซื้อเก็บในเครื่อง ยังไม่ส่งไปยังร้านค้าหรือรับชำระเงินจริง" : "ค่าจัดส่งและส่วนลดจะคำนวณในขั้นตอนถัดไป"}</span></aside>`;
}
function deliveryOptions() {
  const option = (price, key, label, days) =>
    `<label class="delivery-choice"><input type="radio" name="delivery" value="${price}" ${fee === price ? "checked" : ""}>${checkoutIcons[key]}<span><b>${label}</b><em>${days} วัน</em></span><strong>${money(price)}</strong></label>`;
  return `<div class="delivery-options">${option(30, "truck", "มาตรฐาน", "3–5")}${option(60, "lightning-charge", "ด่วน", "1–2")}</div>`;
}
function cart() {
  const a = lines(),
    all = Object.entries(s.cart).map(([k, q]) => ({ ...product(k), q }));
  if (!all.length)
    return (
      title("ตะกร้าสินค้า", "shop", "เลือกสินค้าเพิ่ม") +
      '<div class="order-box">ตะกร้ายังว่างอยู่</div>'
    );
  return (
    title("ตะกร้าสินค้า") +
    `<div class="km-cart"><section class="km-sheet"><div class="cart-selection">
  <label><input type="checkbox" id="select-cart" ${a.length === all.length ? "checked" : ""}>เลือกทั้งหมด (${a.length}/${all.length})</label>
  <button type="button" data-do="remove" ${a.length ? "" : "disabled"}>ลบที่เลือก (${a.length})</button>
</div>
<div class="km-grid km-head"><span>สินค้า</span><span>ราคา</span><span>จำนวน</span><span>รวม</span></div>
${all
  .map((p) => {
    const k = String(p.id);
    return `<div class="km-grid km-item"><div class="km-product"><input type="checkbox" aria-label="เลือก ${esc(p.name)}" data-select="${k}" ${s.skip.includes(k) ? "" : "checked"}> ${image(p)}<div>${link("product/" + k, esc(p.name), "")}<small>${esc(p.subcategory || p.shopName || "")}</small><button data-do="remove" data-v="${k}"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash" viewBox="0 0 16 16">
  <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z"/>
  <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z"/>
</svg> ลบ</button></div></div><b>${money(p.price)}</b><div class="stepper"><button data-do="minus" data-v="${k}" aria-label="ลดจำนวน" ${p.q <= 1 ? "disabled" : ""}>−</button><input type="number" min="1" max="${p.stock}" data-qty="${k}" value="${p.q}" aria-label="จำนวน"><button data-do="plus" data-v="${k}" aria-label="เพิ่มจำนวน" ${p.q >= p.stock ? "disabled" : ""}>+</button></div><strong>${money(p.price * p.q)}</strong></div>`;
  })
  .join("")}
</section>
<aside class="km-sheet"><h3>สรุปรายการ</h3>
<div class="km-line">สินค้าที่เลือก<b>${a.length} รายการ · ${a.reduce((n, item) => n + item.q, 0)} ชิ้น</b></div>
<div class="km-line km-sum">ยอดสินค้า<strong>${money(total(a))}</strong></div>
<p>ยังไม่รวมค่าจัดส่งและส่วนลด เลือกวิธีจัดส่งและคูปองในขั้นตอนถัดไป</p>
${a.length ? link("checkout", "ตรวจสอบรายการ →", "cta") : "กรุณาเลือกสินค้า"}${link("shop", "← เลือกซื้อสินค้าต่อ")}</aside></div>`
  );
}
let fee = 30,
  chosen = -1;
let directPurchase = null;
function checkoutItems() {
  return directPurchase ? [directPurchase] : lines();
}
const checkoutIcons = {
  truck:
    '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-truck" viewBox="0 0 16 16">\n  <path d="M0 3.5A1.5 1.5 0 0 1 1.5 2h9A1.5 1.5 0 0 1 12 3.5V5h1.02a1.5 1.5 0 0 1 1.17.563l1.481 1.85a1.5 1.5 0 0 1 .329.938V10.5a1.5 1.5 0 0 1-1.5 1.5H14a2 2 0 1 1-4 0H5a2 2 0 1 1-3.998-.085A1.5 1.5 0 0 1 0 10.5zm1.294 7.456A2 2 0 0 1 4.732 11h5.536a2 2 0 0 1 .732-.732V3.5a.5.5 0 0 0-.5-.5h-9a.5.5 0 0 0-.5.5v7a.5.5 0 0 0 .294.456M12 10a2 2 0 0 1 1.732 1h.768a.5.5 0 0 0 .5-.5V8.35a.5.5 0 0 0-.11-.312l-1.48-1.85A.5.5 0 0 0 13.02 6H12zm-9 1a1 1 0 1 0 0 2 1 1 0 0 0 0-2m9 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2"/>\n</svg>',
  "lightning-charge":
    '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-lightning-charge" viewBox="0 0 16 16">\n  <path d="M11.251.068a.5.5 0 0 1 .227.58L9.677 6.5H13a.5.5 0 0 1 .364.843l-8 8.5a.5.5 0 0 1-.842-.49L6.323 9.5H3a.5.5 0 0 1-.364-.843l8-8.5a.5.5 0 0 1 .615-.09zM4.157 8.5H7a.5.5 0 0 1 .478.647L6.11 13.59l5.732-6.09H9a.5.5 0 0 1-.478-.647L9.89 2.41z"/>\n</svg>',
  "qr-code":
    '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-qr-code" viewBox="0 0 16 16">\n  <path d="M2 2h2v2H2z"/>\n  <path d="M6 0v6H0V0zM5 1H1v4h4zM4 12H2v2h2z"/>\n  <path d="M6 10v6H0v-6zm-5 1v4h4v-4zm11-9h2v2h-2z"/>\n  <path d="M10 0v6h6V0zm5 1v4h-4V1zM8 1V0h1v2H8v2H7V1zm0 5V4h1v2zM6 8V7h1V6h1v2h1V7h5v1h-4v1H7V8zm0 0v1H2V8H1v1H0V7h3v1zm10 1h-1V7h1zm-1 0h-1v2h2v-1h-1zm-4 0h2v1h-1v1h-1zm2 3v-1h-1v1h-1v1H9v1h3v-2zm0 0h3v1h-2v1h-1zm-4-1v1h1v-2H7v1z"/>\n  <path d="M7 12h1v3h4v1H7zm9 2v2h-3v-1h2v-1z"/>\n</svg>',
  "bag-check":
    '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-bag-check" viewBox="0 0 16 16">\n  <path fill-rule="evenodd" d="M10.854 8.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 0 1 .708-.708L7.5 10.793l2.646-2.647a.5.5 0 0 1 .708 0"/>\n  <path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1m3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z"/>\n</svg>',
  receipt:
    '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-receipt" viewBox="0 0 16 16">\n  <path d="M1.92.506a.5.5 0 0 1 .434.14L3 1.293l.646-.647a.5.5 0 0 1 .708 0L5 1.293l.646-.647a.5.5 0 0 1 .708 0L7 1.293l.646-.647a.5.5 0 0 1 .708 0L9 1.293l.646-.647a.5.5 0 0 1 .708 0l.646.647.646-.647a.5.5 0 0 1 .708 0l.646.647.646-.647a.5.5 0 0 1 .801.13l.5 1A.5.5 0 0 1 15 2v12a.5.5 0 0 1-.053.224l-.5 1a.5.5 0 0 1-.8.13L13 14.707l-.646.647a.5.5 0 0 1-.708 0L11 14.707l-.646.647a.5.5 0 0 1-.708 0L9 14.707l-.646.647a.5.5 0 0 1-.708 0L7 14.707l-.646.647a.5.5 0 0 1-.708 0L5 14.707l-.646.647a.5.5 0 0 1-.708 0L3 14.707l-.646.647a.5.5 0 0 1-.801-.13l-.5-1A.5.5 0 0 1 1 14V2a.5.5 0 0 1 .053-.224l.5-1a.5.5 0 0 1 .367-.27m.217 1.338L2 2.118v11.764l.137.274.51-.51a.5.5 0 0 1 .707 0l.646.647.646-.646a.5.5 0 0 1 .708 0l.646.646.646-.646a.5.5 0 0 1 .708 0l.646.646.646-.646a.5.5 0 0 1 .708 0l.646.646.646-.646a.5.5 0 0 1 .708 0l.646.646.646-.646a.5.5 0 0 1 .708 0l.509.509.137-.274V2.118l-.137-.274-.51.51a.5.5 0 0 1-.707 0L12 1.707l-.646.647a.5.5 0 0 1-.708 0L10 1.707l-.646.647a.5.5 0 0 1-.708 0L8 1.707l-.646.647a.5.5 0 0 1-.708 0L6 1.707l-.646.647a.5.5 0 0 1-.708 0L4 1.707l-.646.647a.5.5 0 0 1-.708 0z"/>\n  <path d="M3 4.5a.5.5 0 0 1 .5-.5h6a.5.5 0 1 1 0 1h-6a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h6a.5.5 0 1 1 0 1h-6a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h6a.5.5 0 1 1 0 1h-6a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5m8-6a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 0 1h-1a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 0 1h-1a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 0 1h-1a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h1a.5.5 0 0 1 0 1h-1a.5.5 0 0 1-.5-.5"/>\n</svg>',
  "check-circle-fill":
    '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-check-circle-fill" viewBox="0 0 16 16">\n  <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"/>\n</svg>',
  "geo-alt":
    '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-geo-alt" viewBox="0 0 16 16">\n  <path d="M12.166 8.94c-.524 1.062-1.234 2.12-1.96 3.07A32 32 0 0 1 8 14.58a32 32 0 0 1-2.206-2.57c-.726-.95-1.436-2.008-1.96-3.07C3.304 7.867 3 6.862 3 6a5 5 0 0 1 10 0c0 .862-.305 1.867-.834 2.94M8 16s6-5.686 6-10A6 6 0 0 0 2 6c0 4.314 6 10 6 10"/>\n  <path d="M8 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4m0 1a3 3 0 1 0 0-6 3 3 0 0 0 0 6"/>\n</svg>',
  "ticket-perforated":
    '<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-ticket-perforated" viewBox="0 0 16 16">\n  <path d="M4 4.85v.9h1v-.9zm7 0v.9h1v-.9zm-7 1.8v.9h1v-.9zm7 0v.9h1v-.9zm-7 1.8v.9h1v-.9zm7 0v.9h1v-.9zm-7 1.8v.9h1v-.9zm7 0v.9h1v-.9z"/>\n  <path d="M1.5 3A1.5 1.5 0 0 0 0 4.5V6a.5.5 0 0 0 .5.5 1.5 1.5 0 1 1 0 3 .5.5 0 0 0-.5.5v1.5A1.5 1.5 0 0 0 1.5 13h13a1.5 1.5 0 0 0 1.5-1.5V10a.5.5 0 0 0-.5-.5 1.5 1.5 0 0 1 0-3A.5.5 0 0 0 16 6V4.5A1.5 1.5 0 0 0 14.5 3zM1 4.5a.5.5 0 0 1 .5-.5h13a.5.5 0 0 1 .5.5v1.05a2.5 2.5 0 0 0 0 4.9v1.05a.5.5 0 0 1-.5.5h-13a.5.5 0 0 1-.5-.5v-1.05a2.5 2.5 0 0 0 0-4.9z"/>\n</svg>',
};
function checkout() {
  const a = checkoutItems();
  if (!a.length) return cart();
  if (!quote(a, fee, s.coupons[chosen]).eligible) chosen = -1;
  const q = quote(a, fee, s.coupons[chosen]),
    ic = checkoutIcons;
  const count = a.reduce((n, x) => n + x.q, 0);
  const heading = (key, label) => `<h3><i>${ic[key]}</i>${label}</h3>`;
  const address = shippingCard("checkout").replace(
    "<h3>ที่อยู่จัดส่งหลัก</h3>",
    heading("geo-alt", "ที่อยู่จัดส่ง"),
  );
  return `<div class="checkout-bar"><h2>ยืนยันคำสั่งซื้อ</h2>
 <div class="checkout-progress" aria-label="ขั้นตอนการสั่งซื้อ"><span>${ic["check-circle-fill"]} เลือกสินค้า</span><b aria-current="step">2　ตรวจสอบรายการ</b><span>3　ชำระเงิน</span></div></div>
 <div class="purchase checkout-grid">
 <div class="purchase-left">
 <section class="order-box destination">${address}</section>
 <section class="order-box basket-review"><div class="order-head">${heading("bag-check", "รายการสินค้า")}</div>
 ${a.map((x) => orderRow(x, false)).join("")}</section>
 <section class="order-box">${heading("truck", "วิธีจัดส่ง")}${deliveryOptions()}</section>
 </div>
 <aside class="order-box checkout-bill">
 ${heading("receipt", "สรุปคำสั่งซื้อ")}
 <div class="bill-coupon"><div class="order-head"><label for="coupon">${ic["ticket-perforated"]} คูปองส่วนลด</label>${link("coupons", "เก็บคูปอง", "manage")}</div>
 <select id="coupon"><option value="-1">ไม่ใช้คูปอง</option>${s.coupons.map((c, i) => `<option value="${i}" ${i === chosen ? "selected" : ""} ${quote(a, fee, c).eligible ? "" : "disabled"}>${esc(c.name)} · ${esc(c.discount)}</option>`).join("")}</select></div>
 <div class="bill-lines" aria-live="polite">${summary(q)
   .replace("ราคาสินค้า", "ราคาสินค้า (" + count + " ชิ้น)")
   .replace("ยอดรวม", "ยอดชำระทั้งหมด")}</div>
 <div class="pay-method">${ic["qr-code"]} QR Code <span>ไม่มีค่าธรรมเนียม</span></div>
 ${s.addresses.length ? btn("order", "ยืนยันและแสดง QR Code") : link("addresses/checkout", "เพิ่มที่อยู่จัดส่ง", "cta")}
 <div class="bill-note">รายการนี้อยู่ในเครื่องเท่านั้น ไม่มีการโอนเงินหรือจัดส่งจริง</div>
 </aside></div>`;
}
const steps = [
  "รอชำระเงิน",
  "กำลังจัดเตรียมสินค้า",
  "กำลังจัดส่ง",
  "รอรับสินค้า",
  "รอรีวิว",
  "รีวิวแล้ว",
];
function orderStatus(o) {
  if (o.returned) return "คืนสินค้าเข้าตะกร้าแล้ว";
  if (!o.deadline && !o.stage) return "ฉบับร่าง";
  return steps[o.stage];
}
function orders() {
  return `<section class="km-sheet"><div class="km-tools"><h2>คำสั่งซื้อของฉัน</h2><label><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-search" viewBox="0 0 16 16">
  <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>
</svg><input type="search" id="orderQuery" aria-label="ค้นหาคำสั่งซื้อ" placeholder="เลขคำสั่งซื้อหรือสินค้า"></label><select aria-label="กรองสถานะ" id="orderFilter"><option value="">ทุกสถานะ</option>${steps.map((x, i) => `<option value="${i}" ${id == i ? "selected" : ""}>${x}</option>`).join("")}</select></div>
${s.orders
  .map((o) => {
    const live = o.deadline && !o.returned;
    return `<section class="km-record" data-stage="${live ? o.stage : "other"}" data-query="${esc("KM" + o.id + " " + o.items.map((p) => p.name).join(" "))}" ${id !== undefined && (!live || id != o.stage) ? "hidden" : ""}>
<div class="km-ref">เลขคำสั่งซื้อ <b>#KM${o.id}</b><time>${new Date(+o.id).toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "numeric" })}</time></div>
<div class="km-images">${o.items.map((p) => image(p)).join("")}</div>
<div class="km-line">สถานะ<div class="km-status"><small>${orderStatus(o)}</small></div></div><div class="km-line">จำนวนสินค้า<b>${o.items.reduce((n, p) => n + p.q, 0)} ชิ้น</b></div><div class="km-line">ยอดรวม<b>${money(o.sum)}</b></div>
<div class="km-buttons">${live ? `<button class="cta" aria-expanded="false" data-track>ติดตามคำสั่งซื้อ</button>` : ""}${link("order/" + o.id, "ดูรายละเอียด")}</div>
<ol class="order-track" hidden>${steps.map((x, i) => `<li class="${i <= o.stage ? "passed" : ""}">${x}${o.timestamps?.[i] ? " · " + new Date(o.timestamps[i]).toLocaleString("th-TH") : ""}</li>`).join("")}</ol></section>`;
  })
  .join("")}
<p id="noOrders" ${s.orders.some((o) => id === undefined || (o.deadline && !o.returned && id == o.stage)) ? "hidden" : ""}>ไม่พบคำสั่งซื้อ</p></section>`;
}
function filterOrders(e) {
  if (!["orderQuery", "orderFilter"].includes(e.target.id)) return;
  const key = document
    .getElementById("orderQuery")
    .value.trim()
    .toLowerCase()
    .replace(/^#/, "");
  const stage = document.getElementById("orderFilter").value;
  document
    .querySelectorAll(".km-record")
    .forEach(
      (el) =>
        (el.hidden =
          !!(stage && stage !== el.dataset.stage) ||
          !el.dataset.query.toLowerCase().includes(key)),
    );
  document.getElementById("noOrders").hidden = !!document.querySelector(
    ".km-record:not([hidden])",
  );
}
document.addEventListener("input", filterOrders);
document.addEventListener("click", async (e) => {
  const t = e.target.closest("[data-track]");
  if (t) {
    const list = t.closest(".km-record").querySelector("ol");
    list.hidden = !list.hidden;
    t.setAttribute("aria-expanded", String(!list.hidden));
  }
});
function actionFor(o) {
  if (o.returned) return link("cart", "ดูตะกร้า", "cta");
  if (!o.deadline && !o.stage)
    return btn("restoreOrder", "นำสินค้ากลับเข้าตะกร้า", "soft");
  if (o.stage === 0)
    return (
      link("pay/" + o.id, "ชำระเงินด้วย QR Code", "cta") +
      btn("restoreOrder", "นำสินค้ากลับเข้าตะกร้า", "soft")
    );
  if (o.stage < 4)
    return btn(
      "moveOrder",
      ["", "ย้ายไปจัดส่ง", "ย้ายไปสำเร็จ", "กดรับสินค้า"][o.stage],
      "cta",
      o.stage,
    );
  if (o.stage === 4)
    return form(
      "review",
      field("rating", "คะแนน 1–5", 5, "number", 'min="1" max="5" required') +
        field("text", "ความคิดเห็น") +
        field(
          "photo",
          "ภาพประกอบ",
          "",
          "file",
          'accept="image/jpeg,image/png,image/webp"',
        ),
      "บันทึกรีวิว",
    );
  const review = s.reviews.find((x) => x.orderId === o.id);
  return review
    ? `<p>${esc(review.rating)} / 5 · ${esc(review.text)}</p>`
    : "รีวิวแล้ว";
}
function order() {
  const o = s.orders.find((x) => x.id == id);
  if (!o) return orders();
  const paying = route === "pay" && o.deadline && !o.returned && o.stage === 0;
  const address = `<section class="order-box"><h3>ที่อยู่จัดส่ง</h3>${esc(o.address)}</section>`;
  const qr = `<section class="order-box local-qr"><h3>ชำระเงินด้วย QR Code</h3>
 <div class="qr-symbol"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-qr-code" viewBox="0 0 16 16">
  <path d="M2 2h2v2H2z"/>
  <path d="M6 0v6H0V0zM5 1H1v4h4zM4 12H2v2h2z"/>
  <path d="M6 10v6H0v-6zm-5 1v4h4v-4zm11-9h2v2h-2z"/>
  <path d="M10 0v6h6V0zm5 1v4h-4V1zM8 1V0h1v2H8v2H7V1zm0 5V4h1v2zM6 8V7h1V6h1v2h1V7h5v1h-4v1H7V8zm0 0v1H2V8H1v1H0V7h3v1zm10 1h-1V7h1zm-1 0h-1v2h2v-1h-1zm-4 0h2v1h-1v1h-1zm2 3v-1h-1v1h-1v1H9v1h3v-2zm0 0h3v1h-2v1h-1zm-4-1v1h1v-2H7v1z"/>
  <path d="M7 12h1v3h4v1H7zm9 2v2h-3v-1h2v-1z"/>
</svg></div>
 <b>KM${o.id} · ${money(o.sum)}</b>
 <p>ภาพตัวอย่างสำหรับคำสั่งซื้อในเครื่อง ใช้โอนเงินไม่ได้</p>
 <div>เปลี่ยนไปขั้นจัดเตรียมสินค้าใน <b id="remaining">00:30</b></div></section>`;
  const timeline = `<section class="order-box"><h3>ติดตามคำสั่งซื้อ</h3><ol class="order-track">${steps.map((x, i) => `<li class="${i <= o.stage ? "passed" : ""}">${x}${o.timestamps?.[i] ? " · " + new Date(o.timestamps[i]).toLocaleString("th-TH") : ""}</li>`).join("")}</ol></section>`;
  return (
    title("คำสั่งซื้อ KM" + o.id) +
    `<div class="purchase"><div class="purchase-left">${paying ? qr : !o.returned && o.deadline ? timeline : ""}${address}
 <section class="order-box"><h3>รายการสินค้า</h3>${o.items.map((p) => orderRow(p, false)).join("")}</section></div>
 <aside class="order-box purchase-summary local-state"><h3>${orderStatus(o)}</h3>
 QR Code · ${o.fee === 60 ? "จัดส่งด่วน" : "จัดส่งมาตรฐาน"}
 ${o.couponName ? "<div>" + esc(o.couponName) + "</div>" : ""}${summary(o)}
 <span>สถานะในเครื่องเท่านั้น ไม่มีการรับเงินจริงหรือจัดส่งสินค้า</span>
 ${paying ? btn("moveOrder", "ฉันชำระแล้ว · " + money(o.sum), "cta", 0) : actionFor(o)}
 </aside></div>`
  );
}
let orderTimer;
async function moveOrder(expected, orderId = id) {
  const o = s.orders.find((x) => x.id == orderId);
  if (
    !o ||
    o.returned ||
    o.stage !== expected ||
    expected >= 5 ||
    (!o.deadline && !expected)
  )
    return;
  clearInterval(orderTimer);
  o.stage++;
  o.timestamps ??= [o.id];
  o.timestamps[o.stage] = Date.now();
  note("KM" + o.id + " · " + orderStatus(o));
  save();
  if (route === "orders") {
    const query = document.getElementById("orderQuery").value;
    const filter = document.getElementById("orderFilter").value;
    render();
    const input = document.getElementById("orderQuery");
    input.value = query;
    document.getElementById("orderFilter").value = filter;
    filterOrders({target:input});
    toast("KM" + o.id + " · " + orderStatus(o));
    return;
  }
  if (expected === 0) {
    const paymentPage = currentPath();
    const track = await mainPopup("คำสั่งซื้อ KM" + o.id + " อยู่ระหว่างจัดเตรียมสินค้า คุณสามารถติดตามสถานะคำสั่งซื้อได้", {
      title: "อัปเดตคำสั่งซื้อเรียบร้อย",
      symbol: "✓",
      cancelLabel: "กลับหน้าหลัก",
      confirmLabel: "ติดตามคำสั่งซื้อ"
    });
    if (currentPath() === paymentPage) replacePage(track ? "orders" : "top");
  } else if (expected >= 3) replacePage("orders/" + o.stage);
  else render();
}
function watchOrder() {
  clearInterval(orderTimer);
  const el = document.getElementById("remaining");
  if (!el) return;
  const end = Date.now() + 30000;
  orderTimer = setInterval(() => {
    if (!el.isConnected) {
      clearInterval(orderTimer);
      return;
    }
    const secs = Math.ceil((end - Date.now()) / 1000);
    if (secs <= 0) return moveOrder(0);
    el.textContent = "00:" + String(secs).padStart(2, "0");
  }, 1000);
}
