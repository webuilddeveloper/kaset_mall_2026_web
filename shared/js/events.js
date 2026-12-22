import { app } from "./context.js";

export function register() {}

export function installInteractions1() {
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-catalog-page]");
    if (!button) return;
    app.catalogPage = Number(button.dataset.catalogPage);
    if (document.querySelector("#workspace .product-results")) {
      app.render();
      document.querySelector("#workspace .result-count")?.scrollIntoView({ block: "start" });
    } else {
      app.showPreview(/^cat[1-4]$/.test(app.route) ? app.route.slice(3) : null);
      app.previewList.scrollIntoView({ block: "start" });
    }
  });
}

export function installInteractions2() {
  document.addEventListener("input", app.filterOrders);
}

export function installInteractions3() {
  document.addEventListener("click", async (e) => {
    const t = e.target.closest("[data-track]");
    if (t) {
      const list = t.closest(".km-record").querySelector("ol");
      list.hidden = !list.hidden;
      t.setAttribute("aria-expanded", String(!list.hidden));
    }
  });
}

export function installInteractions4() {
  if (history.state?.page !== app.currentPath()) app.markPage();
}

export function initializeOnRouteChange() {
  app.onRouteChange = (event) => {
    const from = new URL(event.oldURL).hash.slice(1) || "top";
    const to = app.currentPath();
    if (history.state?.page !== to) app.markPage(from);
    if (!app.s.user && !app.authRoutes.includes(to) && to !== "policy") {
      app.pendingCart = null;
      app.back = "";
    }
    app.transitionPage();
  };
}

export function installInteractions6() {
  document.addEventListener("click", (e) => {
    const anchor = e.target.closest("a[data-route]");
    if (!anchor || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.defaultPrevented) return;
    const dest = anchor.dataset.route;
    if (app.authRoutes.includes(app.route) && app.authRoutes.includes(dest)) {
      e.preventDefault();
      app.replacePage(dest);
    } else if (app.route === "addresses" && dest.startsWith("addresses/")) {
      e.preventDefault();
      app.replacePage(dest);
    }
  });
}

export function installInteractions7() {
  document.addEventListener("input", ({ target }) => {
    if (app.route === "product" && target.name === "q" && target.validity.valid && target.value)
      app.navigation.replaceState({ ...history.state, quantity: target.value }, "");
    if (app.route === "orders" && ["orderFilter", "orderQuery"].includes(target.id)) {
      const filters = {
        query: app.main.querySelector("#orderQuery").value,
        stage: app.main.querySelector("#orderFilter").value,
      };
      app.navigation.replaceState({ ...history.state, filters }, "");
    }
  });
}

export function installInteractions8() {
  document.addEventListener("change", (e) => {
    const x = e.target,
      d = x.dataset;
    if (d.qty) {
      app.s.cart[d.qty] = Math.min(app.product(d.qty).stock, Math.max(1, Math.floor(+x.value)));
      app.update();
    }
    if (x.id === "select-cart") {
      app.s.skip = x.checked ? [] : Object.keys(app.s.cart);
      return app.update();
    }
    if (d.select) {
      app.s.skip = app.s.skip.filter((k) => k !== d.select);
      if (!x.checked) app.s.skip.push(d.select);
      app.update();
    }
    if (x.name === "delivery") {
      app.fee = +x.value;
      app.render();
      app.main.querySelector('[name="delivery"]:checked')?.focus({ preventScroll: true });
    }
    if (x.id === "coupon") {
      app.chosen = +x.value;
      app.render();
      app.main.querySelector("#coupon")?.focus({ preventScroll: true });
    }
  });
}

