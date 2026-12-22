import { app } from "../context.js";

export function register() {
  app.shopReviewData = function shopReviewData(shopId) {
    return app.mockShops.some((x) => x.id === shopId) ? app.exampleShopReviews : [];
  };
}
