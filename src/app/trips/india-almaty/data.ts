// India stopover (Taj Mahal) + Almaty, 24 Jul – 1 Aug 2027.
// Flights checked on Trip.com 13 Dec 2026. Tours checked on Klook 13 Dec 2026.
// Rates used: 1 THB ≈ 2.72 INR ≈ 13.8 KZT (13 Dec 2026). Hotels are left out on purpose.

export type FlightKey = "night" | "morning" | "shot";

export type Flight = {
  name: string;
  tag: string;
  best: boolean;
  out: string[];
  back: string;
  price: number;
  delhi: string;
  almatyNights: number;
  note: string;
};

const BACK = "ส. 31 ก.ค. 21:40 ALA → HKG 06:50 → 09:25 → BKK 11:30 (Cathay Pacific ไม่ต้องรับกระเป๋าที่ฮ่องกง)";

export const FLIGHTS: Record<FlightKey, Flight> = {
  night: {
    name: "ไฟลต์ดึก 22:20",
    tag: "แนะนำ",
    best: true,
    out: ["ส. 24 ก.ค. 22:20 BKK → DEL 01:35 (Air India)", "อยู่เดลี 23 ชม. 35 นาที", "จ. 26 ก.ค. 01:10 DEL → ALA 03:55 (Air Astana)"],
    back: BACK,
    price: 18265,
    delhi: "ได้เต็มวันอาทิตย์ ทัชตอนเช้า + ป้อมอัครา + สุสานหุมายุนในเดลี",
    almatyNights: 5,
    note: "เสียวันในอัลมาตีไป 1 วัน แต่เที่ยวอินเดียสบายสุด",
  },
  morning: {
    name: "ไฟลต์เช้า 08:05",
    tag: "อัลมาตีเต็ม",
    best: false,
    out: ["ส. 24 ก.ค. 08:05 BKK → DEL 11:20 (Air India)", "อยู่เดลี 13 ชม. 50 นาที", "อา. 25 ก.ค. 01:10 DEL → ALA 03:55 (Air Astana)"],
    back: BACK,
    price: 18265,
    delhi: "ทัชตอนบ่ายถึงปิด ได้แสงเย็น แต่อยู่ได้ราว 2 ชม. และนั่งรถไป-กลับ 7 ชม.ในวันเดียว",
    almatyNights: 6,
    note: "ได้อัลมาตีครบ 6 คืน วันแรกเหนื่อยมาก",
  },
  shot: {
    name: "ไฟลต์ที่แคปมา 15:10",
    tag: "เสี่ยง",
    best: false,
    out: ["ส. 24 ก.ค. 15:10 BKK → DEL 18:35 (Air India)", "อยู่เดลี 17 ชม. ข้ามคืน", "อา. 25 ก.ค. 11:35 DEL → ALA 14:30 (Air Astana)"],
    back: BACK,
    price: 18055,
    delhi: "ต้องนั่งรถไปอัคราตอนกลางคืน เข้าทัชตอนเปิดตี 5 แล้วรีบกลับให้ทันเช็กอิน 10:35",
    almatyNights: 6,
    note: "ราคา 18,055 คือจ่ายด้วย PromptPay ในแอป (ปกติ 18,655) ถึงอัลมาตีบ่าย ไม่ต้องตื่นตี 4 แต่ถ้ารถติดขากลับจะตกเครื่อง",
  },
};

export type Spot = { key: string; name: string; where: string; blurb: string; img: string; credit: string; href: string };

