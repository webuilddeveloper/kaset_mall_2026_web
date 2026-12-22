import { app } from "../../shared/js/context.js";
export function register() {
  app.searchPage = function searchPage() {
    let term = "";
    try {
      term = decodeURIComponent(app.id || "");
    } catch {}
    const matches = app.products.filter((p) =>
      [p.name, p.subcategory, p.shopName, app.cat(p.type)?.name].some((n) =>
        n?.toLowerCase().includes(term.toLowerCase()),
      ),
    );
    return (
      app.title(
        "ค้นหา “" + app.esc(term) + "” · " + matches.length + " รายการ",
        "shop",
        "สินค้าทั้งหมด",
      ) + (matches.length ? app.grid(matches) : "ไม่พบสินค้า ลองใช้คำอื่น")
    );
  };
}
