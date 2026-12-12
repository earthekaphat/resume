// Beijing, Feb 2027 (Makha Bucha long weekend). Prices checked 12 Dec 2026.

export type Photo = {
  src: string;
  w: number;
  h: number;
  taken: string;
  winter: boolean;
  note: string;
  credit: string;
  href: string;
};

export type FlightKey = "tg" | "mu" | "ca";
export type HotelKey = "saga" | "zhongan" | "hanting";

export type Flight = {
  name: string;
  tag: string;
  dates: string;
  checkIn: string;
  checkOut: string;
  out: string;
  back: string;
  price: number;
  source: string;
  note: string;
  estimate: boolean;
};

export type Hotel = {
  name: string;
  tag: string;
  tripId: number;
  tripSlug: string;
  rating: string;
  room: string;
  area: string;
  // Room total for 4 nights, keyed by check-in date, 3 people per room.
  price: Record<string, number>;
  lngLat: [number, number];
  pinyin: string;
};

export type Day = { dow: string; date: string; title: string; detail: string; highlight?: boolean };

export const FLIGHTS: Record<FlightKey, Flight> = {
  tg: {
    name: "การบินไทย",
    tag: "แนะนำ",
    dates: "ศ. 19 – อ. 23 ก.พ.",
    checkIn: "2027-02-19",
    checkOut: "2027-02-23",
    out: "ศ. 19 · 10:10 → 15:50 (PEK)",
    back: "อ. 23 · 17:05 → 21:20",
    price: 13160,
    source: "Trip.com",
    note: "full service · ไม่ต้องบินรอบดึก",
    estimate: false,
  },
  mu: {
    name: "China Eastern",
    tag: "อยู่นานสุด",
    dates: "ส. 20 – พ. 24 ก.พ.",
    checkIn: "2027-02-20",
    checkOut: "2027-02-24",
    out: "ส. 20 · 01:05 → 07:00 (PKX)",
    back: "พ. 24 · 19:55 → 00:05",
    price: 13690,
    source: "Agoda (Trip.com 13,880)",
    note: "บินรอบดึกทั้งไปและกลับ ได้เที่ยวเต็มวันเสาร์ถึงพุธ",
    estimate: false,
  },
  ca: {
    name: "Air China",
    tag: "ได้วันศุกร์เพิ่ม",
    dates: "ศ. 19 – อ. 23 ก.พ.",
    checkIn: "2027-02-19",
    checkOut: "2027-02-23",
    out: "คืนวันพฤหัส · 01:30 → 07:10 ศ. 19 (PEK)",
    back: "อ. 23 · 18:15 → 22:35 (PKX)",
    price: 13900,
    source: "Trip.com (ประมาณ)",
    note: "ออกหลังเลิกงานคืนวันพฤหัส ถึงเช้าวันศุกร์",
    estimate: true,
  },
};

export const HOTELS: Record<HotelKey, Hotel> = {
  saga: {
    name: "Saga Hotel ซานหลี่ถุน",
    tag: "สมดุลสุด",
    tripId: 473809,
    tripSlug: "saga-hotel",
    rating: "9.3 (1,716 รีวิว)",
    room: "ห้องแฟมิลี่ · เตียงใหญ่ 1 + เตียงเดี่ยว 1",
    area: "ซานหลี่ถุน · สถานี Tuanjiehu สาย 10 · เดินไปไท่กู่หลี่ได้",
    price: { "2027-02-19": 10617, "2027-02-20": 11010 },
    lngLat: [116.464, 39.9385],
    pinyin: "Nóngzhǎnguǎn 农展馆 · Tuánjiéhú 团结湖",
  },
  zhongan: {
    name: "Zhong'an Hotel",
    tag: "นอนสบายสุด",
    tripId: 473542,
    tripSlug: "beijing-zhong-an-hotel",
    rating: "9.4 (3,118 รีวิว)",
    room: "เตียงเดี่ยว 3 เตียง ไม่ต้องนอนเบียดกัน · มีกาแฟกับของว่างฟรี",
    area: "ซอยหูท่งข้างสถานีรถไฟปักกิ่ง · เดินไปหวังฝูจิ่งราว 20 นาที",
    price: { "2027-02-19": 11245, "2027-02-20": 11245 },
    lngLat: [116.4335, 39.9035],
    pinyin: "Běijīng Zhàn 北京站",
  },
  hanting: {
    name: "HanTing Premium Jinsong",
    tag: "ถูกสุด",
    tripId: 451870,
    tripSlug: "hanting-premium-hotel",
    rating: "9.5 (2,038 รีวิว)",
    room: "ห้องธุรกิจ · เตียงใหญ่ 1 + เตียงเดี่ยว 1",
    area: "สถานี Jinsong สาย 10 · นั่งไปซานหลี่ถุนไม่กี่สถานี",
    price: { "2027-02-19": 8758, "2027-02-20": 8758 },
    lngLat: [116.461, 39.883],
    pinyin: "Jìnsōng 劲松",
  },
};

