"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import s from "./beijing.module.css";
import {
  AREAS,
  FLIGHTS,
  HOTELS,
  HOTEL_LABEL,
  KNOW,
  OTHER_COSTS,
  PLANS,
  SOURCES,
  SPOTS,
  TEMPS,
  TODO,
  hotelLink,
  hotelPerHead,
  rooms,
  type FlightKey,
  type HotelKey,
} from "./data";
import { GALLERY } from "./gallery";

const fmt = (n: number) => Math.round(n).toLocaleString("en-US");
const OTHER_SUM = OTHER_COSTS.reduce((a, [, v]) => a + v, 0);

const SECTIONS = [
  ["see", "ที่เที่ยว"],
  ["book", "ไฟลต์ + โรงแรม"],
  ["map", "แผนที่"],
  ["plan", "กำหนดการ"],
  ["know", "ควรรู้"],
  ["todo", "ต้องทำ"],
] as const;

export function BeijingTrip() {
  const [fl, setFl] = useState<FlightKey>("tg");
  const [ht, setHt] = useState<HotelKey>("saga");
  const [pax, setPax] = useState(6);
  const [open, setOpen] = useState<string | null>(null);

  const flight = FLIGHTS[fl];
  const hotel = HOTELS[ht];
  const hotelHead = hotelPerHead(hotel, flight, pax);
  const perHead = flight.price + hotelHead + OTHER_SUM;
  const perHeadRounded = Math.round(perHead / 100) * 100;

  // Keep the section tabs just under the site header, whatever height it wraps to.
  const rootRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const hdr = document.querySelector<HTMLElement>(".site-header");
    const root = rootRef.current;
    if (!hdr || !root) return;
    const set = () => root.style.setProperty("--hdr", `${hdr.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(hdr);
    return () => ro.disconnect();
  }, []);

  return (
    <div className={s.root} ref={rootRef} lang="th">
      <header className={s.hero}>
        <Image src={GALLERY.wall[0].src} alt="" fill priority sizes="100vw" className={s.heroImg} />
        <div className={s.heroShade} />
        <div className={s.heroBody}>
          <p className={s.kicker}>แก๊งเพื่อน 6–8 คน · หยุดยาวมาฆบูชา · ไม่เน้นวัด</p>
          <h1 className={s.title}>
            ปักกิ่ง 5 วัน 4 คืน
            <span>ก.พ. 2570</span>
          </h1>
          <p className={s.lede}>
            3 ไฟลต์กับ 3 โรงแรมให้แก๊งโหวต กดเลือกแล้วราคากับกำหนดการเปลี่ยนตาม ได้ไปทั้งกำแพงเมืองจีนและ Universal แถมเจอเทศกาลโคมไฟวันเสาร์
          </p>
          <dl className={s.facts}>
            <div>
              <dt>งบต่อคน</dt>
              <dd>~29,700–31,700</dd>
            </div>
            <div>
              <dt>ลางาน</dt>
              <dd>2 วัน</dd>
            </div>
            <div>
              <dt>อากาศ</dt>
              <dd>4° / −6°C</dd>
            </div>
            <div>
              <dt>วีซ่า</dt>
              <dd>ไม่ต้องขอ</dd>
            </div>
          </dl>
        </div>
      </header>

      <nav className={s.tabs} aria-label="ไปที่หัวข้อ">
        <a href="/trips" className={s.back}>
          ← ทริปทั้งหมด
        </a>
        {SECTIONS.map(([id, label]) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </nav>

      <section id="see" className={s.section}>
        <h2 className={s.h2}>ที่ต้องไป</h2>
        <p className={s.sub}>ไม่มีวัด พระราชวังแค่เดินผ่าน กดรูปเพื่อดูรูปเพิ่ม ชื่อพินอินกับตัวจีนใช้ค้นใน Amap หรือยื่นให้คนขับดูได้</p>
        <ul className={s.spots}>
          {SPOTS.map((p) => {
            const g = GALLERY[p.key];
            return (
              <li key={p.key} className={s.spot}>
                <button type="button" className={s.spotBtn} onClick={() => setOpen(p.key)} aria-label={`ดูรูป ${p.name} ทั้งหมด ${g.length} รูป`}>
                  <Image src={g[0].src} alt="" width={660} height={440} sizes="(max-width: 760px) 84vw, 340px" className={s.spotImg} />
                  {g[0].winter && <span className={s.season}>ช่วงหน้าหนาว</span>}
                  <span className={s.count}>{g.length} รูป</span>
                </button>
                <div className={s.spotText}>
                  <h3>{p.name}</h3>
                  <p className={s.py}>{p.pinyin}</p>
                  <p>{p.blurb}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section id="book" className={s.section}>
        <h2 className={s.h2}>เลือกไฟลต์กับโรงแรม</h2>
        <p className={s.sub}>ราคาตั๋วรวมโหลดกระเป๋า 23 กก. แล้ว ทุกราคาเช็กวันที่ 12 ธ.ค. 2569</p>

        <h3 className={s.step}>
          <span>1</span>ไฟลต์ <small>ทุกแบบลางาน 2 วัน</small>
        </h3>
        <div className={s.opts} role="radiogroup" aria-label="เลือกไฟลต์">
          {(Object.keys(FLIGHTS) as FlightKey[]).map((k) => {
            const v = FLIGHTS[k];
            return (
              <label key={k} className={s.opt}>
                <input type="radio" name="fl" checked={fl === k} onChange={() => setFl(k)} />
                <span className={k === "tg" ? s.tag : s.tagAlt}>{v.tag}</span>
                <b className={s.optName}>{v.name}</b>
                <span className={s.optDates}>{v.dates}</span>
                <span className={s.ln}>ไป {v.out}</span>
                <span className={s.ln}>กลับ {v.back}</span>
                <span className={s.ln}>{v.note}</span>
                <span className={s.price}>
                  {fmt(v.price)} บาท/คน{v.estimate ? " *" : ""}
                </span>
              </label>
            );
          })}
        </div>

        <h3 className={s.step}>
          <span>2</span>โรงแรม <small>ห้องละ 3 คน</small>
        </h3>
        <div className={s.opts} role="radiogroup" aria-label="เลือกโรงแรม">
          {(Object.keys(HOTELS) as HotelKey[]).map((k) => {
            const v = HOTELS[k];
            return (
              <div key={k} className={s.optWrap}>
                <label className={s.opt}>
                  <input type="radio" name="ht" checked={ht === k} onChange={() => setHt(k)} />
                  <span className={k === "saga" ? s.tag : s.tagAlt}>{v.tag}</span>
                  <b className={s.optName}>{v.name}</b>
                  <span className={s.optDates}>★ {v.rating}</span>
                  <span className={s.ln}>{v.area}</span>
                  <span className={s.ln}>{v.room}</span>
                  <span className={s.price}>{fmt(hotelPerHead(v, flight, pax))} บาท/คน · 4 คืน</span>
                </label>
                <a className={s.ext} href={hotelLink(v, flight)} target="_blank" rel="noopener noreferrer">
                  ดูรูปโรงแรมบน Trip.com ↗
                </a>
              </div>
            );
          })}
        </div>
        <p className={s.note}>รูปโรงแรมเป็นของโรงแรมเอง เลยลิงก์ไปที่ Trip.com แทน ลิงก์จะใส่วันที่ตามไฟลต์ที่เลือกให้</p>
        <details className={s.why}>
          <summary>ทำไมไม่เช่าบ้านทั้งหลัง</summary>
          <p>
            คนต่างชาติที่พักในจีนต้องแจ้งที่พักกับตำรวจภายใน 24 ชม. โรงแรมทำให้ตอนเช็กอิน แต่ถ้าเช่าบ้านต้องให้เจ้าของพาไปแจ้งเอง หรือแจ้งผ่านระบบออนไลน์ที่เพิ่งเริ่มใช้
            แอปเช่าบ้านหลักคือ Tujia ซึ่งต้องคุยกับเจ้าของเป็นภาษาจีน หลายที่ไม่รับคนต่างชาติ ส่วน Airbnb ปิดตลาดในจีนไปแล้ว คิดต่อหัวแล้วโรงแรมห้องละ 3 คนราคาพอๆ กัน
          </p>
        </details>

        <h3 className={s.step}>
          <span>3</span>จำนวนคน
        </h3>
        <div className={s.seg} role="radiogroup" aria-label="จำนวนคน">
          {[6, 8].map((n) => (
            <label key={n}>
              <input type="radio" name="pax" checked={pax === n} onChange={() => setPax(n)} />
              {n} คน ({rooms(n)} ห้อง)
            </label>
          ))}
        </div>

        <div className={s.calc} id="sum">
          <div className={s.card}>
            <h3 className={s.sumTitle}>
              {flight.name} {flight.dates} + {hotel.name}
            </h3>
            <table className={s.sumTable}>
              <tbody>
                <tr>
                  <td>ตั๋วไป-กลับ ({flight.source})</td>
                  <td>{fmt(flight.price)}</td>
                </tr>
                <tr>
                  <td>
                    โรงแรม 4 คืน ({fmt(hotel.price[flight.checkIn])} บาท/ห้อง, {rooms(pax)} ห้อง หาร {pax})
                  </td>
                  <td>{fmt(hotelHead)}</td>
                </tr>
                {OTHER_COSTS.map(([label, v]) => (
                  <tr key={label}>
                    <td>{label}</td>
                    <td>{fmt(v)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={`${s.card} ${s.total}`}>
            <span>รวมต่อคน</span>
            <b>~{fmt(perHeadRounded)} บาท</b>
            <span>
              ทั้งแก๊ง {pax} คน ~{fmt(Math.round((perHead * pax) / 1000) * 1000)} บาท
            </span>
            <small>
              {flight.estimate ? "* ราคา Air China เป็นค่าประมาณ ต้องเช็กอีกทีตอนจอง · " : ""}ไม่รวม Universal Express Pass (~3,000) กับค่าบาร์
            </small>
          </div>
        </div>
      </section>

      <section id="map" className={s.section}>
        <h2 className={s.h2}>แผนที่</h2>
        <p className={s.sub}>หมุดแดงคือโรงแรม (ตัวที่เลือกเป็นหมุดใหญ่) หมุดดำคือที่เที่ยว เลขตรงกับรายการด้านล่าง บนมือถือเลื่อนแผนที่ได้ทุกทิศ</p>
        <TripMap selected={ht} />
        <p className={s.note}>
          แผนที่ © ผู้ร่วมพัฒนา <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> · หมุดวางตามพิกัดโดยประมาณ
        </p>
        <ol className={s.areas}>
          {AREAS.map((a) => (
            <li key={a.n}>
              <span className={s.pin}>{a.n}</span>
              <div>
                <h3>
                  {a.name} <small>{a.pinyin}</small>
                </h3>
                <p>{a.about}</p>
                {a.eat && <p className={s.eat}>กิน: {a.eat}</p>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="plan" className={s.section}>
        <h2 className={s.h2}>กำหนดการ</h2>
        <div className={s.seg} role="radiogroup" aria-label="ดูแผนของไฟลต์">
          {(Object.keys(FLIGHTS) as FlightKey[]).map((k) => (
            <label key={k}>
              <input type="radio" name="plan-fl" checked={fl === k} onChange={() => setFl(k)} />
              {FLIGHTS[k].name}
            </label>
          ))}
        </div>
        <p className={s.planTitle}>{PLANS[fl].title}</p>
        <p className={s.sub}>{PLANS[fl].lede}</p>
        <ol className={s.days}>
          {PLANS[fl].days.map((d) => (
            <li key={d.date} className={d.highlight ? s.dayHl : s.day}>
              <div className={s.date}>
                <b>{d.date}</b>
                <span>{d.dow} ก.พ.</span>
              </div>
              <div>
                <h3>{d.title}</h3>
                <ul className={s.steps}>
                  {d.detail.split(" → ").map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
        <div className={s.verdict}>
          <div className={s.card}>
            <h3>ทำไม Universal อยู่วันจันทร์ทุกแผน</h3>
            <p>จันทร์ 22 เป็นวันทำงานปกติของจีน คนน้อยกว่าเสาร์-อาทิตย์มาก ส่วนเสาร์ 20 เป็นคืนเทศกาลโคมไฟ จึงเก็บไว้เที่ยวในเมือง</p>
          </div>
          <div className={s.card}>
            <h3>พระราชวังต้องห้าม: เดินผ่าน 1.5–2 ชม.</h3>
            <p>ตั๋วหน้าหนาวประมาณ 40 หยวน จองออนไลน์ด้วยพาสปอร์ตราว 7 วันล่วงหน้า ไม่มีขายหน้างาน ปิดวันจันทร์ เดินตามแกนกลางแล้วออกประตูเหนือไปขึ้นเขาจิ่งซาน</p>
          </div>
        </div>
      </section>

      <section id="know" className={s.section}>
        <h2 className={s.h2}>ควรรู้ก่อนไป</h2>
        <p className={s.sub}>ที่ปักกิ่งจ่ายเงิน เรียกรถ หาร้าน และขึ้นรถไฟใต้ดินผ่านแอปเกือบทั้งหมด ตั้งแอปให้เรียบร้อยก่อนบิน</p>
        <div className={s.temps}>
          {TEMPS.map(([label, lo, hi]) => {
            const pos = (t: number) => ((t + 12) / 20) * 100;
            return (
              <div key={label} className={s.tempRow}>
                <span>{label}</span>
                <div className={s.scale}>
                  <i style={{ left: `${pos(lo)}%`, width: `${pos(hi) - pos(lo)}%` }} />
                  <em style={{ left: `${pos(lo)}%` }}>{lo}°</em>
                  <em style={{ left: `${pos(hi)}%` }}>{hi}°</em>
                </div>
              </div>
            );
          })}
          <p className={s.note}>ค่าเฉลี่ยเดือน ก.พ. อากาศแห้ง ลมแรง หิมะตกน้อย เตรียมฮีทเทค ดาวน์แจ็กเก็ต หมวก ถุงมือ และลิปบาล์ม</p>
        </div>
        <div className={s.know}>
          {KNOW.map(([h, p]) => (
            <details key={h} className={s.knowItem}>
              <summary>{h}</summary>
              <p>{p}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="todo" className={s.section}>
        <h2 className={s.h2}>ต้องทำก่อนไป</h2>
        <p className={s.sub}>ติ๊กแล้วจะจำไว้ในเครื่องนี้</p>
        <Todo />
      </section>

      <footer className={s.sources}>
        <p>
          ข้อมูลเช็กวันที่ 12 ธ.ค. 2569 ·{" "}
          {SOURCES.map(([label, href], i) => (
            <span key={href}>
              {i > 0 && " · "}
              <a href={href} target="_blank" rel="noopener noreferrer">
                {label}
              </a>
            </span>
          ))}
        </p>
        <p>
          รูปจาก Wikimedia Commons ชื่อช่างภาพกับสัญญาอนุญาตอยู่ใต้รูปตอนเปิดดู · รูปปก:{" "}
          <a href={GALLERY.wall[0].href} target="_blank" rel="noopener noreferrer">
            {GALLERY.wall[0].credit}
          </a>
        </p>
      </footer>

      <a href="#book" className={s.bar} aria-label={`รวมต่อคนประมาณ ${fmt(perHeadRounded)} บาท แก้ตัวเลือก`}>
        <span className={s.barText}>
          <small>
            {flight.name} · {hotel.name.split(" ")[0]} · {pax} คน
          </small>
          <b>~{fmt(perHeadRounded)} บาท/คน</b>
        </span>
        <span className={s.barGo}>แก้ตัวเลือก</span>
      </a>

      <Lightbox spot={open} onClose={() => setOpen(null)} />
    </div>
  );
}

/* ---------- map ---------- */

const IW = 1400,
  IH = 1216,
  TX0 = 13486.535111,
  TXS = 8.192,
  TY0 = 6202.64092,
  TYS = 7.123013,
  Z = 16384;
const mx = (lng: number) => (((lng + 180) / 360) * Z - TX0) / TXS * IW;
const my = (lat: number) => {
  const r = (lat * Math.PI) / 180;
  return (((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * Z - TY0) / TYS * IH;
};

function Label({ x, y, a, top, bottom, size = 26, color = "#2b1d1a" }: { x: number; y: number; a: "start" | "middle" | "end"; top: string; bottom: string; size?: number; color?: string }) {
  return (
    <>
      <text x={x} y={y} textAnchor={a} fontSize={size} fontWeight={700} fill={color} className={s.halo}>
        {top}
      </text>
      <text x={x} y={y + size - 1} textAnchor={a} fontSize={size * 0.77} fontWeight={500} fill="#4a3a35" className={s.halo}>
        {bottom}
      </text>
    </>
  );
}

function TripMap({ selected }: { selected: HotelKey }) {
  const box = useRef<HTMLDivElement>(null);
  // On a narrow screen the map is wider than the box: bring the chosen hotel into view.
  useEffect(() => {
    const el = box.current;
    if (!el || el.scrollWidth <= el.clientWidth + 4) return;
    const [lng, lat] = HOTELS[selected].lngLat;
    const k = el.scrollWidth / IW;
    el.scrollTo({ left: mx(lng) * k - el.clientWidth / 2, top: my(lat) * k - el.clientHeight / 2, behavior: "smooth" });
  }, [selected]);

  const notes: [number, number, string, string, "start" | "end"][] = [
    [IW - 24, 46, "↗ กำแพงเมืองจีนมู่เถียนอวี้", "Mùtiányù 慕田峪 · รถตู้ราว 1.5 ชม.", "end"],
    [IW - 24, 112, "↗ สนามบิน PEK (การบินไทย, Air China)", "Shǒudū Jīchǎng 首都机场 · Airport Express ราว 20 นาที", "end"],
    [IW - 24, IH - 130, "↘ Universal Beijing", "Huánqiú Yǐngchéng 环球影城 · รถไฟใต้ดินราว 1 ชม.", "end"],
    [24, IH - 60, "↓ สนามบินต้าซิง PKX (China Eastern)", "Dàxīng Jīchǎng 大兴机场 · ราว 1 ชม.", "start"],
  ];
  const sx = mx(116.4565),
    sy = my(39.961);

  return (
    <div className={s.mapBox} ref={box}>
      <svg viewBox={`0 0 ${IW} ${IH}`} className={s.mapSvg} role="img" aria-label="แผนที่ใจกลางปักกิ่ง ปักหมุดโรงแรม 3 ตัวเลือกกับย่านกินเที่ยว">
        <image href="/trips/beijing/map.jpg" width={IW} height={IH} />
        {notes.map(([x, y, a, b, an]) => (
          <Label key={a} x={x} y={y} a={an} top={a} bottom={b} size={27} color="#a3221b" />
        ))}
        <rect x={sx - 14} y={sy - 14} width={28} height={28} rx={6} fill="#1f5fa8" stroke="#fff" strokeWidth={3} />
        <text x={sx} y={sy + 7} textAnchor="middle" fontSize={19} fontWeight={700} fill="#fff">
          M
        </text>
        <Label x={sx + 22} y={sy - 8} a="start" top="รถไฟสนามบิน PEK" bottom="Sānyuánqiáo 三元桥" size={20} color="#1f5fa8" />
        {AREAS.map((p) => {
          const x = mx(p.lngLat[0]),
            y = my(p.lngLat[1]);
          return (
            <g key={p.n}>
              <circle cx={x} cy={y} r={19} fill="#2b1d1a" stroke="#fff" strokeWidth={4} />
              <text x={x} y={y + 7} textAnchor="middle" fontSize={19} fontWeight={700} fill="#fff">
                {p.n}
              </text>
              <Label x={x + p.label[0]} y={y + p.label[1]} a={p.label[2]} top={p.name} bottom={p.pinyin} />
            </g>
          );
        })}
        {(Object.keys(HOTELS) as HotelKey[]).map((k) => {
          const h = HOTELS[k],
            x = mx(h.lngLat[0]),
            y = my(h.lngLat[1]),
            on = k === selected,
            o = HOTEL_LABEL[k];
          return (
            <g key={k} opacity={on ? 1 : 0.8}>
              <circle cx={x} cy={y} r={on ? 26 : 17} fill="#a3221b" stroke="#fff" strokeWidth={4} />
              <text x={x} y={y + (on ? 10 : 7)} textAnchor="middle" fontSize={on ? 27 : 19} fontWeight={700} fill="#fff">
                H
              </text>
              <Label x={x + o[0]} y={y + o[1]} a={o[2]} top={h.name + (on ? " (ที่เลือก)" : "")} bottom={h.pinyin} size={on ? 27 : 22} color="#a3221b" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ---------- photo viewer ---------- */

function Lightbox({ spot, onClose }: { spot: string | null; onClose: () => void }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const photos = spot ? GALLERY[spot] : [];
  const meta = SPOTS.find((p) => p.key === spot);

  useEffect(() => {
    const d = dlg.current;
    if (!d) return;
    if (spot && !d.open) {
      d.showModal();
      track.current?.scrollTo({ left: 0 });
    }
    if (!spot && d.open) d.close();
  }, [spot]);

  const go = useCallback((n: number) => {
    const t = track.current;
    if (!t) return;
    const max = t.children.length - 1;
    const k = Math.max(0, Math.min(max, n));
    t.scrollTo({ left: k * t.clientWidth, behavior: "smooth" });
  }, []);

  const p = photos[i];
  return (
    <dialog
      ref={dlg}
      className={s.lb}
      aria-label={meta ? `รูป ${meta.name}` : "ดูรูป"}
      onClose={() => {
        setI(0);
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dlg.current) dlg.current?.close();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(i + 1);
        if (e.key === "ArrowLeft") go(i - 1);
      }}
    >
      {meta && (
        <div className={s.lbIn}>
          <div className={s.lbHead}>
            <b>{meta.name}</b>
            <span>
              {i + 1} / {photos.length}
            </span>
            <button type="button" className={s.lbX} onClick={() => dlg.current?.close()} aria-label="ปิด">
              ✕
            </button>
          </div>
          <div className={s.lbStage}>
            <div
              className={s.lbTrack}
              ref={track}
              onScroll={(e) => {
                const t = e.currentTarget;
                setI(Math.round(t.scrollLeft / t.clientWidth));
              }}
            >
              {photos.map((ph, n) => (
                <div key={ph.src} className={s.lbSlide}>
                  <Image src={ph.src} alt={`${meta.name} รูปที่ ${n + 1}`} width={ph.w} height={ph.h} sizes="(max-width: 1000px) 100vw, 1000px" className={s.lbImg} />
                </div>
              ))}
            </div>
            <button type="button" className={s.lbPrev} onClick={() => go(i - 1)} disabled={i === 0} aria-label="รูปก่อนหน้า">
              ‹
            </button>
            <button type="button" className={s.lbNext} onClick={() => go(i + 1)} disabled={i === photos.length - 1} aria-label="รูปถัดไป">
              ›
            </button>
          </div>
          {p && (
            <p className={s.lbCap}>
              {p.winter && <span className={s.seasonInline}>ช่วงหน้าหนาว</span>}
              {p.note && <>{p.note} · </>}
              {p.taken && <>ถ่าย {p.taken} · </>}
              <a href={p.href} target="_blank" rel="noopener noreferrer">
                {p.credit}
              </a>
            </p>
          )}
          <div className={s.lbThumbs}>
            {photos.map((ph, n) => (
              <button key={ph.src} type="button" aria-label={`รูปที่ ${n + 1}`} aria-current={n === i} onClick={() => go(n)}>
                <Image src={ph.src} alt="" width={96} height={64} sizes="96px" />
              </button>
            ))}
          </div>
        </div>
      )}
    </dialog>
  );
}

/* ---------- checklist ---------- */

const TODO_KEY = "bj-2027-todo";

function Todo() {
  const [done, setDone] = useState<boolean[]>(() => TODO.map(() => false));
  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const saved = JSON.parse(localStorage.getItem(TODO_KEY) || "[]");
        if (Array.isArray(saved)) setDone(TODO.map((_, i) => !!saved[i]));
      } catch {}
    }, 0);
    return () => clearTimeout(id);
  }, []);
  const toggle = (i: number) =>
    setDone((d) => {
      const next = d.map((v, n) => (n === i ? !v : v));
      try {
        localStorage.setItem(TODO_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  return (
    <ul className={s.todo}>
      {TODO.map(([when, what], i) => (
        <li key={i}>
          <label>
            <input type="checkbox" checked={done[i]} onChange={() => toggle(i)} />
            <span>
              <b>{when}</b> {what}
            </span>
          </label>
        </li>
      ))}
    </ul>
  );
}
