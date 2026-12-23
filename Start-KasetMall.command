#!/bin/zsh
set -eu
cd "$(dirname "$0")"
export PATH="/Library/Frameworks/Python.framework/Versions/3.14/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
label=local.kasetmall.accounts5510
logs="$HOME/.kasetmall"
site=http://127.0.0.1:5510
live=http://127.0.0.1:5500

ready() {
  curl -fs --max-time 2 -H "Origin: $live" -H "Content-Type: application/json" \
    -d '{}' "$site/api/catalog" | python3 -c 'import json,sys
try:
    data = json.load(sys.stdin)
    sys.exit(0 if "shops" in data and "products" in data else 1)
except ValueError:
    sys.exit(1)'
}

if ! ready; then
  echo "กำลังเปิดระบบสมาชิก..."
  mkdir -p -m 700 "$logs"
  if launchctl list "$label" >/dev/null 2>&1; then
    launchctl start "$label"
  elif lsof -nP -iTCP:5510 -sTCP:LISTEN >/dev/null 2>&1; then
    echo "พอร์ต 5510 มีโปรแกรมใช้งานอยู่ แต่ระบบสมาชิกยังไม่ตอบกลับ"
  else
    launchctl submit -l "$label" -o "$logs/server.log" -e "$logs/server-error.log" \
      -- "$(command -v python3)" -u "$PWD/accounts.py"
  fi
  for attempt in {1..30}; do
    sleep 0.5
    if ready; then break; fi
  done
  if ! ready; then
    echo "ระบบสมาชิกยังไม่พร้อม ตรวจสอบพอร์ต 5510 และไฟล์ $logs/server-error.log"
    exit 1
  fi
fi

if curl -fs --max-time 2 "$live/" | grep -q 'เกษตร Mall'; then
  site=$live
fi
echo "ระบบสมาชิกพร้อมแล้ว เปิดเว็บที่ $site/"
if [[ "${1:-}" != "--no-open" ]]; then
  open "$site/"
fi
