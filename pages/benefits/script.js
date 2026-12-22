import { app } from "../../shared/js/context.js";

export function register() {
  app.benefitsPage = () => app.title("สิทธิประโยชน์") + '<div id="benefit">กำลังโหลด…</div>';
}
