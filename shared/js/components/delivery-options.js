import { app } from "../context.js";

export function register() {
  app.deliveryOptions = function deliveryOptions() {
    const option = (price, key, label, days) =>
      `<label class="delivery-choice"><input type="radio" name="delivery" value="${price}" ${app.fee === price ? "checked" : ""}>${app.checkoutIcons[key]}<span><b>${label}</b><em>${days} วัน</em></span><strong>${app.money(price)}</strong></label>`;
    return `<div class="delivery-options">${option(30, "truck", "มาตรฐาน", "3–5")}${option(60, "lightning-charge", "ด่วน", "1–2")}</div>`;
  };
}
