import { app } from "../context.js";

export function register() {}

export function initializeExampleShopReviews() {
  app.exampleShopReviews = [
    {
      name: "สมชาย ก.",
      rating: 5,
      text: "แพ็กสินค้ามาเรียบร้อย ได้รับครบตามที่สั่ง ร้านตอบคำถามเรื่องสินค้าได้ชัดเจน",
    },
    { name: "วิไล พ.", rating: 5, text: "สินค้าตรงตามรายละเอียด จัดส่งตามกำหนด ใช้งานได้ดี" },
    {
      name: "ณัฐพล ส.",
      rating: 4,
      text: "สินค้าอยู่ในสภาพดี กล่องมีรอยเล็กน้อยแต่สินค้าด้านในไม่มีปัญหา",
    },
    { name: "สุภา ม.", rating: 5, text: "สั่งซื้อสะดวก มีแจ้งสถานะการจัดส่ง จะกลับมาอุดหนุนอีก" },
  ];
}
