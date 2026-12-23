# เกษตร Mall Web 2026

เว็บ HTML, CSS และ JavaScript ล้วน ใช้ ES Modules และไม่ต้อง build ก่อนเปิดใช้งาน

## เปิดเว็บในเครื่อง

บน Mac ดับเบิลคลิก `Start-KasetMall.command` หลังเข้าสู่ระบบ macOS แต่ละครั้ง สคริปต์จะเปิด API ในเบื้องหลังและตรวจว่าพร้อมก่อนเปิดเว็บ หาก Live Server เปิดโปรเจกต์นี้ที่พอร์ต 5500 อยู่แล้ว จะใช้พอร์ตเดิมเพื่อรักษาข้อมูลเบราว์เซอร์ หากมีแท็บที่ล็อกอินไว้ให้รีเฟรชแท็บนั้น ใช้ `./Start-KasetMall.command --no-open` เพื่อเริ่มโดยไม่เปิดแท็บใหม่ และ `launchctl remove local.kasetmall.accounts5510` เพื่อหยุดบริการที่สคริปต์เปิด

หากต้องการรันเองใน Terminal ให้รัน `python3 accounts.py` แล้วเปิด http://127.0.0.1:5510/ เพื่อใช้เว็บพร้อมระบบบัญชีและร้านค้า หากเปิดเว็บที่พอร์ต 5500 ให้เปิดเซิร์ฟเวอร์บัญชีที่พอร์ต 5510 ควบคู่กัน ดูขั้นตอนใน [คู่มือร้านค้า](MARKETPLACE.md)

## โครงสร้าง

- index.html เป็น entry point หน้าแรก
- pages/home/script.js และ style.css เป็นส่วนเฉพาะหน้าแรก
- หน้าอื่นมี pages/<ชื่อหน้า>/index.html, style.css และ script.js
- shared/css/tokens.css เก็บค่าธีมพื้นฐาน
- shared/css/reset.css เก็บการรีเซ็ตพื้นฐาน
- shared/css/layout.css เก็บโครงร่างร่วม
- shared/css/components.css เก็บสไตล์ที่หลายหน้าใช้ร่วมกัน รวมกฎ responsive
- shared/js/components สร้างส่วนร่วม เช่น header, footer, บัญชี, การ์ดสินค้า, รีวิว และป๊อปอัป
- shared/js/services เก็บการทำงานร่วม เช่น บัญชี ตะกร้า การสั่งซื้อ และร้านค้า
- shared/js/utils เก็บ pagination และการจัดการรูป
- shared/js/data เก็บสินค้า คูปอง และข้อมูลตัวอย่าง
- assets/images และ assets/fonts เก็บไฟล์สื่อเดิม

## การเริ่มระบบและการเปลี่ยนหน้า

HTML ทุกหน้าโหลด shared/js/bootstrap.js ด้วย type="module" โดยไม่มี inline script, inline style หรือ event handler ใน HTML

bootstrap.js สร้าง header/footer จาก components เพียงชุดเดียว แล้วลงทะเบียนโมดูลของแต่ละหน้าและบริการที่เกี่ยวข้อง ส่วนเริ่มต้นแต่ละโมดูลใช้ฟังก์ชันชื่อชัดเจน บริการและหน้าต่าง ๆ ใช้ app จาก shared/js/context.js เป็นสถานะร่วมภายใน ES Module และไม่ได้ผูก app ไว้กับ window

หน้าเว็บมี URL ที่เปิดตรงได้ เช่น

- /pages/products/index.html
- /pages/product/index.html?id=4
- /pages/store/index.html?id=shop-2
- /pages/store-reviews/index.html?id=shop-2
- /pages/orders/index.html

ตัว router ใช้ History API เพื่อเปลี่ยนหน้าโดยรักษาสถานะการซื้อ และรองรับปุ่ม Back/Forward เมื่อต้องเปิดรายละเอียดจะส่ง id ผ่าน query string ลิงก์เดิมแบบ #product/4 และ #store/shop-2 ยังเปิดได้

โมดูล JS โหลดผ่าน ES imports เพื่อให้การลงทะเบียนเกิดครั้งเดียว ส่วน CSS เฉพาะหน้าจะโหลดเมื่อเปิดหน้านั้น และเปิดใช้เฉพาะหน้าปัจจุบัน

## การเพิ่มหรือแก้หน้า

1. แก้ฟังก์ชันแสดงผลใน pages/<ชื่อหน้า>/script.js และสไตล์ใน style.css
2. เมื่อส่วนหนึ่งถูกใช้ตั้งแต่สองหน้าขึ้นไป ให้ย้ายไป shared/js/components หรือ shared/js/services และ shared/css/components.css
3. เพิ่มหน้าใหม่ใน navigation.js, styles.js, application.js และนำเข้าที่ bootstrap.js
4. เรียก app.link() สำหรับลิงก์ภายใน เพื่อให้ URL และ browser history ทำงานร่วมกัน
5. ใช้ addEventListener สำหรับ interaction และใช้ class สำหรับรูปลักษณ์

ไฟล์หน้า login/register/forgot ใช้ฟอร์มบัญชีจาก shared/js/components/auth.js หน้า order/pay ใช้รายละเอียดคำสั่งซื้อร่วมกันใน shared/js/components/order-detail.js โดยหน้า pay มี entry ของตัวเองที่เรียกส่วนร่วมนี้

## โค้ดครบทุกไฟล์

docs/FULL_SOURCE.md รวมโครงสร้างไฟล์และเนื้อหาไฟล์ HTML, CSS, JavaScript และตัวช่วย Python ครบ พร้อม path ของแต่ละไฟล์ ไฟล์สื่ออยู่ใน assets ตามเดิม

## ขอบเขตข้อมูลตัวอย่าง

ระบบร้านค้า รีวิว และการติดตามการจัดส่งยังเป็นต้นแบบตาม MARKETPLACE.md การย้ายโครงสร้างไม่ได้เพิ่มระบบชำระเงินจริงหรือบริการหลังบ้านใหม่
