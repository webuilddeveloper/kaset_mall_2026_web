import { app } from "../../shared/js/context.js";

export function register() {
  app.newsPage = () => app.title("ข่าวกรมส่งเสริมการเกษตร") + '<div id="feed">กำลังโหลด…</div>';
}
