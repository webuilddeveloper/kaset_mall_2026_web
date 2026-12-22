import { app } from "../context.js";
import { productCard } from "./product-card.js";
export function register() {
  app.grid = (list) =>
    '<div class="four product-results">' +
    list.map((p) => productCard(p, app.route === "bestsellers")).join("") +
    "</div>";
}