export const SPOTS: Spot[] = [
  {
    key: "taj",
    name: "ทัชมาฮาล",
    where: "อัครา อินเดีย · Taj Mahal",
    blurb: "เข้าได้ตั้งแต่ 30 นาทีก่อนพระอาทิตย์ขึ้น (ปลาย ก.ค. ราว 05:05) ปิดวันศุกร์ ตั๋วต่างชาติ ₹1,300 บวกเข้าห้องสุสานด้านใน ₹200 ซื้อออนไลน์ลด ₹50 ห้ามเอาอาหาร ขาตั้งกล้อง และกระเป๋าใหญ่เข้า",
    img: "/trips/india-almaty/taj.jpg",
    credit: "MarcBW · CC BY-SA 3.0",
    href: "https://commons.wikimedia.org/wiki/File:Taj_Mahal_Tomb_at_sunrise.JPG",
  },
  {
    key: "agrafort",
    name: "ป้อมอัครา",
    where: "อัครา อินเดีย · Agra Fort",
    blurb: "ป้อมหินทรายแดงห่างทัชราว 2.5 กม. มีระเบียงที่มองเห็นทัชข้ามแม่น้ำ ใช้เวลา 1–1.5 ชม. ตั๋วต่างชาติราว ₹650",
    img: "/trips/india-almaty/agrafort.jpg",
    credit: "A.Savin · FAL",
    href: "https://commons.wikimedia.org/wiki/File:Agra_03-2016_10_Agra_Fort.jpg",
  },
  {
    key: "humayun",
    name: "สุสานหุมายุน",
    where: "เดลี อินเดีย · Humayun's Tomb",
    blurb: "ต้นแบบของทัชมาฮาล อยู่ทางผ่านไปสนามบิน แวะช่วงเย็นได้ถ้าเลือกไฟลต์ดึก ใช้เวลาราว 1 ชม.",
    img: "/trips/india-almaty/humayun.jpg",
    credit: "Komal Sambhudas · CC0",
    href: "https://commons.wikimedia.org/wiki/File:Humayun%27s_Tomb-Delhi_front_view.jpg",
  },
  {
    key: "shymbulak",
    name: "ชิมบูลัก + ช่องเขาทัลการ์",
    where: "อัลมาตี · Shymbulak / Talgar Pass",
    blurb: "ขึ้นกระเช้าจากลานสเก็ตเมดิว 3 ช่วงไปถึง 3,200 ม. หน้าร้อนยังเห็นหิมะบนยอด อากาศข้างบนราว 10°C ตั๋วขึ้น-ลงช่วงแรก 8,000 เทงเก ไปถึงยอดราว 12,000",
    img: "/trips/india-almaty/shymbulak.jpg",
    credit: "МаратД · CC BY-SA 4.0",
    href: "https://commons.wikimedia.org/wiki/File:Gondola_from_Chimbulak_(2260_m)_to_the_Talgar_Pass_(3200_m)_in_summer.jpg",
  },
  {
    key: "charyn",
    name: "แคนยอนชาริน",
    where: "ห่างอัลมาตี 200 กม. · Charyn Canyon",
    blurb: "หุบเขาหินแดง Valley of Castles เดินลงไปถึงแม่น้ำราว 3 กม. ทัวร์วันเดียวจะรวมกับทะเลสาบโคลไซและไคย์ดี",
    img: "/trips/india-almaty/charyn.jpg",
    credit: "dmccarhty · CC BY-SA 3.0",
    href: "https://commons.wikimedia.org/wiki/File:Valley_of_castles_-_panoramio.jpg",
  },
  {
    key: "kolsai",
    name: "ทะเลสาบโคลไซ",
    where: "ห่างอัลมาตี 300 กม. · Kolsai Lakes",
    blurb: "ทะเลสาบบนภูเขาล้อมด้วยป่าสน ทัวร์วันเดียวจอดที่ทะเลสาบแรก เดินรอบหรือเช่าเรือพาย",
    img: "/trips/india-almaty/kolsai.jpg",
    credit: "TakingOver · CC0",
    href: "https://commons.wikimedia.org/wiki/File:Kolsay_Lake,_2022.jpg",
  },
  {
    key: "kaindy",
    name: "ทะเลสาบไคย์ดี",
    where: "ใกล้โคลไซ · Kaindy Lake",
    blurb: "ทะเลสาบสีฟ้าเทอร์ควอยซ์ที่มีลำต้นสนโผล่จากน้ำ ต้องนั่งรถ 4x4 ต่อแล้วเดินอีกราว 1 กม.",
    img: "/trips/india-almaty/kaindy.jpg",
    credit: "Katariyakartikey · CC0",
    href: "https://commons.wikimedia.org/wiki/File:Kaindy_lake.jpg",
  },
  {
    key: "bal",
    name: "ทะเลสาบบิ๊กอัลมาตี",
    where: "ห่างเมือง 30 กม. สูง 2,500 ม. · Big Almaty Lake",
    blurb: "ทะเลสาบสีฟ้าใกล้เมืองที่สุด ไปครึ่งวัน อยู่ใกล้ชายแดนต้องพกพาสปอร์ต ปี 2569 ถนนปิดรถส่วนตัวตั้งแต่ 24 ก.ค. ต้องเช็กว่าปี 2570 ทัวร์ยังขึ้นได้ไหม",
    img: "/trips/india-almaty/bal.jpg",
    credit: "Nessi Gileva · CC0",
    href: "https://commons.wikimedia.org/wiki/File:Big_Almaty_Lake,_Almaty,_Kazakhstan_(Unsplash).jpg",
  },
  {
    key: "koktobe",
    name: "คกโตเบ",
    where: "กลางเมืองอัลมาตี · Kok-Tobe",
    blurb: "นั่งกระเช้าจากใจกลางเมืองขึ้นเนินดูวิวเมืองกับภูเขาตอนพระอาทิตย์ตก ข้างบนมีร้านอาหาร",
    img: "/trips/india-almaty/koktobe.jpg",
    credit: "Vmenkov · CC BY-SA 3.0",
    href: "https://commons.wikimedia.org/wiki/File:Sunset_over_the_Almaty_seen_from_Kok_Tobe_mountain,_pic_1.jpg",
  },
  {
    key: "bazaar",
    name: "กรีนบาซาร์ + ถนนอาร์บัต",
    where: "กลางเมืองอัลมาตี · Green Bazaar / Arbat",
    blurb: "ตลาดสดกับของแห้ง ผลไม้ ถั่ว ชีส kurt และเนื้อม้า ซื้อของฝากได้ เดินต่อไปถนนคนเดินอาร์บัตและสวนพานฟิลอฟ",
    img: "/trips/india-almaty/bazaar.jpg",
    credit: "sly06 · CC BY 2.0",
    href: "https://commons.wikimedia.org/wiki/File:2008_Green_bazaar_Almaty_nuts_2472773966.jpg",
  },
];

