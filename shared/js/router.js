import { app } from "./context.js";

export function register() {
  app.markPage = function markPage(from = "") {
    app.navigation.replaceState({ page: app.currentPath(), from }, "");
  };

  app.replacePage = function replacePage(path, from = history.state?.from || "") {
    app.navigation.replaceState({ page: path, from }, "", "#" + path);
    app.transitionPage();
  };

  app.returnTo = function returnTo(path) {
    if (history.state?.from === path) history.back();
    else app.replacePage(path, "");
  };

  app.transitionPage = function transitionPage() {
    const draw = () => {
      app.render();
      if (!app.main.hidden) app.positionPage();
    };
    app.activePageTransition?.skipTransition();
    draw();
  };

  app.positionPage = function positionPage() {
    if (app.route === "addresses" && app.sub !== undefined) {
      const field = app.main.querySelector("[name=a0]");
      if (field) {
        field.focus({ preventScroll: true });
        field.closest("form").scrollIntoView({ block: "start", behavior: "instant" });
        return;
      }
    }
    if (app.route === "addresses" || app.route === "checkout" || app.route === "orders") {
      scrollTo({ top: 0, behavior: "instant" });
    } else scrollTo({ top: 0, behavior: "instant" });
  };
}

export function initializeCurrentPath() {
  app.currentPath = () => app.navigation.hash.slice(1) || "top";
}

export function initializeAuthRoutes() {
  app.authRoutes = ["login", "register", "seller-register", "forgot", "thai-policy"];
}

export function initializeActivePageTransition() {
  app.activePageTransition = undefined;
}