export const OTHER_COSTS: [string, number][] = [
  ["อาหาร 5 วัน", 6500],
  ["Universal 1 วัน (ราคาประมาณ)", 2800],
  ["กำแพงเมืองจีน: รถตู้ + ค่าเข้า + กระเช้า", 1500],
  ["รถไฟใต้ดิน / DiDi / รถไฟสนามบิน", 1200],
  ["eSIM + ประกันเดินทาง", 900],
  ["พระราชวัง จิ่งซาน ลานสเก็ต และอื่นๆ", 700],
];

export const rooms = (pax: number) => Math.ceil(pax / 3);
export const hotelPerHead = (h: Hotel, f: Flight, pax: number) => (h.price[f.checkIn] * rooms(pax)) / pax;
export const hotelLink = (h: Hotel, f: Flight) =>
  `https://th.trip.com/hotels/beijing-hotel-detail-${h.tripId}/${h.tripSlug}/?checkIn=${f.checkIn}&checkOut=${f.checkOut}&adult=3&crn=1&curr=THB`;

export const SPOTS: { key: string; name: string; pinyin: string; blurb: string }[] = [
  { key: "wall", name: "กำแพงเมืองจีน มู่เถียนอวี้", pinyin: "Mùtiányù 慕田峪", blurb: "ขึ้นกระเช้า ลงด้วยสไลเดอร์ (ถ้าเปิด) วิวภูเขาโล่ง คนน้อยกว่าปาต้าหลิ่ง" },
  { key: "universal", name: "Universal Beijing", pinyin: "Huánqiú Yǐngchéng 环球影城", blurb: "ทั้งวัน มีโซน Harry Potter, Transformers, Minions และ Kung Fu Panda" },
  { key: "palace", name: "พระราชวังต้องห้าม + เขาจิ่งซาน", pinyin: "Gùgōng 故宫 · Jǐngshān 景山", blurb: "เดินผ่านพระราชวัง แล้วขึ้นเขาด้านหลังถ่ายรูปหลังคาสีทองทั้งหมด" },
  { key: "guijie", name: "กุ่ยเจีย ถนนผี", pinyin: "Guǐjiē 簋街", blurb: "ถนนร้านอาหารโคมแดง เปิดดึก กุ้งเครย์ฟิชหม่าล่าคือเมนูหลัก" },
  { key: "qianmen", name: "เฉียนเหมิน / ต้าซื่อหลาน", pinyin: "Qiánmén 前门 · Dàshílàn 大栅栏", blurb: "ถนนคนเดินสายเก่า คืน 20 ก.พ. เป็นเทศกาลโคมไฟ ไฟประดับเต็มถนน" },
  { key: "nanluo", name: "หนานหลัวกู่เซี่ยง", pinyin: "Nánluógǔxiàng 南锣鼓巷", blurb: "ซอยหูท่ง (ซอยบ้านเก่า) ที่กลายเป็นถนนคนเดิน คาเฟ่ ของกินเล่น" },
  { key: "houhai", name: "โฮ่วไห่ / สือช่าไห่", pinyin: "Hòuhǎi 后海 · Shíchàhǎi 什刹海", blurb: "หน้าหนาวเป็นลานสเก็ตน้ำแข็ง (ปลาย ก.พ. อาจปิดแล้ว) กลางคืนมีบาร์ริมทะเลสาบ" },
  { key: "sanlitun", name: "ซานหลี่ถุน ไท่กู่หลี่", pinyin: "Sānlǐtún Tàigǔlǐ 三里屯太古里", blurb: "ย่านห้าง แบรนด์ บาร์ และร้านอาหารนานาชาติ ใกล้ที่พัก ไปได้ทุกคืน" },
  { key: "798", name: "798 Art District", pinyin: "Qījiǔbā 798艺术区", blurb: "โรงงานเก่าที่กลายเป็นแกลเลอรีกับคาเฟ่ ถ่ายรูปสวย แวะได้ตอนกลับจากกำแพงเมืองจีน" },
];

