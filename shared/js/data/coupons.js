import { app } from "../context.js";

export function register() {}

export function initializeOffers() {
  app.offers = [
    {
      name: "ส่วนลดข้าวหอมมะลิ",
      discount: "10%",
      discountType: "percent",
      discountValue: 10,
      minimumOrderTotal: 500,
      eligibleKeywords: ["ข้าว", "ธัญพืช", "เมล็ดพันธุ์"],
    },
    {
      name: "คูปองผักสดประจำวัน",
      discount: "฿50",
      discountType: "amount",
      discountValue: 50,
      minimumOrderTotal: 300,
      eligibleKeywords: ["ผัก", "ผลไม้", "สมุนไพร"],
    },
    {
      name: "ลดเครื่องมือเกษตร",
      discount: "15%",
      discountType: "percent",
      discountValue: 15,
      minimumOrderTotal: 800,
      eligibleKeywords: ["เครื่องมือ", "อุปกรณ์", "เกษตร"],
    },
    {
      name: "อาหารสัตว์คุ้มกว่า",
      discount: "฿30",
      discountType: "amount",
      discountValue: 30,
      minimumOrderTotal: 400,
      eligibleKeywords: ["อาหารสัตว์", "สัตว์", "ฟาร์ม"],
    },
  ];
}

export function initializeDailyRewards() {
  app.dailyRewards = [
    [10, 100],
    [10, 100],
    [30, 0],
    [20, 200],
    [20, 200],
    [30, 300],
    [50, 500],
  ].map(([discountValue, minimumOrderTotal], i) => ({
    name: "เช็กอินวันที่ " + (i + 1),
    discount: i === 2 ? "ส่งฟรี" : "฿" + discountValue,
    discountValue,
    minimumOrderTotal,
    eligibleKeywords: [],
  }));
}
