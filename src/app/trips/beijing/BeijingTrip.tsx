"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import s from "./beijing.module.css";
import {
  AREAS,
  FLIGHTS,
  HOTELS,
  HOTEL_GROUPS,
  KNOW,
  OTHER_COSTS,
  PLANS,
  SOURCES,
  SPOTS,
  TEMPS,
  TODO,
  hotelLink,
  hotelPerHead,
  hasSize,
  roomPrice,
  roomSplit,
  roomText,
  type RoomSize,
  type FlightKey,
  type HotelKey,
} from "./data";
import { GALLERY } from "./gallery";
import { TripMap, type MapFocus } from "./TripMap";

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
  const [fl, setFl] = useState<FlightKey>("mu");
  const [ht, setHt] = useState<HotelKey>("homeinn");
  const [pax, setPax] = useState(6);
  const [size, setSize] = useState<RoomSize>(3);
  const [open, setOpen] = useState<string | null>(null);
  const [focus, setFocus] = useState<MapFocus>(null);

  const flight = FLIGHTS[fl];
  const hotel = HOTELS[ht];
  const hotelHead = hotelPerHead(hotel, flight, pax, size);
  const split = roomSplit(pax, size);
  const fixedHead = flight.price + hotelHead;
  const perHead = fixedHead + OTHER_SUM;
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
            4 ไฟลต์กับ 8 โรงแรม (4 ย่าน) ให้แก๊งโหวต กดเลือกแล้วราคากับกำหนดการเปลี่ยนตาม ได้ไปทั้งกำแพงเมืองจีนและ Universal แถมเจอเทศกาลโคมไฟวันเสาร์
          </p>
          <dl className={s.facts}>
            <div>
              <dt>งบต่อคน</dt>
              <dd>~25,600–31,500</dd>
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
                  {p.highlights && (
                    <ul className={s.hl}>
                      {p.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section id="book" className={s.section}>
        <h2 className={s.h2}>เลือกไฟลต์กับโรงแรม</h2>
        <p className={s.sub}>ราคาตั๋วรวมโหลดกระเป๋า 23 กก. แล้ว ราคาตั๋วเช็กวันที่ 13 ธ.ค. 2569 ราคาโรงแรมเช็ก 13 ธ.ค. 2569 ทุกโรงแรมเดินถึงสถานีรถไฟใต้ดินไม่เกิน 500 ม.</p>

        <h3 className={s.step}>
          <span>1</span>ไฟลต์ <small>ทุกแบบลางาน 2 วัน</small>
        </h3>
        <div className={`${s.opts} ${s.opts4}`} role="radiogroup" aria-label="เลือกไฟลต์">
          {(Object.keys(FLIGHTS) as FlightKey[]).map((k) => {
            const v = FLIGHTS[k];
            return (
              <label key={k} className={s.opt}>
                <input type="radio" name="fl" checked={fl === k} onChange={() => setFl(k)} />
                <span className={k === "mu" ? s.tag : s.tagAlt}>{v.tag}</span>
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
          <span>2</span>โรงแรม
        </h3>
        <div className={s.seg} role="radiogroup" aria-label="นอนห้องละกี่คน">
          {([2, 3, 4] as RoomSize[]).map((n) => (
            <label key={n}>
              <input
                type="radio"
                name="size"
                checked={size === n}
                onChange={() => {
                  setSize(n);
                  if (!hasSize(HOTELS[ht], n)) setHt("truego");
                }}
              />
              ห้องละ {n} คน
            </label>
          ))}
        </div>
        <p className={s.note}>
          {size === 2
            ? "ห้อง 2 คนเลือกแบบเตียงเดี่ยว 2 เตียงให้ แพงกว่าห้อง 3 คนต่อหัวราว 15–35%"
            : size === 4
              ? "ห้อง 4 คนมีแค่ 3 โรงแรม ส่วนใหญ่เป็นห้องดูเพล็กซ์ 2 ชั้น เตียงควีน 2 เตียง (นอนเตียงละ 2 คน)"
              : "ห้องแฟมิลี่ 3 คน ส่วนใหญ่เป็นเตียงใหญ่ 1 + เตียงเดี่ยว 1"}
          {pax % size !== 0 ? ` · ${pax} คนแบ่งเป็นห้อง ${split.join(" + ")} คน` : ""}
        </p>
        <div role="radiogroup" aria-label="เลือกโรงแรม">
          {HOTEL_GROUPS.map((g) => (
            <section key={g.key} className={s.hGroup}>
              <h4 className={s.hGroupTitle}>
                {g.title} <small>{g.blurb}</small>
              </h4>
              <div className={s.opts}>
                {(Object.keys(HOTELS) as HotelKey[])
                  .filter((k) => HOTELS[k].group === g.key)
                  .map((k) => {
                    const v = HOTELS[k];
                    const ok = hasSize(v, size);
                    return (
                      <div key={k} className={`${s.optWrap} ${ok ? "" : s.optOff}`}>
                        <label className={s.opt}>
                          <input type="radio" name="ht" checked={ht === k} disabled={!ok} onChange={() => setHt(k)} />
                          <span className={v.best ? s.tag : s.tagAlt}>
                            {v.best ? "⭐ " : ""}
                            {v.tag}
                          </span>
                          <b className={s.optName}>{v.name}</b>
                          <span className={s.optDates}>★ {v.rating}</span>
                          <span className={s.ln}>{v.area}</span>
                          <span className={s.ln}>{roomText(v, size)}</span>
                          <span className={s.price}>{ok ? `${fmt(hotelPerHead(v, flight, pax, size))} บาท/คน · 4 คืน` : "ไม่มีห้อง 4 คน"}</span>
                        </label>
                        <a className={s.ext} href={hotelLink(v, flight, size)} target="_blank" rel="noopener noreferrer">
                          ดูรูปโรงแรมบน Trip.com ↗
                        </a>
                      </div>
                    );
                  })}
              </div>
            </section>
          ))}
        </div>
        <p className={s.note}>รูปโรงแรมเป็นของโรงแรมเอง เลยลิงก์ไปที่ Trip.com แทน ลิงก์จะใส่วันที่ตามไฟลต์ที่เลือกให้</p>

        <h3 className={s.step}>
          <span>3</span>จำนวนคน
        </h3>
        <div className={s.seg} role="radiogroup" aria-label="จำนวนคน">
          {[6, 8].map((n) => (
            <label key={n}>
              <input type="radio" name="pax" checked={pax === n} onChange={() => setPax(n)} />
              {n} คน ({roomSplit(n, size).length} ห้อง)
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
                <tr className={s.grpRow}>
                  <th colSpan={2}>ก้อนที่ 1 · เครื่องบิน + ที่พัก</th>
                </tr>
                <tr>
                  <td>ตั๋วไป-กลับ รวมกระเป๋า 23 กก. ({flight.source})</td>
                  <td>{fmt(flight.price)}</td>
                </tr>
                <tr>
                  <td>
                    โรงแรม 4 คืน ({[...new Set(split)]
                      .map((n) => `ห้อง ${n} คน ${fmt(roomPrice(hotel, n, flight.checkIn))} × ${split.filter((x) => x === n).length}`)
                      .join(" + ")}{" "}
                    หาร {pax})
                  </td>
                  <td>{fmt(hotelHead)}</td>
                </tr>
                <tr className={s.subRow}>
                  <td>รวมเครื่องบิน + ที่พัก (จ่ายตอนจอง)</td>
                  <td>{fmt(Math.round(fixedHead))}</td>
                </tr>
                <tr className={s.grpRow}>
                  <th colSpan={2}>ก้อนที่ 2 · เที่ยว กิน เดินทาง</th>
                </tr>
                {OTHER_COSTS.map(([label, v]) => (
                  <tr key={label}>
                    <td>{label}</td>
                    <td>{fmt(v)}</td>
                  </tr>
                ))}
                <tr className={s.subRow}>
                  <td>รวมค่าเที่ยว กิน เดินทาง</td>
                  <td>{fmt(OTHER_SUM)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className={`${s.card} ${s.total}`}>
            <div className={s.totLine}>
              <span>เครื่องบิน + ที่พัก</span>
              <b className={s.totSmall}>~{fmt(Math.round(fixedHead / 100) * 100)} บาท/คน</b>
            </div>
            <div className={s.totLine}>
              <span>+ เที่ยว กิน เดินทาง</span>
              <b className={s.totSmall}>~{fmt(OTHER_SUM)} บาท/คน</b>
            </div>
            <div className={`${s.totLine} ${s.totGrand}`}>
              <span>รวมทั้งหมดต่อคน</span>
              <b>~{fmt(perHeadRounded)} บาท</b>
            </div>
            <span>
              ทั้งแก๊ง {pax} คน ~{fmt(Math.round((perHead * pax) / 1000) * 1000)} บาท
            </span>
            <small>
              {flight.estimate ? "* ราคา Air China เป็นค่าประมาณ ต้องเช็กอีกทีตอนจอง · " : ""}ไม่รวม Universal Express Pass (บน Klook แพงกว่าบัตรปกติราว 4,900) กับค่าบาร์
            </small>
          </div>
        </div>
      </section>

      <section id="map" className={s.section}>
        <h2 className={s.h2}>แผนที่</h2>
        <p className={s.sub}>รูปกลมคือที่เที่ยว เลขตรงกับการ์ดใต้แผนที่ (ปัดซ้ายขวาบนมือถือ) ไอคอนเตียงคือโรงแรม (ตัวที่เลือกเป็นสีแดง) แตะหมุดเพื่อดูรายละเอียด บนมือถือใช้สองนิ้วเลื่อนแผนที่</p>
        <TripMap selected={ht} focus={focus} />
        <ol className={s.areas}>
          {AREAS.map((a) => (
            <li key={a.n}>
              <button type="button" className={s.areaBtn} onClick={() => setFocus({ n: a.n, at: Date.now() })} aria-label={`ดู ${a.name} บนแผนที่`}>
                <Image src={a.photo.src} alt="" width={240} height={160} sizes="120px" className={s.areaImg} />
                <span className={s.pin}>{a.n}</span>
              </button>
              <div className={s.areaText}>
                <h3>
                  {a.name} <small>{a.pinyin}</small>
                </h3>
                <p>{a.about}</p>
                {a.eat && <p className={s.eat}>กิน: {a.eat}</p>}
                <button type="button" className={s.onMap} onClick={() => setFocus({ n: a.n, at: Date.now() })}>
                  ดูบนแผนที่ →
                </button>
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
          ข้อมูลเช็กวันที่ 13 ธ.ค. 2569 ·{" "}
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
        <p>
          แผนที่ ©{" "}
          <a href="https://openfreemap.org" target="_blank" rel="noopener noreferrer">
            OpenFreeMap
          </a>{" "}
          ·{" "}
          <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">
            OpenStreetMap
          </a>{" "}
          · รูปในรายการบนแผนที่:{" "}
          {AREAS.map((a, i) => (
            <span key={a.n}>
              {i > 0 && " · "}
              <a href={a.photo.href} target="_blank" rel="noopener noreferrer">
                {a.n} {a.photo.credit}
              </a>
            </span>
          ))}
        </p>
      </footer>

      <a href="#book" className={s.bar} aria-label={`รวมต่อคนประมาณ ${fmt(perHeadRounded)} บาท แก้ตัวเลือก`}>
        <span className={s.barText}>
          <small>
            {flight.name} · {hotel.name} · {pax} คน
          </small>
          <b>~{fmt(perHeadRounded)} บาท/คน</b>
        </span>
        <span className={s.barGo}>แก้ตัวเลือก</span>
      </a>

      <Lightbox spot={open} onClose={() => setOpen(null)} />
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
