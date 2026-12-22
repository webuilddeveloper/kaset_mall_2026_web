import { app } from "../context.js";

export function register() {
  app.toggleChat = function toggleChat(open) {
    app.dock.hidden = !open;
    app.launcher.hidden = open;
    app.launcher.setAttribute("aria-expanded", String(open));
    if (!open) return app.launcher.focus({ preventScroll: true });
    if (!app.dock.firstChild) app.drawChat();
    app.dock.querySelector("input").focus({ preventScroll: true });
  };

  app.drawChat = function drawChat() {
    const draft = app.busyAI ? "" : app.dock.querySelector("input")?.value || "";
    app.dock.classList.toggle("night", !!app.s.dark);
    app.dock.innerHTML = `<div class="chatbar"><img src="${app.pic("ai-assistant.png")}" alt=""><b>ผู้ช่วยเกษตร AI</b><button data-do="closeChat" aria-label="ปิดแชท">×</button></div>
 <div class="tools">${app.btn("new", "แชทใหม่", "")}${app.btn("dark", "สลับสี", "")}${app.btn("forget", "ล้างประวัติ", "")}</div>
 <div class="messages" aria-live="polite">
 <small>คำถามส่งไปยังบริการ AI โปรดอย่าส่งข้อมูลส่วนตัว</small>
 ${app.historyAI.length ? app.historyAI.map((m, i) => `<div class="bubble ${m.role}">${app.esc(m.content)}${app.references(m.sources)}${m.role === "assistant" ? app.btn("copy", "คัดลอก", "soft", i) : ""}</div>`).join("") : `<div class="bubble">สวัสดีครับ วันนี้อยากให้ช่วยเรื่องอะไรครับ?</div>${(app.s.recent.length ? app.s.recent : ["มีสินค้าเกษตรหมวดใดบ้าง", "ใช้คูปองอย่างไร"]).map((q) => app.btn("ask", app.esc(q), "soft", q)).join("")}`}
 <div class="pending"></div><div role="alert" class="chat-error"></div></div>
 <form data-form="ai"><input required name="question" placeholder="พิมพ์คำถาม…" aria-label="คำถาม" autocomplete="off"><button class="cta">ส่ง</button></form>`;
    app.dock.querySelector("input").value = draft;
    app.dock.querySelector(".messages").scrollTop = 1e6;
  };

  app.references = function references(list) {
    if (!Array.isArray(list)) return "";
    return list
      .map((x) => {
        if (/^https:\/\//i.test(x.url))
          return `<p><a target="_blank" rel="noopener" href="${app.esc(x.url)}">${app.esc(x.label || x.title || "เอกสารอ้างอิง")} ↗</a></p>`;
        const path = x.docId
          ? "/" + encodeURIComponent(x.docId)
          : x.referenceId
            ? "?referenceId=" + encodeURIComponent(x.referenceId)
            : x.filePath
              ? "?filePath=" + encodeURIComponent(x.filePath)
              : "";
        return path
          ? '<p><a target="_blank" rel="noopener" href="https://gateway.we-builds.com/kaset-mall-api/reference' +
              app.esc(path) +
              '">' +
              app.icon("file-text") +
              " " +
              app.esc(x.title || x.fileName || "เอกสารอ้างอิง") +
              "</a></p>"
          : "";
      })
      .join("");
  };
}

export function installInteractions1() {
  document.addEventListener("reset", (e) => {
    if (e.target.dataset.form === "profile") {
      e.preventDefault();
      app.render();
    }
  });
}

export function installInteractions2() {
  document.addEventListener("change", async (e) => {
    const input = e.target;
    if (input.name !== "avatar" || input.form?.dataset.form !== "profile") return;
    try {
      const url = await app.photo(input.files[0]);
      if (url && input.isConnected) {
        const img = new Image();
        img.src = url;
        img.alt = "รูปโปรไฟล์ใหม่";
        document.getElementById("avatarPreview").replaceChildren(img);
      }
    } catch (err) {
      input.value = "";
      app.toast(err.message);
    }
  });
}

export function initializeHistoryAI() {
  app.historyAI = [];
}

export function initializeDock() {
  app.dock = document.querySelector("#dock");
}

export function initializeLauncher() {
  app.launcher = document.querySelector("#assistant");
}

export function initializeBusyAI() {
  app.busyAI = false;
}

export function installInteractions7() {
  app.launcher.addEventListener("click", () => app.toggleChat(true));
}

export function installInteractions8() {
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !app.dock.hidden) app.toggleChat(false);
  });
}