export type Day = { date: string; dow: string; place: "in" | "kz" | "air"; title: string; detail: string };

const RETURN_DAYS: Day[] = [
  {
    date: "31",
    dow: "ส.",
    place: "kz",
    title: "ซื้อของฝาก แล้วบินกลับ",
    detail: "เช้าซื้อช็อกโกแลต Rakhat กับชีส kurt → มื้อสุดท้าย → 18:30 ออกไปสนามบิน → 21:40 บิน Cathay Pacific ไปฮ่องกง",
  },
  { date: "1", dow: "อา.", place: "air", title: "ถึงกรุงเทพ", detail: "06:50 ถึงฮ่องกง ต่อเครื่องเลย ไม่ต้องรับกระเป๋า → 11:30 ถึงสุวรรณภูมิ" },
];

const CITY_DAY = (date: string, dow: string): Day => ({
  date,
  dow,
  place: "kz",
  title: "ถึงอัลมาตีตี 4 นอนก่อน แล้วเดินในเมือง",
  detail: "03:55 ถึงอัลมาตี ไม่ต้องขอวีซ่า → ไปที่พักแล้วนอน (จองที่พักตั้งแต่คืนก่อนหน้า จะได้เข้าห้องได้เลย) → บ่ายเดินสวนพานฟิลอฟกับถนนอาร์บัต → เย็นขึ้นกระเช้าคกโตเบดูพระอาทิตย์ตก",
});

const SHYMBULAK = (date: string, dow: string): Day => ({
  date,
  dow,
  place: "kz",
  title: "ขึ้นเขาชิมบูลัก",
  detail: "09:00 แท็กซี่ไปลานสเก็ตเมดิว → กระเช้าขึ้นชิมบูลักแล้วต่อถึงช่องเขาทัลการ์ 3,200 ม. → กินข้าวบนเขา → เย็นกลับเมือง กินอาหารคาซัค เบชบาร์มัก พลอฟ",
});

const CHARYN = (date: string, dow: string): Day => ({
  date,
  dow,
  place: "kz",
  title: "ทัวร์วันเดียว ชาริน + โคลไซ + ไคย์ดี",
  detail: "05:00 รถทัวร์รับ → แคนยอนชาริน → ทะเลสาบไคย์ดี (ต่อรถ 4x4) → ทะเลสาบโคลไซ → กลับถึงเมืองราว 22:00–23:00",
});

const BAL = (date: string, dow: string): Day => ({
  date,
  dow,
  place: "kz",
  title: "ทะเลสาบบิ๊กอัลมาตี + กรีนบาซาร์",
  detail: "เช้าทัวร์ครึ่งวันไปทะเลสาบบิ๊กอัลมาตี (พกพาสปอร์ต) → บ่ายกรีนบาซาร์ ชิมผลไม้แห้งกับชีส → เย็นนั่งร้านกาแฟแถวถนน Panfilov",
});

