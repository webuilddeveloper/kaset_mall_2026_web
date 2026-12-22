import { app } from "../context.js";

export function register() {
  app.orderStatus = function orderStatus(o) {
    if (o.returned) return "คืนสินค้าเข้าตะกร้าแล้ว";
    if (!o.deadline && !o.stage) return "ฉบับร่าง";
    return app.steps[o.stage];
  };

  app.saveCheckout = async function (orders, backup) {
    const sales = orders.filter(o => o.shopId?.startsWith("local-"));
    if (!sales.length) { app.save(); return true; }
    const account = app.member;
    const payload = JSON.stringify(app.s);
    const write = app.writing.then(() => app.persist(account, payload, null, sales));
    app.writing = write.catch(() => {});
    try {
      await write;
      return account === app.member;
    } catch (error) {
      if (account === app.member) {
        app.s = backup;
        app.render();
        app.toast(error.message);
      }
      return false;
    }
  };

  app.moveOrder = async function moveOrder(expected, orderId = app.id) {
    const o = app.s.orders.find((x) => x.id == orderId);
    if (!o || o.returned || o.stage !== expected || expected >= 5 || (!o.deadline && !expected))
      return;
    if (app.savingSale) return;
    const sales = (expected === 0 && app.route === "pay" ? app.paymentOrders(o) : [o]).filter(
      (x) => x.shopId?.startsWith("local-") && x.stage === expected,
    );
    const backup = sales.length ? structuredClone(app.s) : null;
    clearInterval(app.orderTimer);
    if (expected === 0 && o.paymentId && app.route === "pay") {
      app
        .paymentOrders(o)
        .filter((x) => x.id !== o.id && x.stage === 0)
        .forEach((x) => {
          x.stage = 1;
          x.timestamps[1] = Date.now();
          app.note(x.shopName + " · รับคำสั่งซื้อ " + app.orderRef(x));
        });
    }
    if (expected === 2 && sales.length) {
      o.timestamps[3] = Date.now();
      o.stage = 4;
    } else o.stage++;
    o.timestamps ??= [o.id];
    o.timestamps[o.stage] = Date.now();
    app.note(app.orderRef(o) + " · " + app.orderStatus(o));
    if (sales.length) {
      const account = app.member;
      app.savingSale = true;
      const write = app.writing.then(() =>
        app.persist(account, JSON.stringify(app.s), null, sales),
      );
      app.writing = write.catch(() => {});
      try {
        await write;
      } catch (error) {
        if (app.member === account) {
          app.s = backup;
          app.render();
          app.toast("บันทึกไม่ได้ กรุณาตรวจสอบราคาและจำนวนคงเหลืออีกครั้ง");
        }
        return;
      } finally {
        app.savingSale = false;
      }
      if (app.member !== account) return;
      await app.refreshMarket().catch(() => app.toast("กรุณารีเฟรชเพื่อดูสต็อกล่าสุด"));
    } else app.save();
    if (app.route === "orders") {
      const query = document.getElementById("orderQuery").value;
      const filter = document.getElementById("orderFilter").value;
      app.render();
      const input = document.getElementById("orderQuery");
      input.value = query;
      document.getElementById("orderFilter").value = filter;
      app.filterOrders({ target: input });
      app.toast(app.orderRef(o) + " · " + app.orderStatus(o));
      return;
    }
    if (expected === 0) {
      const paymentPage = app.currentPath();
      const track = await app.mainPopup(
        "รายการซื้อ " +
          app.purchaseRef(o) +
          " อยู่ระหว่างจัดเตรียมสินค้า คุณสามารถติดตามสถานะคำสั่งซื้อได้",
        {
          title: "อัปเดตคำสั่งซื้อเรียบร้อย",
          symbol: "✓",
          cancelLabel: "กลับหน้าหลัก",
          confirmLabel: "ติดตามคำสั่งซื้อ",
        },
      );
      if (app.currentPath() === paymentPage) app.replacePage(track ? "orders" : "top");
    } else if (o.stage >= 4) app.replacePage("orders/" + o.stage);
    else app.render();
  };

  app.watchOrder = function watchOrder() {
    clearInterval(app.orderTimer);
    const el = document.getElementById("remaining");
    if (!el) return;
    const end = Date.now() + 30000;
    app.orderTimer = setInterval(() => {
      if (!el.isConnected) {
        clearInterval(app.orderTimer);
        return;
      }
      const secs = Math.ceil((end - Date.now()) / 1000);
      if (secs <= 0) {
        clearInterval(app.orderTimer);
        el.textContent = "พร้อมยืนยัน";
        return;
      }
      el.textContent = "00:" + String(secs).padStart(2, "0");
    }, 1000);
  };
}

export function initializeSteps() {
  app.steps = [
    "รอชำระเงิน",
    "กำลังจัดเตรียมสินค้า",
    "กำลังจัดส่ง",
    "รอรับสินค้า",
    "รอรีวิว",
    "รีวิวแล้ว",
  ];
}

export function initializeOrderTimer() {
  app.orderTimer = undefined;
}
