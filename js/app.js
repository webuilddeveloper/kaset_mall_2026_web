function mainPopup(message, options = {}) {
  return new Promise(resolve => {
    const previous = document.activeElement;
    const dialog = document.createElement("dialog");
    dialog.className = "main-popup";
    dialog.setAttribute("aria-labelledby", "main-popup-title");
    dialog.innerHTML = '<form method="dialog"><button class="popup-close" value="cancel" aria-label="ปิด">×</button><span class="popup-symbol">?</span><h2 id="main-popup-title">ยืนยันการดำเนินการ</h2><p></p><div class="popup-actions"><button value="cancel" autofocus>ยกเลิก</button><button value="confirm">ยืนยัน</button></div></form>';
    dialog.querySelector("form").addEventListener("submit", event => {
      event.preventDefault();
      event.stopPropagation();
      dialog.close(event.submitter?.value || "cancel");
    });
    dialog.querySelector("p").textContent = message;
    if (options.title) dialog.querySelector("h2").textContent = options.title;
    if (options.symbol) dialog.querySelector(".popup-symbol").textContent = options.symbol;
    if (options.cancelLabel) dialog.querySelector('.popup-actions [value="cancel"]').textContent = options.cancelLabel;
    if (options.confirmLabel) dialog.querySelector('.popup-actions [value="confirm"]').textContent = options.confirmLabel;
    document.body.append(dialog);
    dialog.addEventListener("close", () => {
      const accepted = dialog.returnValue === "confirm";
      dialog.remove();
      previous?.focus({preventScroll:true});
      resolve(accepted);
    }, {once:true});
    dialog.addEventListener("click", event => {
      if(event.target === dialog) {
        const r = dialog.getBoundingClientRect();
        if(event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close("cancel");
      }
    });
    dialog.showModal();
  });
}
// Store only the originating route on each browser history entry.
const currentPath = () => location.hash.slice(1) || "top";
const authRoutes = ["login", "register", "forgot", "thai-policy"];
function markPage(from = "") {
  history.replaceState({page: currentPath(), from}, "");
}
if (history.state?.page !== currentPath()) markPage();

function replacePage(path, from = history.state?.from || "") {
  history.replaceState({page:path, from}, "", "#" + path);
  transitionPage();
}
function returnTo(path) {
  if (history.state?.from === path) history.back();
  else replacePage(path, "");
}
let savedRegistration;
const previewList = document.querySelector("#shop .listing");
const previewCards = [...previewList.children];
const featuredLinks = new Set(
  [...document.querySelectorAll("#best .product")].map(card => card.hash)
);
function setupBestSlider() {
  const track = document.getElementById("best-track");
  const [prev, next] = document.querySelectorAll(".best-slider button");
  for (const item of best) {
    const hash = "#product/" + item.id;
    if (featuredLinks.has(hash)) continue;
    const source = previewCards.find(card => card.hash === hash);
    if (!source) continue;
    const card = source.cloneNode(true);
    const badge = track.querySelector(".pic small").cloneNode(true);
    card.querySelector(".pic img").after(badge);
    track.append(card);
    featuredLinks.add(hash);
  }
  // Keep one offscreen card on each side of the four visible desktop cards.
  const step = () => track.children[1].offsetLeft - track.children[0].offsetLeft;
  function centerTrack() {
    track.scrollTo({left: step(), behavior: "instant"});
  }
  function settle() {
    if (!track.clientWidth) return;
    const shift = Math.round(track.scrollLeft / step()) - 1;
    if (!shift) return;
    for (let i = 0; i < Math.abs(shift); i++) {
      if (shift > 0) track.append(track.firstElementChild);
      else track.prepend(track.lastElementChild);
    }
    centerTrack();
  }
  track.prepend(track.lastElementChild);
  centerTrack();
  new ResizeObserver(centerTrack).observe(track);
  track.addEventListener("scrollend", settle);
  if (!("onscrollend" in track)) {
    let timer;
    track.addEventListener("scroll", () => {
      clearTimeout(timer);
      timer = setTimeout(settle, 140);
    });
  }
  function slide(direction) {
    settle();
    track.scrollTo({left: (1 + direction) * step()});
  }
  prev.onclick = () => slide(-1);
  next.onclick = () => slide(1);
}
setupBestSlider();
function showPreview(category) {
  const cardsFor = key => previewCards.filter(card => card.classList.contains("t" + key));
  const cards = category ? cardsFor(category) : previewCards;
  const start = pageFor("preview/"+category, cards.length);
  previewList.replaceChildren(...cards.slice(start, start + catalogPageSize));
  document.querySelector("#preview-pagination")?.remove();
  previewList.insertAdjacentHTML("afterend", '<div id="preview-pagination">'+catalogPagination(cards.length)+'</div>');
}
function render() {
  clearInterval(orderTimer);
  [route, id, sub] = location.hash.slice(1).split("/");
  route = route || "home";
  if (!["checkout", "addresses", "coupons"].includes(route))
    directPurchase = null;
  if (route !== "checkout" && route !== "coupons" && !(route === "addresses" && id === "checkout"))
    selectedShipping = null;
  if (route === "prefs") return location.replace("#notes");
  if (route === "policy" && main.querySelector("[data-form=register]"))
    savedRegistration = main.querySelector(".access");
  if (route !== "register" && route !== "policy") savedRegistration = null;
  if (s.user && ["login", "register", "thai-policy"].includes(route))
    return replacePage("profile");
  main.dataset.page = route;
  if (
    !s.user &&
    [
      "coupons",
      "farm",
      "cart",
      "checkout",
      "addresses",
      "orders",
      "profile",
      "order",
      "pay",
      "notes",
    ].includes(route)
  ) {
    back = location.hash.slice(1);
    return replacePage("login");
  }
  const front = document.getElementById("front");
  const onFront = /^(top|home|shop|categories|cat[1-4]|best|ai)$/.test(route);
  front.hidden = !onFront;
  main.hidden = onFront;
  for (const [key, count] of Object.entries({
    cart: Object.values(s.cart).reduce((a, b) => a + b, 0),
    notes: s.notes.filter((n) => !n.read).length,
  })) {
    document.querySelector('.actions a[href="#' + key + '"]').dataset.count =
      count || "";
  }
  if (onFront) {
    main.classList.remove("checkout-address");
    showPreview(/^cat[1-4]$/.test(route) ? route.slice(3) : null);
    main.innerHTML = "";
    if (route === "ai") toggleChat(true);
    if (route === "home" || route === "top") scrollTo({top:0,behavior:"instant"});
    else document.getElementById(route)?.scrollIntoView({behavior:"instant"});
    return;
  }
  const findProducts = () => {
    let term = "";
    try {
      term = decodeURIComponent(id || "");
    } catch {}
    const matches = products.filter((p) =>
      [p.name, p.subcategory, p.shopName, cat(p.type)?.name].some((n) =>
        n?.toLowerCase().includes(term.toLowerCase()),
      ),
    );
    return (
      title(
        "ค้นหา “" + esc(term) + "” · " + matches.length + " รายการ",
        "shop",
        "สินค้าทั้งหมด",
      ) + (matches.length ? grid(matches) : "ไม่พบสินค้า ลองใช้คำอื่น")
    );
  };
  const content = (
    {
      search: findProducts,
      products: listing,
      bestsellers: () => title("สินค้าขายดี") + grid(best),
      product: () => detail(product(id)),
      cart,
      checkout,
      orders,
      order,
      pay: order,
      "thai-policy": usagePolicy,
      login: auth,

      register: auth,
      policy: usagePolicy,
      forgot: auth,
      profile,
      addresses,
      coupons,
      farm,
      notes: notices,

      news: () =>
        title("ข่าวกรมส่งเสริมการเกษตร") + '<div id="feed">กำลังโหลด…</div>',
      benefits: () =>
        title("สิทธิประโยชน์") + '<div id="benefit">กำลังโหลด…</div>',
    }[route] || listing
  )();
  const checkoutAddress = route === "addresses" && id === "checkout";
  main.classList.toggle("checkout-address", checkoutAddress);
  main.innerHTML = s.user && !checkoutAddress && memberMenus().some(([path]) => path === route)
    ? accountLayout(content)
    : content;
  if (route === "register" && savedRegistration) {
    main.replaceChildren(savedRegistration);
    savedRegistration = null;
  }
  if (route === "product" && history.state?.quantity) {
    const quantity = main.querySelector('[name=q]');
    if (quantity) quantity.value = history.state.quantity;
  }
  if (route === "orders" && history.state?.filters) {
    const query = main.querySelector("#orderQuery");
    query.value = history.state.filters.query;
    main.querySelector("#orderFilter").value = history.state.filters.stage;
    filterOrders({target:query});
  }

  const selectCart = main.querySelector("#select-cart");
  if (selectCart) selectCart.indeterminate = lines().length > 0 && !selectCart.checked;
  watchOrder();
  if (document.querySelector("#feed")) loadFeed("feed");
  if (document.querySelector("#benefit")) loadFeed("benefit");
}
let activePageTransition;
function transitionPage() {
  const draw = () => {
    render();
    if (!main.hidden) positionPage();
  };
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    draw();
    return;
  }
  activePageTransition?.skipTransition();
  activePageTransition = document.startViewTransition(draw);
  activePageTransition.finished.catch(() => {});
}
function positionPage() {
  if (route === "addresses" && sub !== undefined) {
    const field = main.querySelector('[name=a0]');
    if (field) {
      field.focus({preventScroll:true});
      field.closest("form").scrollIntoView({block:"start",behavior:"instant"});
      return;
    }
  }
  if (route === "addresses" || route === "checkout" || route === "orders") {
    scrollTo({top:0,behavior:"instant"});
  } else scrollTo({top:0,behavior:"instant"});
}
window.onhashchange = (event) => {
  const from = new URL(event.oldURL).hash.slice(1) || "top";
  const to = currentPath();
  if (history.state?.page !== to) markPage(from);
  if (!s.user && !authRoutes.includes(to) && to !== "policy") {
    pendingCart = null;
    back = "";
  }
  transitionPage();
};
document.addEventListener("click", e => {
  const anchor = e.target.closest("a[href^='#']");
  if (!anchor || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.defaultPrevented) return;
  const dest = anchor.hash.slice(1);
  if (authRoutes.includes(route) && authRoutes.includes(dest)) {
    e.preventDefault();
    replacePage(dest);
  } else if (route === "addresses" && dest.startsWith("addresses/")) {
    e.preventDefault();
    replacePage(dest);
  }
});
document.addEventListener("input", ({target}) => {
  if (route === "product" && target.name === "q" && target.validity.valid && target.value)
    history.replaceState({...history.state, quantity:target.value}, "");
  if (route === "orders" && ["orderFilter","orderQuery"].includes(target.id)) {
    const filters = {query:main.querySelector("#orderQuery").value, stage:main.querySelector("#orderFilter").value};
    history.replaceState({...history.state, filters}, "");
  }
});
document.onchange = (e) => {
  const x = e.target,
    d = x.dataset;
  if (d.qty) {
    s.cart[d.qty] = Math.min(
      product(d.qty).stock,
      Math.max(1, Math.floor(+x.value)),
    );
    update();
  }
  if (x.id === "select-cart") {
    s.skip = x.checked ? [] : Object.keys(s.cart);
    return update();
  }
  if (d.select) {
    s.skip = s.skip.filter((k) => k !== d.select);
    if (!x.checked) s.skip.push(d.select);
    update();
  }
  if (x.name === "delivery") {
    fee = +x.value;
    render();
    main
      .querySelector('[name="delivery"]:checked')
      ?.focus({ preventScroll: true });
  }
  if (x.id === "coupon") {
    chosen = +x.value;
    render();
    main.querySelector("#coupon")?.focus({ preventScroll: true });
  }
};
document.onclick = async (e) => {
  if (e.target.closest('a[href="#ai"]')) {
    e.preventDefault();
    return toggleChat(true);
  }
  const b = e.target.closest("[data-do]");
  if (!b) return;
  const a = b.dataset.do,
    v = b.dataset.v;
  if (a === "recalc") {
    delete s.farm;
    return update();
  }
  if (a === "closeChat") return toggleChat(false);
  if (a === "thaid" && route === "login" && !s.user) {
    b.disabled = true;
    const popup = document.createElement("dialog");
    popup.className = "thai-wait";
    popup.innerHTML = '<div role="status">กำลังเตรียมโปรไฟล์ ThaiD…</div>';
    main.append(popup);
    popup.showModal();
    setTimeout(() => {
      const proceed = popup.open && b.isConnected && route === "login";
      popup.remove();
      b.disabled = false;
      if (proceed) replacePage("thai-policy");
    }, 800);
    return;
  }
  if (a === "thaiAccept" && route === "thai-policy" && !s.user) {
    back = back || "profile";
    return enterAccount(null, {
      ...blank(),
      user: true,
      temporary: true,
      name: "สมศักดิ์ ศักดิ์สม",
      email: "",
    });
  }
  if (a === "reveal") {
    const x = b.previousElementSibling;
    x.type = x.type === "password" ? "text" : "password";
    b.textContent = x.type === "text" ? "ซ่อน" : "แสดง";
    return;
  }
  if (a === "code")
    return navigator.clipboard
      .writeText(v)
      .then(() => toast("คัดลอกแล้ว"))
      .catch(() => toast("คัดลอกไม่สำเร็จ"));
  if (a === "retry") return render();
  if (a === "plus" || a === "minus") {
    s.cart[v] = Math.max(
      1,
      Math.min(product(v).stock, s.cart[v] + (a === "plus" ? 1 : -1)),
    );
    return update();
  }
  if (a === "remove") {
    const keys = v ? [v] : lines().map(p => String(p.id));
    if (!keys.length) return;
    const target = v ? `“${product(v).name}”` : `สินค้าที่เลือก ${keys.length} รายการ`;
    if (!await mainPopup(`ลบ${target}ออกจากตะกร้าหรือไม่?`)) return;
    for (const k of keys) delete s.cart[k];
    s.skip = s.skip.filter((k) => s.cart[k]);
  }
  if (a === "logout" || a === "clear") {
    if (
      a === "clear" &&
      !await mainPopup("ลบบัญชีนี้และข้อมูลทั้งหมดของบัญชีอย่างถาวร?")
    )
      return;
    return signOut(a === "clear");
  }
  if (a === "pickAddress" && route === "addresses" && id === "checkout") {
    selectedShipping = s.addresses[Number(v)];
    return returnTo("checkout");
  }
  if (a === "default" && Number(v) > 0) {
    s.addresses.unshift(s.addresses.splice(Number(v), 1)[0]);
    save();
    return replacePage(id === "profile" ? "addresses/profile" : "addresses");
  }
  if (a === "delete") {
    if (!await mainPopup("ลบที่อยู่นี้?")) return;
    s.addresses.splice(Number(v), 1);
    save();
    return replacePage(id === "checkout" ? "addresses/checkout" : "addresses");
  }
  if (a === "collect") {
    s.coupons.push(offers[v]);
    note("เก็บคูปอง " + offers[v].name);
  }
  if (a === "claim" && s.last !== date()) {
    const i = s.days % dailyRewards.length;
    s.days = i + 1;
    s.last = date();
    s.coupons.push({...dailyRewards[i]});
    note("รับคูปองเช็กอินวันที่ " + s.days);
  }
  if (a === "order" && route === "checkout") {
    const items = checkoutItems(),
      coupon = s.coupons[chosen],
      q = quote(items, fee, coupon);
    if (!items.length || !shippingDestination()) return render();
    const n = Date.now();
    s.orders.unshift({
      ...q,
      id: n,
      items,
      address: shippingDestination(),
      stage: 0,
      deadline: n + 600000,
      localFlow: true,
      timestamps: [n],
      couponName: q.eligible ? coupon.name : "",
    });
    if (!directPurchase) items.forEach((p) => delete s.cart[p.id]);
    directPurchase = null;
    chosen = -1;
    note("คำสั่งซื้อ KM" + n + " · รอชำระเงิน");
    save();
    return replacePage("pay/" + n);
  }
  if (a === "moveOrder") return moveOrder(Number(v));
  if (a === "restoreOrder") {
    const o = s.orders.find((x) => x.id == id);
    if (!o || o.returned || o.stage !== 0) return;
    if (o.items.some((p) => (s.cart[p.id] || 0) + p.q > product(p.id).stock))
      return toast("จำนวนรวมเกินสต็อก กรุณาตรวจสอบตะกร้า");
    if (!await mainPopup("ยกเลิกรายการนี้และนำสินค้ากลับเข้าตะกร้า?")) return;
    for (const p of o.items) s.cart[p.id] = (s.cart[p.id] || 0) + p.q;
    s.skip = s.skip.filter((k) => !o.items.some((p) => p.id == k));
    o.returned = true;
    note("นำสินค้า KM" + id + " กลับเข้าตะกร้าแล้ว");
    save();
    return go("cart");
  }
  if (a === "read") s.notes.forEach((n) => (n.read = true));
  if (a === "seen") s.notes[v].read = true;
  if (a === "delnote" && await mainPopup("ลบข้อความ?")) s.notes.splice(+v, 1);
  if (a === "ask") {
    const x = document.querySelector("[name=question]");
    x.value = v;
    return x.focus();
  }
  if (busyAI && ["new", "dark", "forget"].includes(a))
    return toast("กรุณารอคำตอบก่อน");
  if (a === "new") historyAI = [];
  if (a === "dark") s.dark = !s.dark;
  if (a === "forget") s.recent = [];
  if (["dark", "new", "forget"].includes(a)) {
    save();
    return drawChat();
  }
  if (a === "copy")
    return navigator.clipboard
      .writeText(historyAI[v].content)
      .then(() => toast("คัดลอกแล้ว"))
      .catch(() => toast("คัดลอกไม่สำเร็จ"));
  update();
};
async function photo(f) {
  if (!f?.size) return "";
  if (f.size > 600000 || !/^image\/(jpeg|png|webp)$/.test(f.type))
    throw Error("เลือกรูป JPG PNG หรือ WebP ไม่เกิน 600 KB");
  return new Promise((ok, no) => {
    let r = new FileReader();
    r.onload = () => ok(r.result);
    r.onerror = no;
    r.readAsDataURL(f);
  });
}
document.onsubmit = async (e) => {
  e.preventDefault();
  const f = e.target,
    d = Object.fromEntries(new FormData(f)),
    a = f.dataset.form;
  try {
    if (a === "search")
      return go(
        d.term.trim() ? "search/" + encodeURIComponent(d.term.trim()) : "shop",
      );
    if (a === "login" || a === "register") return access(f, d, a);
    if (a === "profile") {
      d.name = d.name.trim();
      if (!d.name) return toast("กรุณากรอกชื่อและนามสกุล");
      if (!s.temporary) d.email = s.email;
      d.avatar = (await photo(d.avatar)) || s.avatar;
      return await commitProfile(d);
    }
    if (a === "address") {
      let t = addressKeys.map((_, i) => d["a" + i].trim()).join(" · ");
      if (sub !== undefined) s.addresses[sub] = t;
      else if (id === "checkout") s.addresses.push(t);
      else s.addresses.unshift(t);
      if (id === "checkout") selectedShipping = t;
      save();
      if (id === "checkout") return returnTo("checkout");
      if (history.state?.from === "profile") return returnTo("profile");
      return replacePage("addresses");
    }
    if (a === "add") {
      if (!s.user) {
        pendingCart = { id, q: Number(d.q), buy: e.submitter?.name === "buy" };
        back = pendingCart.buy ? "checkout" : "cart";
        return go("login");
      }
      if (e.submitter?.name === "buy") {
        directPurchase = { ...product(id), q: Number(d.q) };
        chosen = -1;
        fee = 30;
        return go("checkout");
      }
      const p = product(id),
        q = (s.cart[id] || 0) + Number(d.q);
      if (q > p.stock) return toast("จำนวนรวมเกินสต็อก");
      s.cart[id] = q;
      s.skip = s.skip.filter((k) => k !== id);

      save();
      return go("cart");
    }
    if (a === "farm") {
      if (!await mainPopup(Object.values(d).join(" • ") + " คำนวณจำนวนกระสอบ?")) return;
      s.farm = d;
    }
    if (a === "review") {
      if (s.orders.find((x) => x.id == id)?.stage !== 4) return;
      const o = s.orders.find((x) => x.id == id);
      const photoURL = await photo(d.photo);
      if (!f.isConnected || o.stage !== 4) return;
      s.reviews.push({
        rating: d.rating,
        text: d.text,
        ids: o.items.map((p) => p.id),
        photo: photoURL,
        orderId: o.id,
      });
      return moveOrder(4);
    }
    if (a === "ai") {
      const q = d.question.trim();
      if (!q || busyAI) return;
      busyAI = true;
      dock.querySelector(".chat-error").textContent = "";
      f.elements.question.readOnly = true;
      const conversation = historyAI;
      dock.querySelector(".pending").textContent = q;
      dock.querySelector(".messages").scrollTop = 1e6;
      f.querySelector("button").disabled = true;
      f.querySelector("button").textContent = "กำลังตอบ…";
      try {
        const r = await request("ai", {
          message: q,
          history: historyAI
            .slice(-6)
            .map(({ role, content }) => ({ role, content })),
        });
        if (!r?.answer) throw Error("ไม่มีคำตอบ");
        if (conversation !== historyAI) return;
        historyAI.push(
          { role: "user", content: q },
          { role: "assistant", content: r.answer, sources: r.sources },
        );
        s.recent = [q, ...s.recent.filter((t) => t !== q)].slice(0, 10);
        save();
        drawChat();
      } catch {
        dock.querySelector(".chat-error").textContent =
          "ติดต่อ AI ไม่สำเร็จ กรุณาตรวจสอบอินเทอร์เน็ตแล้วส่งอีกครั้ง";
        dock.querySelector(".messages").scrollTop = 1e6;
      } finally {
        f.elements.question.readOnly = false;
        busyAI = false;
        dock.querySelector(".pending").textContent = "";
        f.querySelector("button").disabled = false;
        f.querySelector("button").textContent = "ส่ง";
      }
      return;
    }
    update(s.temporary ? "อัปเดตข้อมูลชั่วคราวแล้ว" : "บันทึกในเครื่องแล้ว");
  } catch (err) {
    toast(err.message);
  }
};
let latestNews;
async function newsItems(path) {
  const key = path.split("=")[1];
  if (key && contentCache[path]) return contentCache[path];
  try {
    if (!latestNews) {
      const response = await fetch(
        "https://www.doae.go.th/wp-json/wp/v2/posts?categories=184&per_page=12&_embed=wp:featuredmedia",
        { signal: AbortSignal.timeout(12000) },
      );
      if (!response.ok) throw Error();
      const strip = (html) =>
        new DOMParser()
          .parseFromString(html.replace(/<[^>]*>/g, " "), "text/html")
          .body.textContent.trim();
      latestNews = (await response.json()).map((x) => ({
        id: x.id,
        title: strip(x.title.rendered),
        text: strip(x.content.rendered),
        image: x._embedded?.["wp:featuredmedia"]?.[0]?.source_url || "",
        gallery: [
          ...x.content.rendered.matchAll(/<img[^>]+src="(https:[^"]+)"/gi),
        ].map((m) => m[1]),
      }));
    }
    return key ? latestNews.filter((x) => String(x.id) === key) : latestNews;
  } catch {
    return contentCache[path] || [];
  }
}
async function request(path, body) {
  const base = "https://gateway.we-builds.com/kaset-mall-api/";
  if (path.startsWith("feed")) return newsItems(path);
  const ai = path === "ai";
  try {
    const res = await fetch(base + (ai ? "AiWebChat" : "m/privilege/read"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(ai ? body : { limit: 999 }),
      signal: AbortSignal.timeout(ai ? 90000 : 10000),
    });
    if (!res.ok) throw Error();
    const json = await res.json(),
      data = json.data || json;
    if (ai) {
      if (!data.answer) throw Error();
      return data;
    }
    const list = json.objectData || data;
    if (!list.length) throw Error();
    return list.map((x) => ({
      title: x.title,
      image: /^https:/.test(x.imageUrl) ? x.imageUrl : "",
      text: (x.description || "").replace(/<[^>]*>/g, " "),
      code: x.code,
    }));
  } catch (err) {
    if (!ai) return contentCache.benefit;
    throw err;
  }
}
async function loadFeed(name) {
  const el = document.getElementById(name);
  try {
    const items = [
      ...(await request(
        name + (id && route === "news" ? "?id=" + encodeURIComponent(id) : ""),
      )),
    ];
    if (!items.length) throw Error();
    if (name === "benefit" && id && route === "benefits") {
      const selected = contentCache.benefit[Number(id)];
      if (selected) {
        items.splice(
          0,
          items.length,
          items.find((x) => x.title === selected.title) || selected,
        );
      }
    }
    el.innerHTML = items
      .map((x) =>
        name === "feed" && (!id || route === "home")
          ? link(
              "news/" + x.id,
              (x.image ? '<img src="' + esc(x.image) + '" alt="">' : "") +
                "<b>" +
                esc(x.title) +
                "</b>",
              "story",
            )
          : route === "home" && name === "benefit"
            ? link(
                "benefits",
                '<img src="' +
                  esc(x.image) +
                  '" alt=""><b>' +
                  esc(x.title) +
                  "</b>",
                "story",
              )
            : '<article class="panel article"><h3>' +
              esc(x.title) +
              "</h3>" +
              (x.image ? '<img src="' + esc(x.image) + '">' : "") +
              '<p style="white-space:pre-line">' +
              esc(x.text) +
              "</p>" +
              (x.gallery || [])
                .filter((g) => g !== x.image)
                .map(
                  (g) =>
                    '<a target="_blank" rel="noopener" href="' +
                    esc(g) +
                    '"><img loading="lazy" src="' +
                    esc(g) +
                    '"></a>',
                )
                .join("") +
              (x.code
                ? btn("code", "คัดลอก " + esc(x.code), "soft", x.code)
                : "") +
              "</article>",
      )
      .slice(0, route === "home" ? 3 : 99)
      .join("");
  } catch {
    el.innerHTML = "โหลดข้อมูลไม่ได้ " + btn("retry", "ลองใหม่", "soft");
  }
}
render();
