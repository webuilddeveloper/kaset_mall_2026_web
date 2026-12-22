import { app } from "../context.js";
import { productCard } from "../components/product-card.js";

export function register() {
  app.refreshMarket = async function (data) {
    let { shops, products } = data || (await app.accountRequest("catalog", {}));
    const account = app.member;
    const ownShop = account?.shopId && shops.find(shop => shop.id === account.shopId);
    if (ownShop && !ownShop.phone && /^[0-9]{10}$/.test(app.s.phone || "")) {
      const updated = await app.accountRequest("shop-contact", { phone: app.s.phone }, account.token);
      if (app.member !== account) return false;
      ({ shops, products } = updated);
    }
    const version = JSON.stringify([shops, products]);
    if (version === app.marketVersion) return false;
    app.marketVersion = version;
    app.localShops = shops;
    const local = products.map((p) => ({
      ...p,
      shopName: shops.find((s) => s.id === p.shopId).name,
      image: p.photoId ? app.accountBase + "/api/product-image/" + p.photoId : app.cat(p.type).img,
      subcategory: app.cat(p.type).name,
    }));
    app.products = [...local, ...app.catalog.products];
    const template = document.createElement("template");
    template.innerHTML = app.products.map((p) => productCard(p)).join("");
    app.previewCards = [...template.content.children];
    return true;
  };

  app.syncSales = async function () {
    const account = app.member;
    const token = account?.token || account?.buyerToken;
    if (!token) return false;
    const { orders } = await app.accountRequest("sales", {}, token);
    if (account !== app.member) return false;
    if (account.shopId) {
      const changed = JSON.stringify(account.sales) !== JSON.stringify(orders);
      account.sales = orders;
      return changed;
    }
    let changed = false;
    for (const sale of orders) {
      const o = app.s.orders.find((x) => x.id === sale.id && x.shopId === sale.shopId);
      if (!o || o.stage >= sale.stage) continue;
      const { stage, carrier, trackingNumber, timestamps } = sale;
      Object.assign(o, { stage, carrier, trackingNumber, timestamps });
      app.note(app.orderRef(o) + " · " + app.orderStatus(o));
      changed = true;
    }
    if (changed) app.save();
    return changed;
  };
}
export function installInteractions1() {
  app.products.forEach(
    (p) => (p.shopId = app.mockShops.find((shop) => shop.name === p.shopName).id),
  );
  app.localShops = [];
}
export function installInteractions5() {
  let pending = false;
  let syncing = false;
  async function sync() {
    if (document.hidden || syncing || app.savingSale) return;
    syncing = true;
    try {
      const catalogChanged = await app.refreshMarket();
      const ordersChanged = await app.syncSales();
      pending ||= (catalogChanged && ["seller","top","home","shop","products","store","search","product","cart","checkout"].includes(app.route)) ||
        (ordersChanged && ["seller","orders","order","notes"].includes(app.route));
      if (pending && !app.main.querySelector("dialog[open], form:focus-within, details[open]:not(.inventory-editor), input:focus, select:focus, [data-form=seller-ship] input:valid")) {
        pending = false;
        app.render();
      }
    } catch (error) {
      if (app.member?.token && app.route === "seller") app.toast(error.message);
    } finally { syncing = false; }
  }
  window.addEventListener("focus", sync);
  setInterval(sync, 12000);
}
