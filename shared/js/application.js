import { app } from "./context.js";

export function register() {
  app.render = function render() {
    clearInterval(app.orderTimer);
    [app.route, app.id, app.sub] = app.navigation.hash.slice(1).split("/");
    app.route = app.route || "home";
    const seller = !!app.member?.shopId;
    if (!seller && document.title === "ศูนย์ผู้ขาย | เกษตร Mall") document.title = "เกษตร Mall";
    document.body.classList.toggle("seller-mode", seller);
    if (seller && app.route !== "seller") return app.replacePage("seller");
    if (app.route === "sellers") return app.replacePage("products");
    if (!seller && app.s.user && ["seller", "seller-register"].includes(app.route))
      return app.replacePage(app.member?.shopId ? "seller" : "home");
    if (!["checkout", "addresses", "coupons"].includes(app.route)) app.directPurchase = null;
    if (
      app.route !== "checkout" &&
      app.route !== "coupons" &&
      !(app.route === "addresses" && app.id === "checkout")
    )
      app.selectedShipping = null;
    if (app.route === "prefs") return app.navigation.replace("notes");
    if (app.route === "policy" && app.main.querySelector("[data-form=register]"))
      app.savedRegistration = app.main.querySelector(".access");
    if (app.route !== "register" && app.route !== "policy") app.savedRegistration = null;
    if (app.s.user && ["login", "register", "thai-policy"].includes(app.route))
      return app.replacePage("profile");
    app.main.dataset.page = app.route;
    if (
      !app.s.user &&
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
        "seller",
      ].includes(app.route)
    ) {
      app.back = app.navigation.hash.slice(1);
      return app.replacePage("login");
    }
    const front = document.getElementById("front");
    const onFront = /^(top|home|shop|categories|cat[1-4]|best|ai)$/.test(app.route);
    front.hidden = !onFront;
    app.main.hidden = onFront;
    for (const [key, count] of Object.entries({
      cart: Object.values(app.s.cart).reduce((a, b) => a + b, 0),
      notes: app.s.notes.filter((n) => !n.read).length,
    })) {
      document.querySelector('.actions a[data-route="' + key + '"]').dataset.count = count || "";
    }
    if (onFront) {
      app.main.classList.remove("checkout-address");
      app.showPreview(/^cat[1-4]$/.test(app.route) ? app.route.slice(3) : null);
      app.main.innerHTML = "";
      if (app.route === "ai") app.toggleChat(true);
      if (app.route === "home" || app.route === "top") scrollTo({ top: 0, behavior: "instant" });
      else document.getElementById(app.route)?.scrollIntoView({ behavior: "instant" });
      return;
    }
    if (seller) {
      document.title = "ศูนย์ผู้ขาย | เกษตร Mall";
      app.main.replaceChildren(app.sellerCenter());
      return;
    }
    const content = (
      {
        store: app.storefront,
        "store-reviews": app.storeReviewsPage,

        "seller-register": app.sellerRegister,
        search: app.searchPage,
        products: app.listing,
        bestsellers: app.bestsellersPage,
        product: () => app.detail(app.product(app.id)),
        cart: app.cart,
        checkout: app.checkout,
        orders: app.orders,
        order: app.order,
        pay: app.payPage,
        "thai-policy": app.thai_policyPage,
        login: app.loginPage,

        register: app.registerPage,
        policy: app.policyPage,
        forgot: app.forgotPage,
        profile: app.profile,
        addresses: app.addresses,
        coupons: app.coupons,
        farm: app.farm,
        notes: app.notices,

        news: app.newsPage,
        benefits: app.benefitsPage,
      }[app.route] || app.listing
    )();
    const checkoutAddress = app.route === "addresses" && app.id === "checkout";
    app.main.classList.toggle("checkout-address", checkoutAddress);
    app.main.innerHTML =
      app.s.user && !checkoutAddress && app.memberMenus().some(([path]) => path === app.route)
        ? app.accountLayout(content)
        : content;
    if (app.route === "register" && app.savedRegistration) {
      app.main.replaceChildren(app.savedRegistration);
      app.savedRegistration = null;
    }
    if (app.route === "product" && history.state?.quantity) {
      const quantity = app.main.querySelector("[name=q]");
      if (quantity) quantity.value = history.state.quantity;
    }
    if (app.route === "orders" && history.state?.filters) {
      const query = app.main.querySelector("#orderQuery");
      query.value = history.state.filters.query;
      app.main.querySelector("#orderFilter").value = history.state.filters.stage;
      app.filterOrders({ target: query });
    }

    const selectCart = app.main.querySelector("#select-cart");
    if (selectCart) selectCart.indeterminate = app.lines().length > 0 && !selectCart.checked;
    app.watchOrder();
    if (document.querySelector("#feed")) app.loadFeed("feed");
    if (document.querySelector("#benefit")) app.loadFeed("benefit");
  };
}

export function initializeSavedRegistration() {
  app.savedRegistration = undefined;
}