const SPARE = (date: string, dow: string): Day => ({
  date,
  dow,
  place: "kz",
  title: "วันสำรอง เผื่อฝนหรือเหนื่อย",
  detail: "เลือกเอา: น้ำตกเทอร์เกน / หมู่บ้านชนเผ่า The Huns / ช้อปที่ Dostyk Plaza → เย็นอบซาวน่าที่ Arasan Baths",
});

const TAJ_NIGHT: Day = {
  date: "25",
  dow: "อา.",
  place: "in",
  title: "เต็มวันที่อัครา + เดลี",
  detail:
    "01:35 ถึงเดลี ผ่าน ตม. ด้วย e-Visa แล้วรับกระเป๋า → 02:30 ขึ้นรถเช่าพร้อมคนขับ เก็บกระเป๋าไว้ในรถ นอนบนรถ → 06:00 เข้าทัชมาฮาล คนน้อย แดดยังไม่แรง → 08:30 อาหารเช้า → 09:30 ป้อมอัครา → 12:00 กินข้าวเที่ยงในอัครา → 13:00 กลับเดลี → 17:00 สุสานหุมายุน → 19:00 มื้อเย็นในเดลี → 21:30 เช็กอินที่ T3",
};

export const PLANS: Record<FlightKey, { lede: string; days: Day[] }> = {
  night: {
    lede: "ออกคืนวันเสาร์ ได้เที่ยวอินเดียเต็มวันอาทิตย์ ถึงอัลมาตีเช้ามืดวันจันทร์ อยู่ 5 คืน",
    days: [
      { date: "24", dow: "ส.", place: "air", title: "บินออกคืนวันเสาร์", detail: "20:00 ถึงสุวรรณภูมิ → 22:20 บิน Air India ไปเดลี" },
      TAJ_NIGHT,
      { ...CITY_DAY("26", "จ."), detail: "01:10 บินออกจากเดลี → " + CITY_DAY("26", "จ.").detail },
      SHYMBULAK("27", "อ."),
      CHARYN("28", "พ."),
      BAL("29", "พฤ."),
      SPARE("30", "ศ."),
      ...RETURN_DAYS,
    ],
  },
  morning: {
    lede: "ไปทัชตอนบ่ายวันเสาร์ บินต่อคืนนั้น ถึงอัลมาตีเช้ามืดวันอาทิตย์ อยู่ 6 คืน",
    days: [
      {
        date: "24",
        dow: "ส.",
        place: "in",
        title: "ทัชมาฮาลตอนเย็น",
        detail:
          "08:05 บินจากสุวรรณภูมิ → 11:20 ถึงเดลี ผ่าน ตม. รับกระเป๋า → 12:30 ขึ้นรถไปอัครา → 16:00 เข้าทัชมาฮาลจนปิดราว 18:40 ได้แสงเย็น → 19:00 กินข้าวในอัครา → 20:00 กลับเดลี → 23:30 เช็กอินที่ T3",
      },
      { ...CITY_DAY("25", "อา."), detail: "01:10 บินออกจากเดลี → " + CITY_DAY("25", "อา.").detail },
      SHYMBULAK("26", "จ."),
      CHARYN("27", "อ."),
      BAL("28", "พ."),
      SPARE("29", "พฤ."),
      {
        date: "30",
        dow: "ศ.",
        place: "kz",
        title: "เที่ยวในเมืองสบายๆ",
        detail: "เช้านอนตื่นสาย → อาสนวิหารเซนคอฟ (โบสถ์ไม้ เดินผ่าน) → พิพิธภัณฑ์เครื่องดนตรีพื้นบ้าน → เย็นร้าน Navat หรือร้านบนถนนอาร์บัต",
      },
      ...RETURN_DAYS,
    ],
  },
  shot: {
    lede: "นั่งรถไปอัคราตอนกลางคืน เห็นทัชตอนเปิดแล้วรีบกลับสนามบิน ถึงอัลมาตีบ่ายวันอาทิตย์",
    days: [
      {
        date: "24",
        dow: "ส.",
        place: "in",
        title: "บินบ่าย นั่งรถยาวไปอัครา",
        detail: "15:10 บินจากสุวรรณภูมิ → 18:35 ถึงเดลี ผ่าน ตม. รับกระเป๋า → 20:00 ขึ้นรถไปอัครา → 00:00 ถึงอัครา นอนพักไม่กี่ชั่วโมง",
      },
      {
        date: "25",
        dow: "อา.",
        place: "in",
        title: "ทัชตอนเปิด แล้วรีบกลับสนามบิน",
        detail:
          "05:05 เข้าทัชมาฮาลรอบแรก → 06:45 ออกจากอัครา → ราว 10:00 ถึง T3 ถ้ารถไม่ติด (เคาน์เตอร์ปิด 10:35) → 11:35 บินไปอัลมาตี → 14:30 ถึงอัลมาตี → เย็นขึ้นกระเช้าคกโตเบ",
      },
      SHYMBULAK("26", "จ."),
      CHARYN("27", "อ."),
      BAL("28", "พ."),
      SPARE("29", "พฤ."),
      {
        date: "30",
        dow: "ศ.",
        place: "kz",
        title: "เที่ยวในเมืองสบายๆ",
        detail: "สวนพานฟิลอฟ อาสนวิหารเซนคอฟ (เดินผ่าน) → ถนนอาร์บัต → เย็นร้าน Navat",
      },
      ...RETURN_DAYS,
    ],
  },
};

