#!/bin/zsh
set -e
cd "$(dirname "$0")"
export PATH="/Library/Frameworks/Python.framework/Versions/3.14/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
if curl -fs --max-time 3 -o /dev/null -H "Origin: http://127.0.0.1:5500" -H "Content-Type: application/json" -d '{}' http://127.0.0.1:5510/api/catalog; then
  echo "ระบบสมาชิกเปิดอยู่แล้วที่ http://127.0.0.1:5510/"
  exit 0
fi
echo "เปิดหน้าต่างนี้ไว้ระหว่างใช้เกษตร Mall กด Control+C เพื่อหยุดระบบ"
exec python3 -u accounts.py
