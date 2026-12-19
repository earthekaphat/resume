// Beijing, Feb 2027 (Makha Bucha long weekend). 8 people, 2 a room, staying around Sanlitun.
// Flight prices checked 13 Dec 2026, hotels 19 Dec 2026.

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

export type FlightKey = "mu" | "cx" | "tg" | "ca";
export type HotelKey = "orange" | "truego" | "enjoy" | "truegoc" | "qiuguo" | "ji" | "jianguo";
export type HotelGroup = "a" | "b" | "cut";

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
  group: HotelGroup;
  best: boolean;
  tag: string;
  tripId: number;
  rating: string;
  room: string;
  area: string;
  note: string;
  // Room total for 4 nights, 2 adults, keyed by check-in date. Free cancellation, no breakfast.
  price: Record<string, number>;
  // WGS84 (converted from the GCJ-02 points Trip.com gives) so the pins sit right on OpenStreetMap.
  lngLat: [number, number];
  pinyin: string;
};

export type Day = { dow: string; date: string; title: string; detail: string; highlight?: boolean };

export const FLIGHTS: Record<FlightKey, Flight> = {
  mu: {
    name: "China Eastern",
    tag: "คุ้มสุดต่อวัน",
    dates: "ส. 20 – พ. 24 ก.พ.",
    checkIn: "2027-02-20",
    checkOut: "2027-02-24",
    out: "ส. 20 · 01:05 → 06:55 (PKX) บินตรง",
    back: "พ. 24 · 19:55 → 00:05",
    price: 12445,
    source: "Trip.com",
    note: "บินรอบดึกทั้งไปและกลับ แต่ได้เที่ยวเกือบ 5 วัน (เสาร์ถึงพุธ)",
    estimate: false,
  },
  cx: {
    name: "Cathay Pacific",
    tag: "ถูกสุด · ต่อเครื่อง",
    dates: "ศ. 19 – อ. 23 ก.พ.",
    checkIn: "2027-02-19",
    checkOut: "2027-02-23",
    out: "ศ. 19 · 15:10 → 00:55 (PEK) ต่อฮ่องกง 2 ชม. 20 นาที",
    back: "อ. 23 · 16:45 → 00:15 ต่อฮ่องกง 1 ชม. 40 นาที",
    price: 10135,
    source: "Trip.com",
    note: "full service ต่อเครื่องสั้น แต่ถึงปักกิ่งตีหนึ่ง ได้เที่ยวราว 3 วันครึ่ง",
    estimate: false,
  },
  tg: {
    name: "การบินไทย",
    tag: "สบายสุด",
    dates: "ศ. 19 – อ. 23 ก.พ.",
    checkIn: "2027-02-19",
    checkOut: "2027-02-23",
    out: "ศ. 19 · 10:10 → 15:50 (PEK) บินตรง",
    back: "อ. 23 · 17:05 → 21:20",
    price: 12590,
    source: "Trip.com",
    note: "full service · ไม่ต้องบินรอบดึก",
    estimate: false,
  },
  ca: {
    name: "Air China",
    tag: "ได้วันศุกร์เพิ่ม",
    dates: "ศ. 19 – อ. 23 ก.พ.",
    checkIn: "2027-02-19",
    checkOut: "2027-02-23",
    out: "คืนวันพฤหัส · 01:30 → 07:10 ศ. 19 (PEK) บินตรง",
    back: "อ. 23 · 18:15 → 22:35 (PKX)",
    price: 13170,
    source: "Trip.com",
    note: "ออกหลังเลิกงานคืนวันพฤหัส ถึงเช้าวันศุกร์",
    estimate: false,
  },
};

export const HOTEL_GROUPS: { key: HotelGroup; title: string; blurb: string }[] = [
  { key: "a", title: "น่าจอง", blurb: "เดินถึงไท่กู่หลี่ไม่เกิน 7 นาที" },
  { key: "b", title: "สำรอง", blurb: "ติดรถไฟใต้ดิน แต่เดินไปไท่กู่หลี่ไกลกว่า" },
  { key: "cut", title: "ตัดออก", blurb: "เก็บไว้เทียบ ไม่แนะนำ" },
];

export const PAX = 8;
export const ROOMS = 4;