// Per person, THB.
export const CAR_PER_CAR = 2950; // SUV + driver, Delhi airport → Agra → Delhi airport, about ₹8,000 with tolls and parking
export const INDIA_COSTS = (k: FlightKey): [string, number][] => [
  [k === "night" ? "ตั๋วทัช + ห้องสุสาน ป้อมอัครา สุสานหุมายุน" : "ตั๋วทัช + ห้องสุสาน" + (k === "morning" ? "" : " (ไม่ทันป้อมอัครา)"), k === "night" ? 1010 : 550],
  ["อาหาร น้ำ ทิปคนขับ ในอินเดีย", 600],
  ["eSIM อินเดีย 1 วัน", 300],
];
export const ALMATY_COSTS = (nights: number): [string, number][] => [
  ["ทัวร์ชาริน + โคลไซ + ไคย์ดี (Klook)", 2463],
  ["ทัวร์ทะเลสาบบิ๊กอัลมาตีครึ่งวัน (Klook)", 2345],
  ["กระเช้าชิมบูลักถึงช่องเขาทัลการ์ (~12,000 เทงเก)", 870],
  ["กระเช้าคกโตเบ (ประมาณ)", 300],
  [`อาหาร ${nights} วัน (วันละ ~1,100)`, nights * 1100],
  ["แท็กซี่ Yandex Go ในเมือง", 800],
  ["eSIM คาซัคสถาน เน็ตไม่อั้น (Klook)", 993],
];

export const KNOW: [string, string][] = [
  [
    "วีซ่าอินเดีย: ต้องขอ แต่ฟรี",
    "ขาไปต้องรับกระเป๋าแล้วเช็กอินใหม่ที่เดลี จึงต้องผ่าน ตม. คนไทยได้ e-Tourist Visa 30 วัน เข้าได้ 2 ครั้ง ไม่เสียค่าธรรมเนียมถึง 31 ธ.ค. 2570 สมัครที่ indianvisaonline.gov.in เท่านั้น เว็บอื่นที่เก็บเงินคือเว็บตัวแทน ยื่นอย่างน้อย 4 วันก่อนบิน แนะนำ 2–3 สัปดาห์",
  ],
  ["คาซัคสถาน: ไม่ต้องขอวีซ่า", "พาสปอร์ตไทยอยู่ได้ 30 วัน พาสปอร์ตต้องเหลืออายุเกิน 6 เดือน"],
  [
    "รถเดลี–อัครา",
    "จองรถพร้อมคนขับล่วงหน้า ให้รับที่ T3 และเก็บกระเป๋าเดินทางไว้ในรถทั้งวัน ทางด่วน Yamuna ใช้เวลาราว 3.5 ชม. ต่อเที่ยว ขอราคาเป็นรูปีที่รวมค่าทางด่วน ที่จอดรถ และภาษีข้ามรัฐแล้ว รถเก๋งเริ่มราว ₹4,500 รถ SUV 7 ที่ราว ₹8,000 รถไฟ Gatimaan ออก 08:10 ไม่ตรงกับไฟลต์ทุกแบบ",
  ],
  [
    "อากาศ",
    "เดลีกับอัคราปลาย ก.ค. เป็นหน้ามรสุม 27–35°C ชื้น ฝนตกเป็นพัก ใส่เสื้อผ้าบางที่คลุมไหล่กับเข่า อัลมาตีกลางวันราว 30°C กลางคืน 18°C บนชิมบูลักกับทะเลสาบบิ๊กอัลมาตีเย็น ต้องมีเสื้อกันลม",
  ],
  [
    "ทัชมาฮาล",
    "ปิดทุกวันศุกร์ ทุกแผนไปวันเสาร์หรืออาทิตย์ ซื้อตั๋วออนไลน์ที่เว็บ ASI ห้ามเอาอาหาร ขาตั้งกล้อง โดรน และกระเป๋าใหญ่เข้า ทิ้งไว้ในรถ ตั๋วต่างชาติได้น้ำกับถุงคลุมรองเท้า",
  ],
  [
    "ทะเลสาบบิ๊กอัลมาตี",
    "ปี 2569 ถนนขึ้นทะเลสาบปิดรถส่วนตัว 24 ก.ค.–30 พ.ย. เพื่อปรับปรุง ทัวร์บางเจ้ายังขาย ก่อนจองให้ถามว่าปี 2570 ขึ้นได้ไหม ถ้าปิดให้เปลี่ยนเป็นน้ำตกเทอร์เกนหรือทะเลสาบอิสซิก",
  ],
  [
    "จ่ายเงินและแอป",
    "อินเดีย: พกรูปีเงินสดไว้จ่ายค่าทิปและของเล็กๆ ร้านใหญ่รับบัตร คาซัคสถาน: รับบัตรเกือบทุกที่ เรียกรถใช้ Yandex Go ดูแผนที่ใช้ 2GIS ภาษาที่ใช้คือรัสเซียกับคาซัค โหลด Google Translate ภาษารัสเซียแบบออฟไลน์ไว้",
  ],
  [
    "ลางาน",
    "ไปเสาร์ 24 ก.ค. กลับอาทิตย์ 1 ส.ค. ลา จ. 26 อ. 27 พฤ. 29 ศ. 30 รวม 4 วัน พุธ 28 ก.ค. เป็นวันเฉลิมพระชนมพรรษา",
  ],
];

