import { app } from "../../shared/js/context.js";

export function register() {
  app.payPage = () => app.orderDetail();
}