// Trip.com, the room picked for each hotel, 2 adults, 4 nights, checked 19 Dec 2026.
export const HOTELS: Record<HotelKey, Hotel> = {
  orange: {
    name: "Orange Hotel Sanlitun Taikoo Li",
    group: "a",
    best: true,
    tag: "ใกล้ไท่กู่หลี่สุด",
    tripId: 75225142,
    rating: "9.3 (2,590 รีวิว)",
    room: "Double Bed Room 17 ตร.ม. · ควีน 1 เตียง · หน้าต่างออกทางเดิน",
    area: "ไท่กู่หลี่ ~300 ม. · สถานี Workers' Stadium สาย 3, 17 ~300 ม. · Tuanjiehu สาย 3, 10 ~700 ม.",
    note: "ห้องเล็ก ไม่มีห้องเตียงแยก ห้องที่ถูกกว่านี้ไม่มีหน้าต่าง",
    price: { "2027-02-19": 8573, "2027-02-20": 8573 },
    lngLat: [116.44734, 39.93084],
    pinyin: "Júzi Jiǔdiàn 桔子酒店",
  },
  truego: {
    name: "TRUE GO Hotel Tuanjiehu",
    group: "a",
    best: true,
    tag: "มีเตียงแยก · รีวิวเยอะสุด",
    tripId: 72922538,
    rating: "9.5 (7,734 รีวิว)",
    room: "Selected Smart Room 24–26 ตร.ม. · เตียงเดี่ยว 2 เตียง",
    area: "ไท่กู่หลี่ ~500 ม. · สถานี Tuanjiehu สาย 3, 10 ~550 ม. · Workers' Stadium สาย 3, 17 ~600 ม.",
    note: "แพงกว่า Orange คนละราว 1,400 แต่ห้องใหญ่กว่า เหมาะกับเพื่อนที่ไม่อยากนอนเตียงเดียวกัน",
    price: { "2027-02-19": 11457, "2027-02-20": 11457 },
    lngLat: [116.45035, 39.92931],
    pinyin: "Qiūguǒ Jiǔdiàn 秋果酒店 · Tuánjiéhú",
  },
  enjoy: {
    name: "Enjoy Hotel Tuanjiehu",
    group: "b",
    best: false,
    tag: "ติดสถานี",
    tripId: 80918327,
    rating: "9.6 (3,490 รีวิว)",
    room: "Business Queen 18 ตร.ม. · ควีน 1 เตียง · มีหน้าต่าง · ของว่างฟรี 20:00–24:00",
    area: "สถานี Tuanjiehu สาย 3, 10 ~100 ม. · ไท่กู่หลี่ ~700 ม. (เดิน 10 นาที)",
    note: "รีวิวบอกว่ารอบๆ ไม่มีร้านสะดวกซื้อหรือร้านอาหารเช้า",
    price: { "2027-02-19": 9879, "2027-02-20": 10549 },
    lngLat: [116.45615, 39.93152],
    pinyin: "Yǐnzhuó Jiǔdiàn 隐卓酒店",
  },
  truegoc: {
    name: "TRUE GO Hotel Chaoyangmen",
    group: "b",
    best: false,
    tag: "ถูกสุด",
    tripId: 54527609,
    rating: "9.6 (2,528 รีวิว)",
    room: "Smart Bedroom 15–18 ตร.ม. · เตียงคู่ 1 เตียง · มีหน้าต่าง",
    area: "สถานี Dongdaqiao สาย 6 ~500 ม. (สาย 6 ไปหนานหลัวกู่เซี่ยงได้ตรง) · ไท่กู่หลี่ ~1.6 กม.",
    note: "ห้องเล็ก Trip.com เขียนว่าใกล้ Sanlitun แต่จริงๆ ห่างไท่กู่หลี่ราว 20 นาทีเดิน",
    price: { "2027-02-19": 7682, "2027-02-20": 7779 },
    lngLat: [116.43944, 39.92069],
    pinyin: "Qiūguǒ Jiǔdiàn 秋果酒店 · Cháoyángmén",
  },
  qiuguo: {
    name: "Qiuguo Hotel Dongdaqiao",
    group: "cut",
    best: false,
    tag: "ตัด",
    tripId: 132359488,
    rating: "9.6 (499 รีวิว)",
    room: "Hollywood Twin 24–26 ตร.ม. · เตียงเดี่ยว 2 เตียง · มีหน้าต่าง",
    area: "สถานี Dongdaqiao สาย 6 ~250 ม. · ไท่กู่หลี่ ~1.3 กม.",
    note: "ราคาเท่า TRUE GO Tuanjiehu แต่ไกลกว่า และเพิ่งเปิด รีวิวยังน้อย",
    price: { "2027-02-19": 11432, "2027-02-20": 11432 },
    lngLat: [116.44323, 39.92289],
    pinyin: "Qiūguǒ Jiǔdiàn 秋果酒店 · Dōngdàqiáo",
  },
  ji: {
    name: "JI Hotel Yansha Sanyuanqiao",
    group: "cut",
    best: false,
    tag: "ตัด",
    tripId: 72223154,
    rating: "9.5 (2,364 รีวิว)",
    room: "Business Queen 21–25 ตร.ม. · ควีน 1 เตียง · มีหน้าต่าง",
    area: "สถานี Sanyuanqiao สาย 10 + รถไฟสนามบิน ~800 ม. · ไท่กู่หลี่ ~2.1 กม.",
    note: "อยู่ย่านซานหยวนเฉียว ไม่ใช่ซานหลี่ถุน เดินไปรถไฟใต้ดินก็ไกล",
    price: { "2027-02-19": 8785, "2027-02-20": 9168 },
    lngLat: [116.45319, 39.95243],
    pinyin: "Quánjì Jiǔdiàn 全季酒店 · Sānyuánqiáo",
  },
  jianguo: {
    name: "JianGuo Hidden Hotel Wangfujing",
    group: "cut",
    best: false,
    tag: "ตัด",
    tripId: 80943188,
    rating: "9.4 (3,345 รีวิว)",
    room: "ห้องเตียงแฝด 20–23 ตร.ม. · เตียงเดี่ยว 2 เตียง · มีหน้าต่าง",
    area: "สถานี Jinyu Hutong สาย 8 ~150 ม. · ถนนหวังฝูจิ่ง <100 ม.",
    note: "ดีถ้าจะพักหวังฝูจิ่ง แต่ไม่ใช่ซานหลี่ถุน และแพงสุด",
    price: { "2027-02-19": 14825, "2027-02-20": 14825 },
    lngLat: [116.40664, 39.91433],
    pinyin: "Jiànguó Púyǐn 建国璞隐 · Jīnyú Hútòng",
  },
};

