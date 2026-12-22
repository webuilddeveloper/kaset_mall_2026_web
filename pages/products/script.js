import { app } from "../../shared/js/context.js";

export function register() {
  app.listing = function listing() {
    // Older links indexed subcategories across the entire catalog.
    if (!app.id && app.sub) {
      const name = [...new Set(app.products.map((p) => p.subcategory))][Number(app.sub) - 1];
      const match = app.products.find((p) => p.subcategory === name);
      if (match) {
        app.id = match.type;
        const names = [
          ...new Set(app.products.filter((p) => p.type === app.id).map((p) => p.subcategory)),
        ];
        app.sub = String(names.indexOf(name) + 1);
        app.navigation.replaceState(history.state, "", "#products/" + app.id + "/" + app.sub);
      }
    }
    const category = app.cat(app.id);
    const items = category ? app.products.filter((p) => p.type === category.id) : app.products;
    const names = [...new Set(items.map((p) => p.subcategory))];
    const selected = category && names[Number(app.sub) - 1];
    const visible = selected ? items.filter((p) => p.subcategory === selected) : items;
    const base = "products/" + category?.id;
    const filters = category
      ? '<div class="subfilters" role="group" aria-label="หมวดหมู่ย่อย">' +
        app.link(base, "ทั้งหมด", selected ? "soft" : "cta") +
        names
          .map((name, i) =>
            app.link(base + "/" + (i + 1), name, selected === name ? "cta" : "soft"),
          )
          .join("") +
        "</div>"
      : "";
    return (
      app.title(category?.name || "สินค้าทั้งหมด") +
      app.cats() +
      filters +
      '<div class="result-count">' +
      app.esc(selected || category?.name || "สินค้าทั้งหมด") +
      " · " +
      visible.length +
      " รายการ</div>" +
      app.grid(
        visible.slice(
          app.pageFor("listing/" + app.id + "/" + app.sub, visible.length),
          app.catalogPage * app.catalogPageSize,
        ),
      ) +
      app.catalogPagination(visible.length)
    );
  };
}