export function installInteractions9() {
  document.addEventListener("click", async (e) => {
    if (e.target.closest('a[data-route="ai"]')) {
      e.preventDefault();
      return app.toggleChat(true);
    }
    const b = e.target.closest("[data-do]");
    if (!b) return;
    const a = b.dataset.do,
      v = b.dataset.v;
    if (a === "recalc") {
      delete app.s.farm;
      return app.update();
    }
    if (a === "closeChat") return app.toggleChat(false);
    if (a === "thaid" && app.route === "login" && !app.s.user) {
      b.disabled = true;
      const popup = document.createElement("dialog");
      popup.className = "thai-wait";
      popup.innerHTML = '<div role="status">กำลังเตรียมโปรไฟล์ ThaiD…</div>';
      app.main.append(popup);
      popup.showModal();
      setTimeout(() => {
        const proceed = popup.open && b.isConnected && app.route === "login";
        popup.remove();
        b.disabled = false;
        if (proceed) app.replacePage("thai-policy");
      }, 800);
      return;
    }
    if (a === "thaiAccept" && app.route === "thai-policy" && !app.s.user) {
      app.back = app.back || "home";
      return app.enterAccount({ temporary: true }, {
        ...app.blank(),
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
        .then(() => app.toast("คัดลอกแล้ว"))
        .catch(() => app.toast("คัดลอกไม่สำเร็จ"));
    if (a === "retry") return app.render();
    if (a === "plus" || a === "minus") {
      app.s.cart[v] = Math.max(
        1,
        Math.min(app.product(v).stock, app.s.cart[v] + (a === "plus" ? 1 : -1)),
      );
      return app.update();
    }
    if (a === "remove") {
      const keys = v ? [v] : app.lines().map((p) => String(p.id));
      if (!keys.length) return;
      const target = v ? `“${app.product(v).name}”` : `สินค้าที่เลือก ${keys.length} รายการ`;
      if (!(await app.mainPopup(`ลบ${target}ออกจากตะกร้าหรือไม่?`))) return;
      for (const k of keys) delete app.s.cart[k];
      app.s.skip = app.s.skip.filter((k) => app.s.cart[k]);
    }
    if (a === "logout" || a === "clear") {
      if (a === "clear" && !(await app.mainPopup("ลบบัญชีนี้และข้อมูลทั้งหมดของบัญชีอย่างถาวร?")))
        return;
      return app.signOut(a === "clear");
    }
    if (a === "pickAddress" && app.route === "addresses" && app.id === "checkout") {
      app.selectedShipping = app.s.addresses[Number(v)];
      return app.returnTo("checkout");
    }
    if (a === "default" && Number(v) > 0) {
      app.s.addresses.unshift(app.s.addresses.splice(Number(v), 1)[0]);
      app.save();
      return app.replacePage(app.id === "profile" ? "addresses/profile" : "addresses");
    }
    if (a === "delete") {
      if (!(await app.mainPopup("ลบที่อยู่นี้?"))) return;
      app.s.addresses.splice(Number(v), 1);
      app.save();
      return app.replacePage(app.id === "checkout" ? "addresses/checkout" : "addresses");
    }
    if (a === "collect") {
      app.s.coupons.push(app.offers[v]);
      app.note("เก็บคูปอง " + app.offers[v].name);
    }
    if (a === "claim" && app.s.last !== app.date()) {
      const i = app.s.days % app.dailyRewards.length;
      app.s.days = i + 1;
      app.s.last = app.date();
      app.s.coupons.push({ ...app.dailyRewards[i] });
      app.note("รับคูปองเช็กอินวันที่ " + app.s.days);
    }
    if (a === "order" && app.route === "checkout") {
      const items = app.checkoutItems(),
        coupon = app.s.coupons[app.chosen];
      if (!items.length || !app.shippingDestination()) return app.render();
      if (items.some((p) => p.shopId.startsWith("local-"))) {
        if (!app.member || app.member.shopId || b.disabled) return;
        const account = app.member;
        if (!account.token && !account.buyerToken) {
          b.disabled = true;
          try {
            await app.connectBuyer(account, app.s);
          } catch (error) {
            return app.toast(error.message);
          } finally {
            b.disabled = false;
          }
          if (app.member !== account || !b.isConnected) return;
        }
        if (items.some((p) => p.q > app.product(p.id).stock))
          return app.toast("จำนวนสินค้าเกินสต็อก");
      }
      const split = app.splitStoreOrders(items, app.fee, coupon, app.shippingDestination());
      const backup = structuredClone(app.s);
      b.disabled = true;
      const n = split[0].id;
      app.s.orders.unshift(...split);
      if (!app.directPurchase) items.forEach((p) => delete app.s.cart[p.id]);
      app.note("คำสั่งซื้อ KM" + n + " · รอชำระเงิน");
      if (!(await app.saveCheckout(split, backup))) return;
      app.directPurchase = null;
      app.chosen = -1;
      return app.replacePage("pay/" + n);
    }
    if (a === "moveOrder") return app.moveOrder(Number(v));
    if (a === "restoreOrder") {
      const o = app.s.orders.find((x) => x.id == app.id);
      if (!o || o.returned || o.stage !== 0) return;
      if (o.items.some((p) => (app.s.cart[p.id] || 0) + p.q > app.product(p.id).stock))
        return app.toast("จำนวนรวมเกินสต็อก กรุณาตรวจสอบตะกร้า");
      if (!(await app.mainPopup("ยกเลิกรายการนี้และนำสินค้ากลับเข้าตะกร้า?"))) return;
      const backup = structuredClone(app.s);
      for (const p of o.items) app.s.cart[p.id] = (app.s.cart[p.id] || 0) + p.q;
      app.s.skip = app.s.skip.filter((k) => !o.items.some((p) => p.id == k));
      o.returned = true;
      app.note("นำสินค้า KM" + app.id + " กลับเข้าตะกร้าแล้ว");
      if (!(await app.saveCheckout([o], backup))) return;
      return app.go("cart");
    }
    if (a === "read") app.s.notes.forEach((n) => (n.read = true));
    if (a === "seen") app.s.notes[v].read = true;
    if (a === "delnote" && (await app.mainPopup("ลบข้อความ?"))) app.s.notes.splice(+v, 1);
    if (a === "ask") {
      const x = document.querySelector("[name=question]");
      x.value = v;
      return x.focus();
    }
    if (app.busyAI && ["new", "dark", "forget"].includes(a)) return app.toast("กรุณารอคำตอบก่อน");
    if (a === "new") app.historyAI = [];
    if (a === "dark") app.s.dark = !app.s.dark;
    if (a === "forget") app.s.recent = [];
    if (["dark", "new", "forget"].includes(a)) {
      app.save();
      return app.drawChat();
    }
    if (a === "copy")
      return navigator.clipboard
        .writeText(app.historyAI[v].content)
        .then(() => app.toast("คัดลอกแล้ว"))
        .catch(() => app.toast("คัดลอกไม่สำเร็จ"));
    app.update();
  });
}

export function installInteractions10() {
  document.addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target,
      d = Object.fromEntries(new FormData(f)),
      a = f.dataset.form;
    try {
      if (a === "search")
        return app.go(d.term.trim() ? "search/" + encodeURIComponent(d.term.trim()) : "shop");
      if (a === "login" || a === "register" || a === "seller-register") return app.access(f, d, a);
      if (a === "profile") {
        d.name = d.name.trim();
        if (!d.name) return app.toast("กรุณากรอกชื่อและนามสกุล");
        if (!app.s.temporary) d.email = app.s.email;
        d.avatar = (await app.photo(d.avatar)) || app.s.avatar;
        return await app.commitProfile(d);
      }
      if (a === "address") {
        let t = app.addressKeys.map((_, i) => d["a" + i].trim()).join(" · ");
        if (app.sub !== undefined) app.s.addresses[app.sub] = t;
        else if (["checkout", "farm"].includes(app.id)) app.s.addresses.push(t);
        else app.s.addresses.unshift(t);
        if (app.id === "checkout") app.selectedShipping = t;
        app.save();
        if (app.id === "farm") return app.replacePage("farm");
        if (app.id === "checkout") return app.returnTo("checkout");
        if (history.state?.from === "profile") return app.returnTo("profile");
        return app.replacePage("addresses");
      }
      if (a === "add") {
        if (app.product(app.id)?.stock === 0) return app.toast("สินค้าหมดแล้ว กรุณาเลือกสินค้าอื่น");
        if (!app.s.user) {
          app.pendingCart = { id: app.id, q: Number(d.q), buy: e.submitter?.name === "buy" };
          app.back = app.pendingCart.buy ? "checkout" : "cart";
          return app.go("login");
        }
        if (e.submitter?.name === "buy") {
          app.directPurchase = { ...app.product(app.id), q: Number(d.q) };
          app.chosen = -1;
          app.fee = 30;
          return app.go("checkout");
        }
        const p = app.product(app.id),
          q = (app.s.cart[app.id] || 0) + Number(d.q);
        if (q > p.stock) return app.toast("จำนวนรวมเกินสต็อก");
        app.s.cart[app.id] = q;
        app.s.skip = app.s.skip.filter((k) => k !== app.id);

        app.save();
        return app.go("cart");
      }
      if (a === "farm") {
        const farm = app.farmFormData(f);
        if (!farm) return;
        if (
          !(await app.mainPopup(
            Object.values(farm).filter(Boolean).join(" • ") + " คำนวณจำนวนกระสอบ?",
          ))
        )
          return;
        app.s.farm = farm;
      }
      if (a === "review") {
        if (app.s.orders.find((x) => x.id == app.id)?.stage !== 4) return;
        const o = app.s.orders.find((x) => x.id == app.id);
        const photoURL = await app.photo(d.photo);
        if (!f.isConnected || o.stage !== 4) return;
        app.s.reviews.push({
          rating: d.rating,
          text: d.text,
          ids: o.items.map((p) => p.id),
          photo: photoURL,
          orderId: o.id,
        });
        return app.moveOrder(4);
      }
      if (a === "ai") {
        const q = d.question.trim();
        if (!q || app.busyAI) return;
        app.busyAI = true;
        app.dock.querySelector(".chat-error").textContent = "";
        f.elements.question.readOnly = true;
        const conversation = app.historyAI;
        app.dock.querySelector(".pending").textContent = q;
        app.dock.querySelector(".messages").scrollTop = 1e6;
        f.querySelector("button").disabled = true;
        f.querySelector("button").textContent = "กำลังตอบ…";
        try {
          const r = await app.request("ai", {
            message: q,
            history: app.historyAI.slice(-6).map(({ role, content }) => ({ role, content })),
          });
          if (!r?.answer) throw Error("ไม่มีคำตอบ");
          if (conversation !== app.historyAI) return;
          app.historyAI.push(
            { role: "user", content: q },
            { role: "assistant", content: r.answer, sources: r.sources },
          );
          app.s.recent = [q, ...app.s.recent.filter((t) => t !== q)].slice(0, 10);
          app.save();
          app.drawChat();
        } catch {
          app.dock.querySelector(".chat-error").textContent =
            "ติดต่อ AI ไม่สำเร็จ กรุณาตรวจสอบอินเทอร์เน็ตแล้วส่งอีกครั้ง";
          app.dock.querySelector(".messages").scrollTop = 1e6;
        } finally {
          f.elements.question.readOnly = false;
          app.busyAI = false;
          app.dock.querySelector(".pending").textContent = "";
          f.querySelector("button").disabled = false;
          f.querySelector("button").textContent = "ส่ง";
        }
        return;
      }
      app.update(app.s.temporary ? "อัปเดตข้อมูลชั่วคราวแล้ว" : "บันทึกในเครื่องแล้ว");
    } catch (err) {
      app.toast(err.message);
    }
  });
}