// Map pins: [number, name, pinyin, lng, lat, label dx, label dy, anchor, what it is, what to eat]
export type Area = {
  n: number;
  name: string;
  pinyin: string;
  lngLat: [number, number];
  label: [number, number, "start" | "middle" | "end"];
  about: string;
  eat?: string;
};

export const AREAS: Area[] = [
  { n: 2, name: "ซานหลี่ถุน ไท่กู่หลี่", pinyin: "Sānlǐtún Tàigǔlǐ 三里屯太古里", lngLat: [116.4545, 39.9365], label: [-26, 4, "end"], about: "ห้างแบบเปิดโล่ง แบรนด์ดัง ร้านอาหารนานาชาติ บาร์ และคราฟต์เบียร์", eat: "หม้อไฟไห่ตี้เลา · บาร์ · บรันช์" },
  { n: 3, name: "กุ่ยเจีย ถนนผี", pinyin: "Guǐjiē 簋街", lngLat: [116.424, 39.9405], label: [-26, -34, "end"], about: "ถนนร้านอาหารยาวเกือบ 1 กม. โคมแดงเต็มถนน เปิดถึงดึก เหมาะกับแก๊งใหญ่", eat: "กุ้งเครย์ฟิชหม่าล่า (ร้าน Hu Da 胡大 คิวยาว)" },
  { n: 4, name: "หนานหลัวกู่เซี่ยง", pinyin: "Nánluógǔxiàng 南锣鼓巷", lngLat: [116.4035, 39.937], label: [0, 46, "middle"], about: "ซอยหูท่งที่กลายเป็นถนนคนเดิน คาเฟ่ ร้านเล็กๆ", eat: "สตรีทฟู้ด · โยเกิร์ตปักกิ่ง" },
  { n: 5, name: "โฮ่วไห่ / สือช่าไห่", pinyin: "Hòuhǎi 后海 · Shíchàhǎi 什刹海", lngLat: [116.386, 39.9405], label: [-26, -26, "end"], about: "ลานสเก็ตน้ำแข็งหน้าหนาว บาร์ริมทะเลสาบตอนกลางคืน", eat: "บาร์ริมทะเลสาบ" },
  { n: 6, name: "เขาจิ่งซาน", pinyin: "Jǐngshān 景山", lngLat: [116.3965, 39.9245], label: [-26, -8, "end"], about: "เดินขึ้น 10 นาที เห็นหลังคาพระราชวังทั้งหมด" },
  { n: 7, name: "พระราชวังต้องห้าม", pinyin: "Gùgōng 故宫", lngLat: [116.397, 39.9165], label: [-26, 8, "end"], about: "เดินผ่านแกนกลาง 1.5–2 ชม. ต้องจองล่วงหน้า" },
  { n: 8, name: "จัตุรัสเทียนอันเหมิน", pinyin: "Tiān'ānmén 天安门", lngLat: [116.3975, 39.9055], label: [-26, 8, "end"], about: "จัตุรัสหน้าพระราชวัง มีจุดตรวจ พกพาสปอร์ต" },
  { n: 9, name: "ถนนหวังฝูจิ่ง", pinyin: "Wángfǔjǐng 王府井", lngLat: [116.4105, 39.9135], label: [26, -12, "start"], about: "ถนนช้อปปิ้งสายหลัก ใกล้พระราชวัง", eat: "เป็ดปักกิ่ง Siji Minfu (กดคิวในแอป)" },
  { n: 10, name: "เฉียนเหมิน / ต้าซื่อหลาน", pinyin: "Qiánmén 前门 · Dàshílàn 大栅栏", lngLat: [116.3955, 39.8965], label: [26, -8, "start"], about: "ถนนคนเดินแบบเก่า คืนเทศกาลโคมไฟคนแน่น", eat: "บัวลอยหยวนเซียว · ของกินพื้นเมือง" },
  { n: 11, name: "ห้าง SKP / กั๋วเม่า", pinyin: "Guómào 国贸", lngLat: [116.4812, 39.9093], label: [0, 46, "middle"], about: "ห้างหรู SKP-S ตกแต่งแปลกตา แท็กซี่จากซานหลี่ถุน 10 นาที", eat: "ฟู้ดฮอลล์" },
  { n: 12, name: "798 Art District", pinyin: "Qījiǔbā 798艺术区", lngLat: [116.4955, 39.984], label: [0, 48, "middle"], about: "แกลเลอรีกับคาเฟ่ในโรงงานเก่า อยู่ทางผ่านจากกำแพงเมืองจีน", eat: "คาเฟ่" },
  { n: 13, name: "สนามกีฬารังนก", pinyin: "Niǎocháo 鸟巢", lngLat: [116.3965, 39.9915], label: [26, -8, "start"], about: "ตัวเลือกเสริม ถ่ายรูปตอนเปิดไฟกลางคืน" },
];

