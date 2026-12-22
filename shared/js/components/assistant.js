export function assistantMarkup() {
  return '<div id="chatRoot">\n      <button\n        id="assistant"\n        aria-label="เปิดผู้ช่วยเกษตร AI"\n        aria-controls="dock"\n        aria-expanded="false"\n      >\n        <img src="assets/images/ai-assistant.png" alt="" /><b>AI</b>\n      </button>\n      <aside\n        id="dock"\n        hidden\n        role="dialog"\n        aria-label="ผู้ช่วยเกษตร AI"\n      ></aside>\n      <output aria-live="polite"></output>\n    </div>\n    ';
}
