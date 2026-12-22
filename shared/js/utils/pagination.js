import { app } from "../context.js";

export function register() {
  app.pageFor = function pageFor(key, count) {
    if (app.catalogPageKey !== key) {
      app.catalogPage = 1;
      app.catalogPageKey = key;
    }
    app.catalogPage = Math.max(
      1,
      Math.min(app.catalogPage, Math.ceil(count / app.catalogPageSize) || 1),
    );
    return (app.catalogPage - 1) * app.catalogPageSize;
  };

  app.catalogPagination = function catalogPagination(count) {
    const pages = Math.ceil(count / app.catalogPageSize);
    if (pages <= 1) return "";
    const button = (page, label) =>
      '<button type="button" data-catalog-page="' +
      page +
      '" ' +
      (page === app.catalogPage ? 'aria-current="page"' : "") +
      ' aria-label="หน้า ' +
      page +
      '">' +
      label +
      "</button>";
    return (
      '<nav class="catalog-pagination" aria-label="หน้ารายการสินค้า">' +
      (app.catalogPage > 1 ? button(app.catalogPage - 1, "‹") : "") +
      Array.from({ length: pages }, (_, i) => button(i + 1, i + 1)).join("") +
      (app.catalogPage < pages ? button(app.catalogPage + 1, "›") : "") +
      "</nav>"
    );
  };
}

export function initializeCatalogPageSize() {
  app.catalogPageSize = 12;
}

export function initializeCatalogPage() {
  app.catalogPage = 1;
}

export function initializeCatalogPageKey() {
  app.catalogPageKey = "";
}
