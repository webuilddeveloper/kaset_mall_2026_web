const pages = new Set([
  "home",
  "products",
  "product",
  "cart",
  "checkout",
  "orders",
  "order",
  "pay",
  "login",
  "register",
  "forgot",
  "thai-policy",
  "policy",
  "profile",
  "addresses",
  "coupons",
  "farm",
  "notes",
  "sellers",
  "store",
  "store-reviews",
  "seller",
  "seller-register",
  "search",
  "bestsellers",
  "news",
  "benefits",
]);
const base = new URL("../../", import.meta.url);
const homeRoutes = new Set([
  "home",
  "top",
  "shop",
  "best",
  "categories",
  "ai",
  "cat1",
  "cat2",
  "cat3",
  "cat4",
]);
function routeFromLocation() {
  if (location.hash) return location.hash.slice(1);
  const relative = location.pathname.slice(base.pathname.length);
  const name = relative.match(/^pages\/([^/]+)\//)?.[1] || "home";
  const query = new URLSearchParams(location.search);
  return [name, query.get("id"), query.get("sub")].filter((x) => x !== null).join("/");
}
function routeURL(route) {
  const [name, id, sub] = route.replace(/^#/, "").split("/");
  if (homeRoutes.has(name))
    return new URL("index.html" + (name === "home" || name === "top" ? "" : "#" + name), base);
  const url = new URL("pages/" + (pages.has(name) ? name : "products") + "/index.html", base);
  if (id !== undefined) url.searchParams.set("id", id);
  if (sub !== undefined) url.searchParams.set("sub", sub);
  return url;
}
export function installNavigation(app) {
  let current = routeFromLocation();
  const nativeReplace = history.replaceState.bind(history);
  const replaceState = (state, title, url) => {
    if (typeof url === "string" && url.startsWith("#")) {
      current = url.slice(1);
      nativeReplace(state, title, routeURL(current));
    } else nativeReplace(state, title, url);
  };
  const change = (destination, replace = false) => {
    destination = destination.replace(/^#/, "");
    const from = current;
    current = destination;
    const state = { page: destination, from };
    if (replace) nativeReplace(state, "", routeURL(destination));
    else history.pushState(state, "", routeURL(destination));
    app.onRouteChange?.({ oldURL: new URL("#" + from, base).href });
  };
  app.navigation = {
    get hash() {
      return "#" + current;
    },
    set hash(value) {
      change(value);
    },
    replace: (value) => change(value, true),
    replaceState,
    page: () => (homeRoutes.has(current.split("/")[0]) ? "home" : current.split("/")[0]),
    refreshLinks() {
      for (const anchor of document.querySelectorAll("a[href]")) {
        const href = anchor.getAttribute("href");
        const destination = anchor.dataset.route ?? (href?.startsWith("#") ? href.slice(1) : null);
        if (destination === null) continue;
        anchor.dataset.route = destination;
        anchor.href = routeURL(destination).href;
      }
    },
    toURL: routeURL,
  };
  app.navigation.refreshLinks();
  const observer = new MutationObserver(() => app.navigation.refreshLinks());
  observer.observe(document.querySelector("#app"), { childList: true, subtree: true });

  document.addEventListener("click", (event) => {
    const anchor = event.target.closest("a[href]");
    if (
      !anchor ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const href = anchor.dataset.route;
    if (href === undefined) return;
    // Profile trigger opens its account menu, handled by the component.
    if (anchor.matches('.actions a[data-route="profile"]')) return;
    event.preventDefault();
    const isAuth = app.authRoutes?.includes(app.route) && app.authRoutes?.includes(href);
    change(href, isAuth || (app.route === "addresses" && href.startsWith("addresses/")));
  });
  window.addEventListener("popstate", () => {
    const old = current;
    current = routeFromLocation();
    app.onRouteChange?.({ oldURL: new URL("#" + old, base).href });
  });
  window.addEventListener("hashchange", (event) => {
    const route = routeFromLocation();
    if (route === current) return;
    current = route;
    app.onRouteChange?.(event);
  });
}