export const HOTEL_LABEL: Record<HotelKey, [number, number, "start" | "middle" | "end"]> = {
  saga: [26, 44, "start"],
  zhongan: [26, 30, "start"],
  hanting: [-30, -8, "end"],
};

export const PLANS: Record<FlightKey, { title: string; lede: string; days: Day[] }> = {
  tg: {
    title: "ถึงบ่ายศุกร์ กลับเย็นอังคาร",
    lede: "ไม่ต้องอดนอน คืนแรกออกไปกินได้เลย วันสุดท้ายมีเวลาถึงราว 13:30",
    days: [
      { dow: "ศ.", date: "19", title: "บินกลางวัน · กุ่ยเจีย · ซานหลี่ถุน", detail: "10:10 บินจากสุวรรณภูมิ ถึง PEK 15:50 → Airport Express ไป Sanyuanqiao ต่อสาย 10 (ราว 1 ชม.) → เช็กอิน → ค่ำกินกุ้งเครย์ฟิชที่กุ่ยเจีย → บาร์ซานหลี่ถุน" },
      { dow: "ส.", date: "20", title: "พระราชวัง · จิ่งซาน · หูท่ง · เทศกาลโคมไฟ", detail: "8:30 เทียนอันเหมิน → พระราชวังแบบเดินผ่าน → ขึ้นเขาจิ่งซาน → เที่ยงเป็ดปักกิ่งแถวหวังฝูจิ่ง → บ่ายหนานหลัวกู่เซี่ยง + สเก็ตสือช่าไห่ → ค่ำเทศกาลโคมไฟที่เฉียนเหมิน", highlight: true },
      { dow: "อา.", date: "21", title: "กำแพงเมืองจีน · 798", detail: "รถตู้ออก 7:30 ไปมู่เถียนอวี้ → ขากลับแวะ 798 ราว 15:30–17:30 → ค่ำหม้อไฟ แล้วต่อบาร์" },
      { dow: "จ.", date: "22", title: "Universal Beijing ทั้งวัน", detail: "ไปถึงก่อนเปิด ใช้แอป Universal ดูเวลารอคิว" },
      { dow: "อ.", date: "23", title: "บรันช์ · ช้อป · กลับบ้าน", detail: "เช็กเอาต์ฝากกระเป๋า → บรันช์ ช้อปไท่กู่หลี่ → 13:30 ไป PEK → บิน 17:05 ถึงไทย 21:20" },
    ],
  },
  mu: {
    title: "เที่ยวเต็ม 5 วัน เสาร์ถึงพุธ",
    lede: "ต้องบินรอบดึกทั้งสองขา วันแรกจะเพลียหน่อย เลยจัดวันเสาร์ให้อยู่ในเมืองแบบไม่เร่ง แล้วได้วันอังคารเพิ่มมาเดินเล่นเต็มวัน",
    days: [
      { dow: "ศ.", date: "19", title: "คืนวันศุกร์: ไปสนามบิน", detail: "เลิกงานถึงสุวรรณภูมิราว 22:00 เครื่องออก 01:05 (นับเป็นวันเสาร์)" },
      { dow: "ส.", date: "20", title: "ถึงเช้า · พระราชวังรอบบ่าย · เทศกาลโคมไฟ", detail: "ถึงต้าซิง 07:00 → Daxing Airport Express ต่อสาย 10 ไป Tuanjiehu → ฝากกระเป๋า บรันช์ → บ่ายพระราชวังแบบเดินผ่าน + จิ่งซานตอนแดดใกล้ตก → ค่ำเทศกาลโคมไฟที่เฉียนเหมิน → นอนเร็ว", highlight: true },
      { dow: "อา.", date: "21", title: "กำแพงเมืองจีน · 798 · กุ่ยเจีย", detail: "รถตู้ออก 7:30 ไปมู่เถียนอวี้ → ขากลับแวะ 798 → ค่ำกุ้งเครย์ฟิชที่กุ่ยเจีย" },
      { dow: "จ.", date: "22", title: "Universal Beijing ทั้งวัน", detail: "ไปถึงก่อนเปิด ใช้แอป Universal ดูเวลารอคิว" },
      { dow: "อ.", date: "23", title: "หูท่ง · ลานสเก็ต · เป็ดปักกิ่ง · บาร์", detail: "สายๆ เดินหนานหลัวกู่เซี่ยง → สเก็ตสือช่าไห่ → เย็นเป็ดปักกิ่ง (Jingzun หรือ Siji Minfu) → บาร์ริมทะเลสาบโฮ่วไห่" },
      { dow: "พ.", date: "24", title: "ช้อปปิ้ง · กลับบ้าน", detail: "ตื่นสาย → ช้อปไท่กู่หลี่หรือ SKP → มื้อสุดท้ายหม้อไฟ → 16:00 เอากระเป๋า ไปต้าซิง → บิน 19:55 ถึงไทย 00:05" },
    ],
  },
  ca: {
    title: "ได้วันศุกร์เต็มวันเพิ่ม",
    lede: "ออกคืนวันพฤหัสหลังเลิกงาน ถึงเช้าวันศุกร์ วันแรกเลยเลือกที่เบาๆ ใกล้สนามบินก่อน แล้วค่อยงีบหลังเช็กอิน",
    days: [
      { dow: "พฤ.", date: "18", title: "คืนวันพฤหัส: ไปสนามบิน", detail: "เลิกงานถึงสุวรรณภูมิราว 22:30 เครื่องออก 01:30" },
      { dow: "ศ.", date: "19", title: "ถึงเช้า · 798 · งีบ · กุ่ยเจีย", detail: "ถึง PEK 07:10 → Airport Express ไป Sanyuanqiao ฝากกระเป๋าที่โรงแรม → บรันช์ → 798 Art District (ใกล้สนามบิน) → 14:00 เช็กอินแล้วงีบ → ค่ำกุ้งเครย์ฟิชที่กุ่ยเจีย" },
      { dow: "ส.", date: "20", title: "พระราชวัง · จิ่งซาน · หูท่ง · เทศกาลโคมไฟ", detail: "8:30 เทียนอันเหมิน → พระราชวังแบบเดินผ่าน → จิ่งซาน → เที่ยงเป็ดปักกิ่ง → บ่ายหนานหลัวกู่เซี่ยง + สเก็ตสือช่าไห่ → ค่ำเทศกาลโคมไฟที่เฉียนเหมิน", highlight: true },
      { dow: "อา.", date: "21", title: "กำแพงเมืองจีน · หม้อไฟ · บาร์", detail: "รถตู้ออก 7:30 ไปมู่เถียนอวี้ → บ่ายกลับมาพัก → ค่ำหม้อไฟ → บาร์ซานหลี่ถุน" },
      { dow: "จ.", date: "22", title: "Universal Beijing ทั้งวัน", detail: "ไปถึงก่อนเปิด ใช้แอป Universal ดูเวลารอคิว" },
      { dow: "อ.", date: "23", title: "บรันช์ · ช้อป · กลับบ้าน", detail: "บรันช์ ช้อปไท่กู่หลี่หรือ SKP → 14:30 ไปสนามบินต้าซิง (ราว 1 ชม.) → บิน 18:15 ถึงไทย 22:35" },
    ],
  },
};

