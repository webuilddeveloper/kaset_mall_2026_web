import { app } from "../../shared/js/context.js";

export function register() {
  app.loginPage = () => app.auth();
}
