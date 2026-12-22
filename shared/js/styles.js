const pages = [
  "home",
  "products",
  "product",
  "cart",
  "checkout",
  "orders",
  "order",
  "pay",
  "login",
  "register",
  "forgot",
  "thai-policy",
  "policy",
  "profile",
  "addresses",
  "coupons",
  "farm",
  "notes",
  "sellers",
  "store",
  "store-reviews",
  "seller",
  "seller-register",
  "search",
  "bestsellers",
  "news",
  "benefits",
];
const links = new Map();
export async function loadPageStyles(page, activate = true) {
  if (!pages.includes(page)) page = "home";
  if (!links.has(page)) {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.media = activate ? "all" : "not all";
    link.href = new URL("../../pages/" + page + "/style.css", import.meta.url).href;
    const ready = new Promise((resolve, reject) => {
      link.onload = resolve;
      link.onerror = () => reject(new Error("โหลดรูปแบบหน้าไม่สำเร็จ"));
    });
    document.head.append(link);
    links.set(page, { link, ready });
  }
  await links.get(page).ready;
  if (activate) activatePageStyles(page);
}

export function activatePageStyles(page) {
  for (const [key, { link }] of links) {
    link.disabled = key !== page;
    link.media = key === page ? "all" : "not all";
  }
}
