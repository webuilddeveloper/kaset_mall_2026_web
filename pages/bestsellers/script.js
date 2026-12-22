import { app } from "../../shared/js/context.js";

export function register() {
  app.bestsellersPage = () => app.title("สินค้าขายดี") + app.grid(app.best);
}