export const TODO: [string, string][] = [
  ["ตอนนี้", "เลือกไฟลต์ ราคาเช็กบน Trip.com วันที่ 13 ธ.ค. 2569 กระเป๋าโหลด 25 กก. ขาไป 23 กก. ขากลับ"],
  ["ก่อนไป 3 สัปดาห์", "สมัคร e-Tourist Visa อินเดียที่ indianvisaonline.gov.in (ฟรี)"],
  ["ก่อนไป 2 สัปดาห์", "จองรถพร้อมคนขับ เดลี–อัครา–เดลี ให้รับที่ T3"],
  ["ก่อนไป 2 สัปดาห์", "จองทัวร์ชาริน + โคลไซ + ไคย์ดี และทัวร์ทะเลสาบบิ๊กอัลมาตี เช็กว่าถนนเปิดไหม"],
  ["ก่อนไป 1 สัปดาห์", "ซื้อตั๋วทัชมาฮาลกับป้อมอัคราออนไลน์ที่เว็บ ASI"],
  ["ก่อนไป 1 สัปดาห์", "ซื้อ eSIM อินเดียกับคาซัคสถาน ซื้อประกันเดินทาง"],
  ["ก่อนไป 1 สัปดาห์", "โหลดแอป Yandex Go, 2GIS และ Google Translate ภาษารัสเซียแบบออฟไลน์"],
  ["ก่อนบิน", "แลกรูปีเล็กน้อย พกพาสปอร์ตตัวจริงทุกวันในอัลมาตี"],
];

export const SOURCES: [string, string][] = [
  ["Trip.com ไฟลต์ BKK–ALA", "https://th.trip.com/flights/bangkok-to-almaty/airfares-bkk-ala/"],
  ["วีซ่าอินเดียฟรีสำหรับคนไทย (The Nation)", "https://www.nationthailand.com/news/tourism/40070938"],
  ["เวลาเปิดทัชมาฮาล", "https://tajmahal.gov.in/visiting-hours.aspx"],
  ["ตั๋วทัชมาฮาล", "https://tajmahal.gov.in/ticketing.aspx"],
  ["ค่ารถเดลี–อัครา", "https://www.trivenicabs.in/blog/delhi-to-agra-cab-fare-guide-2026"],
  ["ทัวร์อัลมาตี (Klook)", "https://www.klook.com/en-US/search/result/?query=almaty"],
  ["ถนนทะเลสาบบิ๊กอัลมาตี", "https://about-kazakhstan.com/almaty-day-trips/"],
  ["ค่ากระเช้าชิมบูลัก", "https://about-kazakhstan.com/shymbulak/"],
];