// Subway stations near the hotels, from OpenStreetMap.
export const METRO: { name: string; zh: string; lines: string; lngLat: [number, number] }[] = [
  { name: "Tuanjiehu", zh: "团结湖", lines: "สาย 3, 10", lngLat: [116.45561, 39.9322] },
  { name: "Workers' Stadium", zh: "工人体育场", lines: "สาย 3, 17", lngLat: [116.4442, 39.93235] },
  { name: "Dongdaqiao", zh: "东大桥", lines: "สาย 6", lngLat: [116.44556, 39.92148] },
  { name: "Hujialou", zh: "呼家楼", lines: "สาย 6, 10", lngLat: [116.4555, 39.9221] },
  { name: "Agricultural Exhibition Center", zh: "农业展览馆", lines: "สาย 10", lngLat: [116.45627, 39.94013] },
  { name: "Liangmaqiao", zh: "亮马桥", lines: "สาย 10", lngLat: [116.45627, 39.94826] },
  { name: "Sanyuanqiao", zh: "三元桥", lines: "สาย 10 · รถไฟสนามบิน PEK", lngLat: [116.45148, 39.95971] },
  { name: "Dongsi Shitiao", zh: "东四十条", lines: "สาย 2, 3", lngLat: [116.42801, 39.93229] },
  { name: "Jinyu Hutong", zh: "金鱼胡同", lines: "สาย 8", lngLat: [116.40492, 39.9147] },
];

export const OTHER_COSTS: [string, number][] = [
  ["อาหาร 5 วัน", 6500],
  ["Universal บัตร 1 วัน (Klook ไม่รวม Express)", 1705],
  ["กำแพงเมืองจีน: รถตู้ + ค่าเข้า + กระเช้าขึ้น / สไลเดอร์ลง", 1500],
  ["รถไฟใต้ดิน / DiDi / รถไฟสนามบิน", 1200],
  ["eSIM + ประกันเดินทาง", 900],
  ["พระราชวังต้องห้าม จิ่งซาน พระราชวังฤดูร้อน และอื่นๆ", 700],
];

export const hotelPerHead = (h: Hotel, f: Flight) => (h.price[f.checkIn] * ROOMS) / PAX;
export const hotelLink = (h: Hotel, f: Flight) =>
  `https://th.trip.com/hotels/detail/?cityId=1&hotelId=${h.tripId}&checkIn=${f.checkIn}&checkOut=${f.checkOut}&adult=2&crn=1&curr=THB`;

