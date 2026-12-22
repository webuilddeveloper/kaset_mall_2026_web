import { app } from "../context.js";

export function register() {
  app.photo = async function photo(f) {
    if (!f?.size) return "";
    if (f.size > 600000 || !/^image\/(jpeg|png|webp)$/.test(f.type))
      throw Error("เลือกรูป JPG PNG หรือ WebP ไม่เกิน 600 KB");
    return new Promise((ok, no) => {
      let r = new FileReader();
      r.onload = () => ok(r.result);
      r.onerror = no;
      r.readAsDataURL(f);
    });
  };
}

export function installInteractions1() {
  document.addEventListener(
    "error",
    (e) => {
      const x = e.target;
      if (x.dataset?.fallback) {
        const url = x.dataset.fallback;
        delete x.dataset.fallback;
        x.src = url;
      }
    },
    true,
  );
}