export const TEMPS: [string, number, number][] = [
  ["ในเมือง", -6, 5],
  ["กำแพงเมืองจีน", -10, 2],
];

export const KNOW: [string, string][] = [
  ["จ่ายเงิน", "ผูกบัตร Visa/Mastercard กับ Alipay ก่อนบิน ใช้จ่ายได้แทบทุกที่ พกเงินสดสำรอง 500–1,000 หยวน"],
  ["อินเทอร์เน็ต", "ซิมกับไวไฟของจีนเข้า Google, LINE, IG และ Facebook ไม่ได้ ใช้ eSIM แบบ roaming ที่ซื้อก่อนบิน"],
  ["แอปที่ต้องมี", "Alipay (เรียก DiDi และใช้ QR รถไฟใต้ดินได้ในแอปเดียว) · Amap แผนที่ · Dianping หาร้าน ดูรีวิว และกดคิว · แอปแปลภาษาที่ถ่ายรูปเมนูแปลได้"],
  ["รถไฟใต้ดิน", "สแกน QR ใน Alipay เข้าสถานี บางแหล่งบอกว่าแตะบัตรเครดิตได้ด้วย มีตรวจกระเป๋าทุกสถานี เผื่อเวลาไว้ ส่วนเวลารถเที่ยวสุดท้ายดูในแอป"],
  ["พาสปอร์ต", "พกติดตัวตลอด ใช้ซื้อตั๋ว Universal (ตั๋วผูกชื่อ) ใช้เช็กอินโรงแรม และบางที่จะขอตรวจ"],
  ["กลุ่ม 8 คน", "DiDi รถปกตินั่งได้ 4 คน ต้องเรียก 2 คัน หรือเลือกรถ 6 ที่นั่ง ร้านดังให้กดคิวในแอปไว้ก่อน แยกโต๊ะ 4+4 จะได้โต๊ะเร็วกว่า"],
  ["ภาษา", "คนพูดอังกฤษน้อย ใช้แอปแปลภาษา หรือเปิดชื่อสถานที่เป็นภาษาจีนให้คนขับดู"],
  ["ฝุ่นและอากาศ", "หน้าหนาวบางวันฝุ่น PM สูง เช็กค่า AQI ทุกเช้าแล้วพกหน้ากาก อากาศแห้งมาก ทาครีมบ่อยๆ"],
  ["คืนเทศกาลโคมไฟ", "ย่านเฉียนเหมินคนแน่นมาก ระวังกระเป๋า และนัดจุดรวมไว้เผื่อพลัดหลงกัน"],
  ["เรื่องเล็กๆ", "ไม่ต้องให้ทิป · ไม่ดื่มน้ำก๊อก · เข้าห้องน้ำสาธารณะให้พกทิชชู่ · ไฟ 220V ปลั๊กขาแบนแบบไทยเสียบได้"],
];

