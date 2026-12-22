import { app } from "../context.js";

export function register() {
  app.allShops = function allShops() {
    return [...app.mockShops, ...app.localShops];
  };

  app.storeCode = function storeCode(shopId) {
    const shops = app.allShops(),
      index = shops.findIndex((x) => x.id === shopId);
    return index < 0 ? "S000" : shops[index].code || "S" + String(index + 1).padStart(3, "0");
  };

  app.purchaseRef = function purchaseRef(o) {
    return "KM" + (o.paymentId || o.id);
  };

  app.orderRef = function orderRef(o) {
    return (
      app.purchaseRef(o) +
      (o.paymentId && o.shopId ? "-" + (o.shopCode || app.storeCode(o.shopId)) : "")
    );
  };

  app.shopGroups = function shopGroups(items) {
    return [...new Set(items.map((p) => p.shopId || app.product(p.id)?.shopId))].map((shopId) => ({
      shopId,
      shopName: app.allShops().find((x) => x.id === shopId)?.name || "เกษตร Mall",
      items: items.filter((p) => (p.shopId || app.product(p.id)?.shopId) === shopId),
    }));
  };

  app.marketplaceQuote = function marketplaceQuote(items, shipping, coupon) {
    return app.quote(items, shipping * app.shopGroups(items).length, coupon);
  };

  app.splitStoreOrders = function splitStoreOrders(items, shipping, coupon, address) {
    const groups = app.shopGroups(items),
      bill = app.marketplaceQuote(items, shipping, coupon);
    const paymentId = Date.now(),
      free = !!bill.eligible && coupon.discount === "ส่งฟรี";
    let allocated = 0;
    return groups.map((g, i) => {
      const base = app.total(g.items);
      const discount =
        i === groups.length - 1
          ? bill.discount - allocated
          : free
            ? shipping
            : Math.floor((bill.discount * base) / bill.base);
      allocated += discount;
      return {
        ...g,
        shopCode: app.storeCode(g.shopId),
        id: paymentId + i,
        paymentId,
        base,
        fee: shipping,
        discount,
        sum: base + shipping - discount,
        address,
        customerName: app.s.name,
        stage: 0,
        deadline: paymentId + 600000,
        localFlow: true,
        timestamps: [paymentId],
        couponName: bill.eligible ? coupon.name : "",
        carrier: "",
        trackingNumber: "",
      };
    });
  };

  app.paymentOrders = function paymentOrders(o) {
    return o.paymentId
      ? app.s.orders.filter((x) => x.paymentId === o.paymentId && !x.returned)
      : [o];
  };

  app.shopOrderSummary = function shopOrderSummary(items) {
    return app
      .shopGroups(items)
      .map(
        (g) =>
          '<section class="store-group"><div class="store-group-head"><b>' +
          app.esc(g.shopName) +
          "</b><span>" +
          g.items.length +
          " รายการ</span></div>" +
          g.items.map((p) => app.orderRow(p, false)).join("") +
          "</section>",
      )
      .join("");
  };
}

export function initializeMockShops() {
  app.mockShops = [...new Set(app.products.map((p) => p.shopName))].map((name, i) => ({
    id: "shop-" + (i + 1),
    code: "S" + String(i + 1).padStart(3, "0"),
    name,
    description: "สินค้าและอุปกรณ์สำหรับเกษตรกร",
    status: "active",
  }));
}
