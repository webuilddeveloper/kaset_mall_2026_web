import { app } from "../context.js";

export function register() {
  app.box = function box(t, b) {
    return '<div class="narrow panel"><h2>' + t + "</h2>" + b + "</div>";
  };
}