export const TODO: [string, string][] = [
  ["ตอนนี้", "โหวตไฟลต์กับโรงแรมในแก๊ง นับคนให้ชัด แล้วให้คนเดียวจองตั๋วให้ทั้งแก๊งในการจองเดียว (เทียบราคา Trip.com กับ Agoda ก่อน)"],
  ["ตอนนี้", "จองโรงแรมแบบยกเลิกฟรี ห้องละ 3 คน"],
  ["เช็กพาสปอร์ต", "ควรมีอายุเหลือเกิน 6 เดือน"],
  ["ล่วงหน้า", "ซื้อตั๋ว Universal วันจันทร์ 22 จากเว็บทางการหรือ Trip.com ตั๋วผูกชื่อกับพาสปอร์ต"],
  ["ล่วงหน้า", "เหมารถตู้ 9 ที่นั่งไปมู่เถียนอวี้ ขากลับแวะ 798"],
  ["ราว 13 ก.พ.", "จองตั๋วพระราชวังต้องห้ามวันเสาร์ 20 ทุกคนใช้พาสปอร์ตตัวเอง"],
  ["ก่อนบิน", "ตั้ง Alipay ผูกบัตรไทย ลงแอป Amap, Dianping และแอปแปลภาษา"],
  ["ก่อนบิน", "ซื้อ eSIM แบบ roaming และประกันเดินทาง"],
  ["ก่อนบิน", "ตกลงวิธีหารเงินในแก๊ง (เช่น ให้คนเดียวจ่าย Alipay แล้วโอนคืน)"],
];

export const SOURCES: [string, string][] = [
  ["Trip.com", "https://th.trip.com/flights/"],
  ["Agoda", "https://www.agoda.com/th-th/flights"],
  ["OpenStreetMap", "https://www.openstreetmap.org/copyright"],
  ["วันหยุด: Time Out TH", "https://www.timeout.com/bangkok/th/news/thailand-public-holidays-100226"],
  ["วีซ่า: กระทรวงการต่างประเทศ", "https://mfa.go.th/en/content/thcn280124"],
  ["พระราชวังต้องห้าม: TravelChinaGuide", "https://travelchinaguide.com/attraction/beijing/forbidden-city/tickets-booking.htm"],
  ["อากาศ: China Highlights", "https://www.chinahighlights.com/beijing/weather/february.htm"],
  ["รถไฟใต้ดิน: China for Travelers", "https://chinafortravelers.com/guides/beijing-subway-guide/"],
  ["มู่เถียนอวี้: Trip.com", "https://www.trip.com/blog/mutianyu-great-wall"],
  ["Universal: เว็บทางการ", "https://www.universalbeijingresort.com/en/tickets-offers"],
  ["แจ้งที่พักคนต่างชาติ: Beijing 12345", "https://english.beijing.gov.cn/12345hotline/faqs/all/202507/t20250722_4155054.html"],
];
