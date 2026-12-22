import { app } from "../context.js";

export function register() {
  app.tile = function tile(r, img, t, d = "") {
    return app.link(
      r,
      img +
        "<div><b>" +
        t +
        "</b>" +
        (d ? "<small>" + d + "</small>" : "") +
        "</div>" +
        app.icon("chevron-right"),
      app.route === "products" && r === "products/" + app.id ? "tile selected" : "tile",
    );
  };

  app.cats = function cats() {
    return (
      '<div class="cats">' +
      app.categories
        .map((c) => app.tile("products/" + c.id, '<img src="' + c.img + '" alt="">', c.name))
        .join("") +
      "</div>"
    );
  };
}