export const SPOTS: { key: string; name: string; pinyin: string; blurb: string; highlights?: string[] }[] = [
  {
    key: "wall",
    name: "กำแพงเมืองจีน มู่เถียนอวี้",
    pinyin: "Mùtiányù 慕田峪",
    blurb: "วิวภูเขาโล่ง คนน้อยกว่าปาต้าหลิ่ง ไฮไลต์คือขึ้นกระเช้าแล้วลงด้วยสไลเดอร์",
    highlights: [
      "สไลเดอร์ (Toboggan): รางเหล็กยาวราว 1.5 กม. นั่งเลื่อนลงจากกำแพงถึงลานจอดรถ คุมความเร็วเองด้วยคันโยก ใช้เวลาราว 10–15 นาที",
      "ต้องซื้อตั๋วคอมโบ \"กระเช้าเก้าอี้ขึ้น + สไลเดอร์ลง\" (ขึ้นที่หอ 6) ราว 100–140 หยวน ถ้าขึ้นกระเช้ากระจก (หอ 14) จะไม่ได้ลงสไลเดอร์",
      "หน้าหนาว (16 พ.ย.–15 มี.ค.) เปิด 08:30–16:30 แต่ปิดเมื่อฝนตก หิมะ หรือรางเป็นน้ำแข็ง ถ้าปิดให้นั่งกระเช้าลงแทน",
      "รถตู้ออก 7:30 ไปถึงก่อนคนเยอะ ถ่ายรูปบนกำแพงช่วงเช้าแสงสวยสุด",
    ],
  },
  {
    key: "universal",
    name: "Universal Beijing",
    pinyin: "Huánqiú Yǐngchéng 环球影城",
    blurb: "ทั้งวัน 7 โซน ตั๋ว 1 วันบน Klook ราว 1,705 บาท (ไม่รวม Express) ไปถึงก่อนเปิดแล้ววิ่งเครื่องเล่นใหญ่ก่อน",
    highlights: [
      "Decepticoaster (Transformers): รถไฟเหาะดีดตัวเร็วสุดในสวน ตัวท็อปสายหวาดเสียว",
      "Transformers: The Ride 3D: นั่งรถจำลองตะลุยฉากต่อสู้ของออโต้บอท",
      "Harry Potter and the Forbidden Journey: เครื่องเล่นในปราสาทฮอกวอตส์ ตัวเด่นของสวน",
      "Flight of the Hippogriff: รถไฟเหาะเบาๆ ในโซนแฮร์รี่ พอตเตอร์ คิวสั้นกว่า",
      "Jurassic World Adventure: นั่งรถหนีไดโนเสาร์ในฉากมืด ได้ใกล้ตัวไดโนเสาร์มาก",
      "Kung Fu Panda: Journey of the Dragon Warrior: นั่งเรือผ่านเรื่องกังฟูแพนด้า โซนนี้มีที่ปักกิ่งที่เดียว",
      "Despicable Me Minion Mayhem: เครื่องเล่นจอใหญ่โซนมินเนียน",
      "หน้าหนาวโชว์ WaterWorld งดแสดง ให้เช็กในแอป Universal ก่อนไป",
    ],
  },
  { key: "palace", name: "พระราชวังต้องห้าม + เขาจิ่งซาน", pinyin: "Gùgōng 故宫 · Jǐngshān 景山", blurb: "เดินผ่านพระราชวัง แล้วขึ้นเขาด้านหลังถ่ายรูปหลังคาสีทองทั้งหมด" },
  { key: "guijie", name: "กุ่ยเจีย ถนนผี", pinyin: "Guǐjiē 簋街", blurb: "ถนนร้านอาหารโคมแดง เปิดดึก กุ้งเครย์ฟิชหม่าล่าคือเมนูหลัก" },
  { key: "qianmen", name: "เฉียนเหมิน / ต้าซื่อหลาน", pinyin: "Qiánmén 前门 · Dàshílàn 大栅栏", blurb: "ถนนคนเดินสายเก่า คืน 20 ก.พ. เป็นเทศกาลโคมไฟ ไฟประดับเต็มถนน" },
  { key: "nanluo", name: "หนานหลัวกู่เซี่ยง", pinyin: "Nánluógǔxiàng 南锣鼓巷", blurb: "ซอยหูท่ง (ซอยบ้านเก่า) ที่กลายเป็นถนนคนเดิน คาเฟ่ ของกินเล่น" },
  {
    key: "houhai",
    name: "สือช่าไห่ / โฮ่วไห่",
    pinyin: "Shíchàhǎi 什刹海 · Hòuhǎi 后海",
    blurb: "ทะเลสาบ 3 แห่งกลางย่านหูท่ง ต่อจากหนานหลัวกู่เซี่ยง เดินได้ทั้งบ่าย แล้วอยู่ต่อถึงกลางคืน",
    highlights: [
      "เดินรอบทะเลสาบเฉียนไห่กับโฮ่วไห่ ผ่านสะพานอิ๋นติ้งเฉียว จุดถ่ายรูปพระอาทิตย์ตก",
      "ซอยเอียนไต่เซียะเจีย (烟袋斜街) ร้านของฝากกับของกินเล่น",
      "นั่งสามล้อเที่ยวหูท่ง (ตกลงราคาก่อนขึ้น)",
      "กลางคืนมีบาร์แสดงดนตรีสดริมทะเลสาบเรียงกันยาว",
      "ลานสเก็ตปกติเปิดราวต้น ม.ค.–ต้น ก.พ. ช่วงทริปน่าจะปิดแล้ว",
    ],
  },
  { key: "sanlitun", name: "ซานหลี่ถุน ไท่กู่หลี่", pinyin: "Sānlǐtún Tàigǔlǐ 三里屯太古里", blurb: "ย่านห้าง แบรนด์ บาร์ และร้านอาหารนานาชาติ ไปได้ทุกคืน" },
  {
    key: "summer",
    name: "พระราชวังฤดูร้อน (อี้เหอหยวน)",
    pinyin: "Yíhéyuán 颐和园",
    blurb: "สวนหลวงริมทะเลสาบคุนหมิง เดินเล่นวิวสวย ไม่ใช่วัด หน้าหนาวทะเลสาบเป็นน้ำแข็งทั้งผืน ใช้เวลาราว 3 ชม.",
    highlights: [
      "ระเบียงยาว (Long Corridor) 728 ม. มีภาพวาดบนเพดานหลายพันภาพ",
      "เดินบนทะเลสาบน้ำแข็ง ถ่ายรูปเขาวั่นโซ่วซานกับหอฝอเซียง",
      "สะพานสิบเจ็ดโค้งกับเรือหินอ่อน",
      "ลานสเก็ตบนทะเลสาบปีที่แล้วเปิดแค่ราว 17 ม.ค.–4 ก.พ. ช่วงทริปน่าจะปิดแล้ว",
      "ค่าเข้าหน้าหนาว 20 หยวน จองผ่านบัญชีทางการใน WeChat ด้วยพาสปอร์ต · รถไฟใต้ดินสาย 4 สถานี Beigongmen",
    ],
  },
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
  photo: { src: string; credit: string; href: string };
};

