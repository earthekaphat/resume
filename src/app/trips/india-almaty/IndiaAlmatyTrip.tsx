"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import s from "../beijing/beijing.module.css";
import {
  ALMATY_COSTS,
  CAR_PER_CAR,
  FLIGHTS,
  INDIA_COSTS,
  KNOW,
  PLANS,
  SOURCES,
  SPOTS,
  TODO,
  type FlightKey,
} from "./data";

const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

const SECTIONS = [
  ["see", "ที่เที่ยว"],
  ["book", "ไฟลต์ + ค่าใช้จ่าย"],
  ["plan", "กำหนดการ"],
  ["know", "ควรรู้"],
  ["todo", "ต้องทำ"],
] as const;

const PLACE: Record<"in" | "kz" | "air", string> = {
  in: "อินเดีย",
  kz: "อัลมาตี",
  air: "บิน",
};

export function IndiaAlmatyTrip() {
  const [fl, setFl] = useState<FlightKey>("night");
  const pax = 4; // 4 คน นอนห้องละ 2 คน

  const flight = FLIGHTS[fl];
  const cars = Math.ceil(pax / 4);
  const carHead = (CAR_PER_CAR * cars) / pax;
  const india = INDIA_COSTS(fl);
  const almaty = ALMATY_COSTS(flight.almatyNights);
  const indiaSum = india.reduce((a, [, v]) => a + v, 0) + carHead;
  const almatySum = almaty.reduce((a, [, v]) => a + v, 0);
  const perHead = flight.price + indiaSum + almatySum;
  const perHeadRounded = Math.round(perHead / 100) * 100;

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
        <Image
          src="/trips/india-almaty/taj.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className={s.heroImg}
        />
        <div className={s.heroShade} />
        <div className={s.heroBody}>
          <p className={s.kicker}>
            แวะอินเดียระหว่างทาง · ภูเขากับทะเลสาบในคาซัคสถาน
          </p>
          <h1 className={s.title}>
            ทัชมาฮาล + อัลมาตี
            <span>24 ก.ค. – 1 ส.ค. 2570</span>
          </h1>
          <p className={s.lede}>
            ตั๋วไป-กลับอัลมาตีที่ต่อเครื่องเดลีนานพอจะไปทัชมาฮาลได้ ไม่ต้องซื้อตั๋วอินเดียแยก
            เลือกไฟลต์แล้วกำหนดการกับราคาเปลี่ยนตาม ยังไม่รวมที่พัก
          </p>
          <dl className={s.facts}>
            <div>
              <dt>ต่อคน ไม่รวมที่พัก</dt>
              <dd>~{fmt(perHeadRounded)}</dd>
            </div>
            <div>
              <dt>ลางาน</dt>
              <dd>4 วัน</dd>
            </div>
            <div>
              <dt>อากาศ</dt>
              <dd>35° / 30°C</dd>
            </div>
            <div>
              <dt>วีซ่า</dt>
              <dd>อินเดีย e-Visa ฟรี</dd>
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
        <p className={s.sub}>
          3 ที่แรกอยู่อินเดีย ที่เหลืออยู่อัลมาตีกับรอบๆ ราคาตั๋วเช็กวันที่ 13 ธ.ค. 2569
        </p>
        <ul className={s.spots}>
          {SPOTS.map((p) => (
            <li key={p.key} className={s.spot}>
              <a
                className={s.spotBtn}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`รูป ${p.name} บน Wikimedia Commons`}
              >
                <Image
                  src={p.img}
                  alt=""
                  width={660}
                  height={440}
                  sizes="(max-width: 760px) 84vw, 340px"
                  className={s.spotImg}
                />
                <span className={s.count}>{p.credit}</span>
              </a>
              <div className={s.spotText}>
                <h3>{p.name}</h3>
                <p className={s.py}>{p.where}</p>
                <p>{p.blurb}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section id="book" className={s.section}>
        <h2 className={s.h2}>เลือกไฟลต์</h2>
        <p className={s.sub}>
          ทุกแบบเป็นตั๋วใบเดียว ราคาใกล้กัน Air India ต่อ Air Astana ขาไป Cathay Pacific
          ขากลับ รวมกระเป๋าโหลด 25 กก. ขาไป 23 กก. ขากลับ ขากลับเหมือนกันทุกแบบ เช็กบน
          Trip.com วันที่ 13 ธ.ค. 2569
        </p>

        <h3 className={s.step}>
          <span>1</span>ไฟลต์ขาไป <small>ต่างกันที่เวลาอยู่เดลี</small>
        </h3>
        <div className={s.opts} role="radiogroup" aria-label="เลือกไฟลต์">
          {(Object.keys(FLIGHTS) as FlightKey[]).map((k) => {
            const v = FLIGHTS[k];
            return (
              <label key={k} className={s.opt}>
                <input
                  type="radio"
                  name="fl"
                  checked={fl === k}
                  onChange={() => setFl(k)}
                />
                <span className={v.best ? s.tag : s.tagAlt}>{v.tag}</span>
                <b className={s.optName}>{v.name}</b>
                {v.out.map((l) => (
                  <span key={l} className={s.ln}>
                    {l}
                  </span>
                ))}
                <span className={s.ln}>อินเดีย: {v.delhi}</span>
                <span className={s.ln}>
                  อัลมาตี {v.almatyNights} คืน · {v.note}
                </span>
                <span className={s.price}>{fmt(v.price)} บาท/คน</span>
              </label>
            );
          })}
        </div>
        <p className={s.note}>ขากลับ: {flight.back}</p>
        <p className={s.note}>
          คิดที่ 4 คน นอนห้องละ 2 คน (2 ห้อง) ในอินเดียใช้รถ SUV พร้อมคนขับ 1 คัน
        </p>

        <div className={s.calc}>
          <div className={s.card}>
            <h3 className={s.sumTitle}>
              {flight.name} · {pax} คน
            </h3>
            <table className={s.sumTable}>
              <tbody>
                <tr className={s.grpRow}>
                  <th colSpan={2}>ตั๋วเครื่องบิน</th>
                </tr>
                <tr>
                  <td>ไป-กลับ รวมกระเป๋าโหลด (Trip.com)</td>
                  <td>{fmt(flight.price)}</td>
                </tr>
                <tr className={s.grpRow}>
                  <th colSpan={2}>อินเดีย 1 วัน</th>
                </tr>
                <tr>
                  <td>
                    รถ SUV + คนขับ สนามบิน–อัครา–สนามบิน ~₹8,000 × {cars} คัน หาร{" "}
                    {pax}
                  </td>
                  <td>{fmt(carHead)}</td>
                </tr>
                {india.map(([label, v]) => (
                  <tr key={label}>
                    <td>{label}</td>
                    <td>{fmt(v)}</td>
                  </tr>
                ))}
                <tr className={s.subRow}>
                  <td>รวมอินเดีย</td>
                  <td>{fmt(indiaSum)}</td>
                </tr>
                <tr className={s.grpRow}>
                  <th colSpan={2}>อัลมาตี {flight.almatyNights} คืน</th>
                </tr>
                {almaty.map(([label, v]) => (
                  <tr key={label}>
                    <td>{label}</td>
                    <td>{fmt(v)}</td>
                  </tr>
                ))}
                <tr className={s.subRow}>
                  <td>รวมอัลมาตี</td>
                  <td>{fmt(almatySum)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className={`${s.card} ${s.total}`}>
            <div className={s.totLine}>
              <span>ตั๋วเครื่องบิน</span>
              <b className={s.totSmall}>{fmt(flight.price)} บาท</b>
            </div>
            <div className={s.totLine}>
              <span>+ อินเดีย</span>
              <b className={s.totSmall}>
                ~{fmt(Math.round(indiaSum / 10) * 10)} บาท
              </b>
            </div>
            <div className={s.totLine}>
              <span>+ อัลมาตี</span>
              <b className={s.totSmall}>~{fmt(almatySum)} บาท</b>
            </div>
            <div className={`${s.totLine} ${s.totGrand}`}>
              <span>รวมต่อคน ไม่รวมที่พัก</span>
              <b>~{fmt(perHeadRounded)} บาท</b>
            </div>
            <small>
              ยังไม่รวมที่พักอัลมาตี {flight.almatyNights} คืน (ห้องละ 2 คน)
              {fl === "shot" ? " กับที่พักสั้นๆ ในอัครา" : ""} และประกันเดินทาง
              เงินรูปีกับเทงเกคิดที่ 1 บาท ≈ ₹2.72 ≈ 13.8 เทงเก
            </small>
          </div>
        </div>
      </section>

      <section id="plan" className={s.section}>
        <h2 className={s.h2}>กำหนดการ</h2>
        <div className={s.seg} role="radiogroup" aria-label="ดูแผนของไฟลต์">
          {(Object.keys(FLIGHTS) as FlightKey[]).map((k) => (
            <label key={k}>
              <input
                type="radio"
                name="plan-fl"
                checked={fl === k}
                onChange={() => setFl(k)}
              />
              {FLIGHTS[k].name}
            </label>
          ))}
        </div>
        <p className={s.planTitle}>{flight.name}</p>
        <p className={s.sub}>{PLANS[fl].lede}</p>
        <ol className={s.days}>
          {PLANS[fl].days.map((d) => (
            <li key={d.date} className={d.place === "in" ? s.dayHl : s.day}>
              <div className={s.date}>
                <b>{d.date}</b>
                <span>
                  {d.dow} {d.date === "1" ? "ส.ค." : "ก.ค."}
                </span>
              </div>
              <div>
                <h3>
                  {d.title} <small>· {PLACE[d.place]}</small>
                </h3>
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
            <h3>ทำไมแนะนำไฟลต์ดึก</h3>
            <p>
              ได้เข้าทัชตอนเช้าที่คนน้อยและยังไม่ร้อน เหลือเวลาไปป้อมอัครากับสุสานหุมายุน
              และไม่ต้องลุ้นตกเครื่อง แลกกับอัลมาตีน้อยลง 1 คืน
            </p>
          </div>
          <div className={s.card}>
            <h3>ไฟลต์ที่แคปมาเสี่ยงตรงไหน</h3>
            <p>
              ทัชเปิดราว 05:05 ต้องออกจากอัคราไม่เกิน 06:45 เพื่อถึงสนามบินก่อนเคาน์เตอร์ปิด
              10:35 ถ้ารถติดหรือคิวเข้าทัชยาวจะไม่ทัน และแทบไม่ได้นอนตั้งแต่ลงเครื่อง
            </p>
          </div>
        </div>
      </section>

      <section id="know" className={s.section}>
        <h2 className={s.h2}>ควรรู้ก่อนไป</h2>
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
          รูปจาก Wikimedia Commons ·{" "}
          {SPOTS.map((p, i) => (
            <span key={p.key}>
              {i > 0 && " · "}
              <a href={p.href} target="_blank" rel="noopener noreferrer">
                {p.name}: {p.credit}
              </a>
            </span>
          ))}
        </p>
      </footer>

      <a
        href="#book"
        className={s.bar}
        aria-label={`รวมต่อคนประมาณ ${fmt(perHeadRounded)} บาท แก้ตัวเลือก`}
      >
        <span className={s.barText}>
          <small>{flight.name} · 4 คน ห้องละ 2 · ไม่รวมที่พัก</small>
          <b>~{fmt(perHeadRounded)} บาท/คน</b>
        </span>
        <span className={s.barGo}>แก้ตัวเลือก</span>
      </a>
    </div>
  );
}

const TODO_KEY = "in-kz-2027-todo";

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
            <input
              type="checkbox"
              checked={done[i]}
              onChange={() => toggle(i)}
            />
            <span>
              <b>{when}</b> {what}
            </span>
          </label>
        </li>
      ))}
    </ul>
  );
}