export const AREAS: Area[] = [
  { n: 2, name: "ซานหลี่ถุน ไท่กู่หลี่", pinyin: "Sānlǐtún Tàigǔlǐ 三里屯太古里", lngLat: [116.4482, 39.9345], label: [-26, 4, "end"], about: "ห้างแบบเปิดโล่ง แบรนด์ดัง ร้านอาหารนานาชาติ บาร์ และคราฟต์เบียร์", eat: "หม้อไฟไห่ตี้เลา · บาร์ · บรันช์", photo: {src: "/trips/beijing/sanlitun-1.jpg", credit: "Charlie fong · CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:West_Zone_of_Taikoo_Li_Sanlitun_Beijing_(cropped).jpg"} },
  { n: 3, name: "กุ่ยเจีย ถนนผี", pinyin: "Guǐjiē 簋街", lngLat: [116.424, 39.9405], label: [-26, -34, "end"], about: "ถนนร้านอาหารยาวเกือบ 1 กม. โคมแดงเต็มถนน เปิดถึงดึก เหมาะกับแก๊งใหญ่", eat: "กุ้งเครย์ฟิชหม่าล่า (ร้าน Hu Da 胡大 คิวยาว)", photo: {src: "/trips/beijing/guijie-1.jpg", credit: "N509FZ · CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Guijie_at_night_(20201011185902).jpg"} },
  { n: 4, name: "หนานหลัวกู่เซี่ยง", pinyin: "Nánluógǔxiàng 南锣鼓巷", lngLat: [116.4035, 39.937], label: [0, 46, "middle"], about: "ซอยหูท่งที่กลายเป็นถนนคนเดิน คาเฟ่ ร้านเล็กๆ", eat: "สตรีทฟู้ด · โยเกิร์ตปักกิ่ง", photo: {src: "/trips/beijing/nanluo-1.jpg", credit: "EditQ · CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Nanluogu_Xiang_1.jpg"} },
  { n: 5, name: "สือช่าไห่ / โฮ่วไห่", pinyin: "Shíchàhǎi 什刹海 · Hòuhǎi 后海", lngLat: [116.386, 39.9405], label: [-26, -26, "end"], about: "ทะเลสาบกลางย่านหูท่ง เดินรอบทะเลสาบตอนบ่าย กลางคืนบาร์ดนตรีสดริมน้ำ", eat: "บาร์ริมทะเลสาบ · ของกินซอยเอียนไต่", photo: {src: "/trips/beijing/houhai-1.jpg", credit: "EditQ · CC0", href: "https://commons.wikimedia.org/wiki/File:Houhai_Lake_in_winter_5.jpg"} },
  { n: 6, name: "เขาจิ่งซาน", pinyin: "Jǐngshān 景山", lngLat: [116.3965, 39.9245], label: [-26, -8, "end"], about: "เดินขึ้น 10 นาที เห็นหลังคาพระราชวังทั้งหมด", photo: {src: "/trips/beijing/palace-1.jpg", credit: "N509FZ · CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Forbidden_City_after_snow_(20200106114634).jpg"} },
  { n: 7, name: "พระราชวังต้องห้าม", pinyin: "Gùgōng 故宫", lngLat: [116.397, 39.9165], label: [-26, 8, "end"], about: "เดินผ่านแกนกลาง 1.5–2 ชม. ต้องจองล่วงหน้า", photo: {src: "/trips/beijing/palace-3.jpg", credit: "·˙·ChinaUli2010·.· · CC BY 3.0", href: "https://commons.wikimedia.org/wiki/File:%C2%B7%CB%99%C2%B7ChinaUli2010%C2%B7.%C2%B7_Beijing_-_Snow_in_the_Forbidden_Town_-_panoramio_(38).jpg"} },
  { n: 8, name: "จัตุรัสเทียนอันเหมิน", pinyin: "Tiān'ānmén 天安门", lngLat: [116.3975, 39.9055], label: [-26, 8, "end"], about: "จัตุรัสหน้าพระราชวัง มีจุดตรวจ พกพาสปอร์ต", photo: {src: "/trips/beijing/area-8.jpg", credit: "Nacaru · CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Tiananmen_gate_Chinese_New_Year.jpg"} },
  { n: 9, name: "ถนนหวังฝูจิ่ง", pinyin: "Wángfǔjǐng 王府井", lngLat: [116.4105, 39.9135], label: [26, -12, "start"], about: "ถนนช้อปปิ้งสายหลัก ใกล้พระราชวัง", eat: "เป็ดปักกิ่ง Siji Minfu (กดคิวในแอป)", photo: {src: "/trips/beijing/area-9.jpg", credit: "Benlisquare · CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Wangfujing_at_night,_January_2025.jpg"} },
  { n: 10, name: "เฉียนเหมิน / ต้าซื่อหลาน", pinyin: "Qiánmén 前门 · Dàshílàn 大栅栏", lngLat: [116.3955, 39.8965], label: [26, -8, "start"], about: "ถนนคนเดินแบบเก่า คืนเทศกาลโคมไฟคนแน่น", eat: "บัวลอยหยวนเซียว · ของกินพื้นเมือง", photo: {src: "/trips/beijing/qianmen-1.jpg", credit: "Zheng sun · CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:201902_Qianmen_Street_in_snow.jpg"} },
  { n: 11, name: "ห้าง SKP / กั๋วเม่า", pinyin: "Guómào 国贸", lngLat: [116.4812, 39.9093], label: [0, 46, "middle"], about: "ห้างหรู SKP-S ตกแต่งแปลกตา แท็กซี่จากซานหลี่ถุน 10 นาที", eat: "ฟู้ดฮอลล์", photo: {src: "/trips/beijing/area-11.jpg", credit: "N509FZ · CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:China_World_Trade_Center_(20170823113710).jpg"} },
  { n: 12, name: "พระราชวังฤดูร้อน", pinyin: "Yíhéyuán 颐和园", lngLat: [116.2755, 39.9999], label: [26, -8, "start"], about: "สวนหลวงริมทะเลสาบ หน้าหนาวเป็นน้ำแข็ง อยู่ทางตะวันตกเฉียงเหนือ รถไฟใต้ดินสาย 4 ราว 45 นาทีจากกลางเมือง", photo: {src: "/trips/beijing/summer-1.jpg", credit: "钉钉 · CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Kunming_Lake_in_Winter.jpg"} },
  { n: 13, name: "สนามกีฬารังนก", pinyin: "Niǎocháo 鸟巢", lngLat: [116.3965, 39.9915], label: [26, -8, "start"], about: "ตัวเลือกเสริม ถ่ายรูปตอนเปิดไฟกลางคืน", photo: {src: "/trips/beijing/area-13.jpg", credit: "Another Believer · CC BY-SA 4.0", href: "https://commons.wikimedia.org/wiki/File:Beijing_National_Stadium_in_November_2016.jpg"} },
];

// Places outside the city centre, shown when the map is zoomed out.
export const FAR: { name: string; pinyin: string; lngLat: [number, number]; kind: "spot" | "air"; photo?: string }[] = [
  { name: "กำแพงเมืองจีน มู่เถียนอวี้", pinyin: "Mùtiányù 慕田峪 · รถตู้ราว 1.5 ชม.", lngLat: [116.5636, 40.4318], kind: "spot", photo: "/trips/beijing/wall-1.jpg" },
  { name: "Universal Beijing", pinyin: "Huánqiú Yǐngchéng 环球影城 · รถไฟใต้ดินราว 1 ชม.", lngLat: [116.6815, 39.8553], kind: "spot", photo: "/trips/beijing/universal-1.jpg" },
  { name: "สนามบิน PEK", pinyin: "Shǒudū Jīchǎng 首都机场 · การบินไทย, Air China", lngLat: [116.603, 40.072], kind: "air" },
  { name: "สนามบินต้าซิง PKX", pinyin: "Dàxīng Jīchǎng 大兴机场 · China Eastern", lngLat: [116.4106, 39.5098], kind: "air" },
];

export const PLANS: Record<FlightKey, { title: string; lede: string; days: Day[] }> = {
  tg: {
    title: "ถึงบ่ายศุกร์ กลับเย็นอังคาร",
    lede: "ไม่ต้องอดนอน คืนแรกออกไปกินได้เลย วันสุดท้ายมีเวลาถึงราว 13:30",
    days: [
      { dow: "ศ.", date: "19", title: "บินกลางวัน · กุ่ยเจีย · ซานหลี่ถุน", detail: "10:10 บินจากสุวรรณภูมิ ถึง PEK 15:50 → Airport Express เข้าเมือง ต่อรถไฟใต้ดินไปโรงแรม (ราว 1 ชม.) → เช็กอิน → ค่ำกินกุ้งเครย์ฟิชที่กุ่ยเจีย → บาร์ซานหลี่ถุน" },
      { dow: "ส.", date: "20", title: "พระราชวัง · หูท่ง · สือช่าไห่ · เทศกาลโคมไฟ", detail: "8:30 เทียนอันเหมิน → พระราชวังแบบเดินผ่าน → ขึ้นเขาจิ่งซาน → เที่ยงเป็ดปักกิ่งแถวหวังฝูจิ่ง → บ่ายหนานหลัวกู่เซี่ยง + เดินรอบสือช่าไห่ → ค่ำเทศกาลโคมไฟที่เฉียนเหมิน", highlight: true },
      { dow: "อา.", date: "21", title: "กำแพงเมืองจีน · หม้อไฟ", detail: "รถตู้ออก 7:30 ไปมู่เถียนอวี้ ขึ้นกระเช้า ลงสไลเดอร์ → บ่ายกลับมาพัก → ค่ำหม้อไฟ แล้วต่อบาร์" },
      { dow: "จ.", date: "22", title: "Universal Beijing ทั้งวัน", detail: "ไปถึงก่อนเปิด ใช้แอป Universal ดูเวลารอคิว" },
      { dow: "อ.", date: "23", title: "พระราชวังฤดูร้อน · กลับบ้าน", detail: "เช็กเอาต์ฝากกระเป๋า → 8:00 รถไฟใต้ดินสาย 4 ไปพระราชวังฤดูร้อน เดินระเบียงยาว + ทะเลสาบน้ำแข็ง (ราว 2.5 ชม.) → เที่ยงกลับมากินข้าว เอากระเป๋า → 13:30 ไป PEK → บิน 17:05 ถึงไทย 21:20" },
    ],
  },
  mu: {
    title: "เที่ยวเต็ม 5 วัน เสาร์ถึงพุธ",
    lede: "ต้องบินรอบดึกทั้งสองขา วันแรกจะเพลียหน่อย เลยจัดวันเสาร์ให้อยู่ในเมืองแบบไม่เร่ง แล้วได้วันอังคารเพิ่มมาเดินเล่นเต็มวัน",
    days: [
      { dow: "ศ.", date: "19", title: "คืนวันศุกร์: ไปสนามบิน", detail: "เลิกงานถึงสุวรรณภูมิราว 22:00 เครื่องออก 01:05 (นับเป็นวันเสาร์)" },
      { dow: "ส.", date: "20", title: "ถึงเช้า · พระราชวังรอบบ่าย · เทศกาลโคมไฟ", detail: "ถึงต้าซิง 07:00 → Daxing Airport Express ต่อรถไฟใต้ดินไปโรงแรม → ฝากกระเป๋า บรันช์ → บ่ายพระราชวังแบบเดินผ่าน + จิ่งซานตอนแดดใกล้ตก → ค่ำเทศกาลโคมไฟที่เฉียนเหมิน → นอนเร็ว", highlight: true },
      { dow: "อา.", date: "21", title: "กำแพงเมืองจีน · กุ่ยเจีย", detail: "รถตู้ออก 7:30 ไปมู่เถียนอวี้ ขึ้นกระเช้า ลงสไลเดอร์ → บ่ายกลับมาพัก → ค่ำกุ้งเครย์ฟิชที่กุ่ยเจีย" },
      { dow: "จ.", date: "22", title: "Universal Beijing ทั้งวัน", detail: "ไปถึงก่อนเปิด ใช้แอป Universal ดูเวลารอคิว" },
      { dow: "อ.", date: "23", title: "พระราชวังฤดูร้อน · หูท่ง · สือช่าไห่", detail: "9:00 พระราชวังฤดูร้อน เดินระเบียงยาว + ทะเลสาบน้ำแข็ง (ราว 3 ชม.) → บ่ายหนานหลัวกู่เซี่ยง แล้วเดินรอบสือช่าไห่ถึงพระอาทิตย์ตก → เย็นเป็ดปักกิ่ง (Jingzun หรือ Siji Minfu) → บาร์ริมทะเลสาบโฮ่วไห่" },
      { dow: "พ.", date: "24", title: "ช้อปปิ้ง · กลับบ้าน", detail: "ตื่นสาย → ช้อปไท่กู่หลี่หรือ SKP → มื้อสุดท้ายหม้อไฟ → 16:00 เอากระเป๋า ไปต้าซิง → บิน 19:55 ถึงไทย 00:05" },
    ],
  },
  cx: {
    title: "ถึงตีหนึ่ง เที่ยวเสาร์ถึงบ่ายอังคาร",
    lede: "ถูกสุดแบบไม่ต้องรอเครื่องนาน ลางานบ่ายวันศุกร์ คืนแรกแค่ไปนอน วันเสาร์เลยเริ่มสายๆ ไม่เร่ง",
    days: [
      { dow: "ศ.", date: "19", title: "บินบ่าย · ต่อฮ่องกง · ถึงตีหนึ่ง", detail: "12:30 ถึงสุวรรณภูมิ → 15:10 บินไปฮ่องกง ต่อเครื่อง 2 ชม. 20 นาที → ถึง PEK 00:55 → Airport Express ปิดแล้ว เรียก DiDi 6 ที่นั่งเข้าโรงแรม (ราว 40 นาที) → นอน" },
      { dow: "ส.", date: "20", title: "ตื่นสาย · สือช่าไห่ · พระราชวัง · เทศกาลโคมไฟ", detail: "ตื่นสาย บรันช์แถวหนานหลัวกู่เซี่ยง → เดินรอบสือช่าไห่ → บ่ายพระราชวังแบบเดินผ่าน (เข้าก่อน 15:00) + จิ่งซานตอนแดดใกล้ตก → ค่ำเทศกาลโคมไฟที่เฉียนเหมิน", highlight: true },
      { dow: "อา.", date: "21", title: "กำแพงเมืองจีน · กุ่ยเจีย", detail: "รถตู้ออก 7:30 ไปมู่เถียนอวี้ ขึ้นกระเช้า ลงสไลเดอร์ → บ่ายกลับมาพัก → ค่ำกุ้งเครย์ฟิชที่กุ่ยเจีย → บาร์ซานหลี่ถุน" },
      { dow: "จ.", date: "22", title: "Universal Beijing ทั้งวัน", detail: "ไปถึงก่อนเปิด ใช้แอป Universal ดูเวลารอคิว" },
      { dow: "อ.", date: "23", title: "พระราชวังฤดูร้อน · เป็ดปักกิ่ง · กลับบ้าน", detail: "เช็กเอาต์ฝากกระเป๋า → 8:00 สาย 4 ไปพระราชวังฤดูร้อน (ราว 2.5 ชม.) → เที่ยงเป็ดปักกิ่ง → 13:30 เอากระเป๋า ไป PEK → บิน 16:45 ต่อฮ่องกง ถึงไทย 00:15" },
    ],
  },
  ca: {
    title: "ได้วันศุกร์เต็มวันเพิ่ม",
    lede: "ออกคืนวันพฤหัสหลังเลิกงาน ถึงเช้าวันศุกร์ วันแรกเลยเลือกที่เบาๆ ใกล้สนามบินก่อน แล้วค่อยงีบหลังเช็กอิน",
    days: [
      { dow: "พฤ.", date: "18", title: "คืนวันพฤหัส: ไปสนามบิน", detail: "เลิกงานถึงสุวรรณภูมิราว 22:30 เครื่องออก 01:30" },
      { dow: "ศ.", date: "19", title: "ถึงเช้า · พระราชวังฤดูร้อน · งีบ · กุ่ยเจีย", detail: "ถึง PEK 07:10 → Airport Express เข้าเมือง ฝากกระเป๋าที่โรงแรม → บรันช์ → พระราชวังฤดูร้อน เดินระเบียงยาว + ทะเลสาบน้ำแข็ง (ราว 2.5 ชม.) → 15:00 เช็กอินแล้วงีบ → ค่ำกุ้งเครย์ฟิชที่กุ่ยเจีย" },
      { dow: "ส.", date: "20", title: "พระราชวัง · หูท่ง · สือช่าไห่ · เทศกาลโคมไฟ", detail: "8:30 เทียนอันเหมิน → พระราชวังแบบเดินผ่าน → จิ่งซาน → เที่ยงเป็ดปักกิ่ง → บ่ายหนานหลัวกู่เซี่ยง + เดินรอบสือช่าไห่ → ค่ำเทศกาลโคมไฟที่เฉียนเหมิน", highlight: true },
      { dow: "อา.", date: "21", title: "กำแพงเมืองจีน · หม้อไฟ · บาร์", detail: "รถตู้ออก 7:30 ไปมู่เถียนอวี้ ขึ้นกระเช้า ลงสไลเดอร์ → บ่ายกลับมาพัก → ค่ำหม้อไฟ → บาร์ซานหลี่ถุน" },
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
  ["ตอนนี้", "จองโรงแรมแบบยกเลิกฟรี 4 ห้อง ห้องละ 2 คน จองพร้อมกันทีเดียว (บางแบบห้องเหลือไม่กี่ห้อง)"],
  ["เช็กพาสปอร์ต", "ควรมีอายุเหลือเกิน 6 เดือน"],
  ["ล่วงหน้า", "ซื้อตั๋ว Universal วันจันทร์ 22 จากเว็บทางการหรือ Trip.com ตั๋วผูกชื่อกับพาสปอร์ต"],
  ["ล่วงหน้า", "เหมารถตู้ 9 ที่นั่งไปมู่เถียนอวี้ ไปกลับในวันเดียว"],
  ["ก่อนไป 7 วัน", "จองตั๋วพระราชวังฤดูร้อน (20 หยวน) ผ่านบัญชีทางการใน WeChat ใช้พาสปอร์ต"],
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
