"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { DAYS, MAX_NAME, MONTH, SLOTS, slotKey, YEAR, type Person, type SlotId } from "../hangout/plan";
import { useLang } from "../i18n";

const ME = "earth-hangout-me"; // this device's person id
const TAG: Record<number, { icon: string; en: string; th: string }> = {
  24: { icon: "🎄", en: "Xmas Eve", th: "คืนคริสต์มาส" },
  25: { icon: "🎅", en: "Christmas", th: "คริสต์มาส" },
  31: { icon: "🎆", en: "NYE", th: "ส่งท้ายปี" },
};

function newId() {
  const b = new Uint8Array(10);
  crypto.getRandomValues(b);
  return [...b].map((x) => x.toString(36).padStart(2, "0")).join("").slice(0, 16);
}

type View = "fill" | "summary";
type Status = { kind: "idle" | "saving" | "saved" | "error"; msg?: string };

export function Hangout() {
  const { t, lang } = useLang();
  const [people, setPeople] = useState<Person[] | null>(null);
  const [loadErr, setLoadErr] = useState<string | null>(null);
  const [view, setView] = useState<View>("fill");
  const [me, setMe] = useState("");
  const [name, setName] = useState("");
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [dirty, setDirty] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [focus, setFocus] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const r = await fetch("/api/hangout", { cache: "no-store" });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || String(r.status));
      setPeople(j.people);
      setLoadErr(null);
      return j.people as Person[];
    } catch (e) {
      setLoadErr(e instanceof Error ? e.message : "failed");
      return null;
    }
  }, []);

  // First load: who am I on this device, and is my entry already saved?
  useEffect(() => {
    let alive = true;
    const id = window.setTimeout(async () => {
      let mine = "";
      try {
        mine = localStorage.getItem(ME) || "";
      } catch {}
      if (!mine) {
        mine = newId();
        try {
          localStorage.setItem(ME, mine);
        } catch {}
      }
      if (!alive) return;
      setMe(mine);
      const list = await load();
      const p = list?.find((x) => x.id === mine);
      if (alive && p) {
        setName(p.name);
        setPicked(new Set(p.slots));
        setView("summary");
      }
    }, 0);
    return () => {
      alive = false;
      clearTimeout(id);
    };
  }, [load]);

  // Keep the summary fresh while it's open.
  useEffect(() => {
    if (view !== "summary") return;
    const id = window.setInterval(load, 20000);
    return () => clearInterval(id);
  }, [view, load]);

  const fmt = useMemo(() => {
    const wd = new Intl.DateTimeFormat(lang, { weekday: "short" });
    const long = new Intl.DateTimeFormat(lang, { weekday: "short", day: "numeric", month: "short" });
    return { wd: (d: number) => wd.format(new Date(YEAR, MONTH, d)), long: (d: number) => long.format(new Date(YEAR, MONTH, d)) };
  }, [lang]);
  const weekdays = useMemo(() => Array.from({ length: 7 }, (_, i) => new Intl.DateTimeFormat(lang, { weekday: "narrow" }).format(new Date(2024, 0, 7 + i))), [lang]);
  const lead = new Date(YEAR, MONTH, DAYS[0]).getDay();

  function toggle(k: string) {
    setPicked((s) => {
      const n = new Set(s);
      if (n.has(k)) n.delete(k);
      else n.add(k);
      return n;
    });
    setDirty(true);
  }

  function toggleDay(d: number) {
    const keys = SLOTS.map((s) => slotKey(d, s.id));
    const allOn = keys.every((k) => picked.has(k));
    setPicked((s) => {
      const n = new Set(s);
      keys.forEach((k) => (allOn ? n.delete(k) : n.add(k)));
      return n;
    });
    setDirty(true);
  }

  function quick(kind: "nights" | "weekends" | "clear") {
    setPicked((s) => {
      const n = new Set(kind === "clear" ? [] : s);
      if (kind === "nights") DAYS.forEach((d) => n.add(slotKey(d, "night")));
      if (kind === "weekends")
        DAYS.forEach((d) => {
          const w = new Date(YEAR, MONTH, d).getDay();
          if (w === 0 || w === 6) SLOTS.forEach((sl) => n.add(slotKey(d, sl.id)));
        });
      return n;
    });
    setDirty(true);
  }

  // Edit someone's entry (e.g. yours from another phone): this device takes over that id.
  function editAs(p: Person) {
    setMe(p.id);
    try {
      localStorage.setItem(ME, p.id);
    } catch {}
    setName(p.name);
    setPicked(new Set(p.slots));
    setDirty(false);
    setView("fill");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function save() {
    const n = name.trim();
    if (!n) {
      setStatus({ kind: "error", msg: t("Type your name first.", "ใส่ชื่อก่อนนะ") });
      document.getElementById("hangout-name")?.focus();
      return;
    }
    setStatus({ kind: "saving" });
    try {
      const r = await fetch("/api/hangout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: me, name: n, slots: [...picked] }),
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || String(r.status));
      setDirty(false);
      setStatus({ kind: "saved" });
      await load();
      setView("summary");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      const m = e instanceof Error ? e.message : "";
      setStatus({
        kind: "error",
        msg: m === "not-configured" ? t("The shared storage isn’t set up yet.", "ยังไม่ได้ตั้งค่าที่เก็บข้อมูล") : t("Couldn’t save. Try again.", "บันทึกไม่สำเร็จ ลองอีกครั้ง"),
      });
    }
  }

  async function removeMe() {
    if (!window.confirm(t("Remove your entry?", "ลบข้อมูลของคุณออกไหม?"))) return;
    await fetch(`/api/hangout?id=${me}`, { method: "DELETE" }).catch(() => {});
    setPicked(new Set());
    setDirty(false);
    await load();
  }

  /* ---------- summary numbers ---------- */
  const list = useMemo(() => people ?? [], [people]);
  const total = list.length;
  const counts = useMemo(() => {
    const m = new Map<string, Person[]>();
    for (const p of list) for (const k of p.slots) m.set(k, [...(m.get(k) ?? []), p]);
    return m;
  }, [list]);
  const max = Math.max(1, ...[...counts.values()].map((v) => v.length));
  const ranking = useMemo(
    () =>
      DAYS.flatMap((d) => SLOTS.map((s) => ({ d, s, k: slotKey(d, s.id), who: counts.get(slotKey(d, s.id)) ?? [] })))
        .filter((x) => x.who.length > 0)
        .sort((a, b) => b.who.length - a.who.length || a.d - b.d)
        .slice(0, 5),
    [counts],
  );
  const mine = list.find((p) => p.id === me);

  const slotLabel = (id: SlotId) => {
    const s = SLOTS.find((x) => x.id === id)!;
    return `${s.icon} ${t(s.en, s.th)}`;
  };

  /* ---------- calendar ---------- */
  const calendar = (mode: View) => (
    <div className={`hx-cal is-${mode}`} role="grid" aria-label={t("December 2026", "ธันวาคม 2026")}>
      {weekdays.map((w, i) => (
        <span key={`w${i}`} className="hx-cal__dow" role="columnheader">
          {w}
        </span>
      ))}
      {Array.from({ length: lead }, (_, i) => (
        <span key={`e${i}`} />
      ))}
      {DAYS.map((d) => {
        const tag = TAG[d];
        const dayOn = SLOTS.every((s) => picked.has(slotKey(d, s.id)));
        return (
          <div key={d} className={`hx-day${tag ? " is-special" : ""}`} role="gridcell">
            {mode === "fill" ? (
              <button type="button" className={`hx-day__num${dayOn ? " is-on" : ""}`} onClick={() => toggleDay(d)} aria-label={t(`Free all day on ${fmt.long(d)}`, `ว่างทั้งวัน ${fmt.long(d)}`)}>
                {d}
                {tag && <i aria-hidden>{tag.icon}</i>}
              </button>
            ) : (
              <span className="hx-day__num">
                {d}
                {tag && <i aria-hidden>{tag.icon}</i>}
              </span>
            )}
            {SLOTS.map((s) => {
              const k = slotKey(d, s.id);
              if (mode === "fill") {
                const on = picked.has(k);
                return (
                  <button key={k} type="button" className={`hx-slot${on ? " is-on" : ""}`} aria-pressed={on} onClick={() => toggle(k)} aria-label={`${fmt.long(d)} ${t(s.en, s.th)}`}>
                    {s.icon}
                  </button>
                );
              }
              const n = counts.get(k)?.length ?? 0;
              return (
                <button
                  key={k}
                  type="button"
                  className={`hx-heat${focus === k ? " is-focus" : ""}${n === max && n > 0 ? " is-top" : ""}`}
                  style={{ "--a": n / max } as React.CSSProperties}
                  onClick={() => setFocus(focus === k ? null : k)}
                  aria-label={t(`${fmt.long(d)} ${s.en}: ${n} free`, `${fmt.long(d)} ${s.th}: ว่าง ${n} คน`)}
                >
                  <span aria-hidden>{s.icon}</span>
                  <b>{n || ""}</b>
                </button>
              );
            })}
          </div>
        );
      })}
    </div>
  );

  const detail = (k: string) => {
    const [d, sid] = k.split("-");
    const free = counts.get(k) ?? [];
    const busy = list.filter((p) => !free.includes(p));
    return (
      <div className="hx-detail">
        <p className="hx-detail__title">
          {fmt.long(Number(d))} · {slotLabel(sid as SlotId)}
        </p>
        <p>
          <span className="hx-ok">{t(`Free (${free.length})`, `ว่าง (${free.length})`)}</span> {free.map((p) => p.name).join(", ") || "—"}
        </p>
        {busy.length > 0 && (
          <p className="muted">
            {t(`Not free (${busy.length})`, `ไม่ว่าง (${busy.length})`)}: {busy.map((p) => p.name).join(", ")}
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="hx">
      <header className="page-head hx-head">
        <p className="eyebrow mono">🎁 {t("year-end gift swap · 13–31 Dec 2026", "จับฉลากปลายปี · 13–31 ธ.ค. 2026")}</p>
        <h1>{t("Pick a day for our Christmas gift swap", "หาวันไปจับฉลากคริสต์มาส")}</h1>
        <p className="muted">
          {t("Put your name, tap every slot you’re free and save. The summary shows which day and time works for the most people. You can come back and change it any time.", "ใส่ชื่อ แตะทุกช่องที่ว่าง แล้วกดบันทึก ดูสรุปได้ว่าวันไหนเวลาไหนคนว่างเยอะที่สุด กลับมาแก้ได้ตลอด")}
        </p>
        <span className="hx-deco" aria-hidden>
          🎄 🎁 ✨ 🎅
        </span>
      </header>

      <div className="maptabs__bar hx-tabs" role="tablist">
        <button type="button" role="tab" aria-selected={view === "fill"} className={view === "fill" ? "is-on" : undefined} onClick={() => setView("fill")}>
          ✍️ {mine ? t("Edit mine", "แก้ของฉัน") : t("Add mine", "กรอกของฉัน")}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={view === "summary"}
          className={view === "summary" ? "is-on" : undefined}
          onClick={() => {
            setView("summary");
            load();
          }}
        >
          📊 {t(`Summary (${total})`, `สรุป (${total} คน)`)}
        </button>
      </div>

      {loadErr && (
        <p className="hx-err">
          {loadErr === "not-configured" ? t("The shared storage isn’t set up yet, so nothing can be saved.", "ยังไม่ได้ตั้งค่าที่เก็บข้อมูล ตอนนี้ยังบันทึกไม่ได้") : t("Couldn’t load the latest answers.", "โหลดข้อมูลล่าสุดไม่ได้")}
        </p>
      )}

      {mine && (
        <div className="hx-me">
          <span>
            {t("You’re in as", "คุณกรอกไว้ในชื่อ")} <b>{mine.name}</b> · {t(`${mine.slots.length} slots`, `${mine.slots.length} ช่อง`)}
          </span>
          {view === "summary" && (
            <button type="button" className="btn btn--ghost" onClick={() => setView("fill")}>
              ✏️ {t("Change my days", "แก้วันว่างของฉัน")}
            </button>
          )}
        </div>
      )}

      {view === "fill" ? (
        <div className="tmap__card hx-card">
          <label className="hx-name">
            <span className="mono muted">{t("Your name", "ชื่อของคุณ")}</span>
            <input
              id="hangout-name"
              value={name}
              maxLength={MAX_NAME}
              placeholder={t("e.g. Earth", "เช่น เอิร์ธ")}
              autoComplete="nickname"
              onChange={(e) => {
                setName(e.target.value);
                setDirty(true);
              }}
            />
          </label>
          {list.length > 0 && !mine && (
            <div className="hx-already">
              <span className="muted">{t("Already filled in (maybe on another phone)? Tap your name to edit it:", "เคยกรอกแล้ว (หรือกรอกจากเครื่องอื่น)? แตะชื่อตัวเองเพื่อแก้ไข:")}</span>
              <div>
                {list.map((p) => (
                  <button key={p.id} type="button" className="hx-chip" onClick={() => editAs(p)}>
                    {p.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="hx-legend">
            {SLOTS.map((s) => (
              <span key={s.id}>
                {s.icon} {t(s.en, s.th)}
              </span>
            ))}
            <span className="muted">{t("Tap a date for both", "แตะวันที่ = ว่างทั้งวัน")}</span>
          </div>
          <div className="hx-quick">
            <button type="button" className="btn btn--ghost" onClick={() => quick("nights")}>
              🌙 {t("Every night", "ว่างทุกคืน")}
            </button>
            <button type="button" className="btn btn--ghost" onClick={() => quick("weekends")}>
              🗓️ {t("All weekends", "ว่างเสาร์–อาทิตย์")}
            </button>
            <button type="button" className="btn btn--text" onClick={() => quick("clear")}>
              {t("Clear", "ล้าง")}
            </button>
          </div>

          {calendar("fill")}

          <div className="hx-savebar">
            <span className="mono muted">
              {status.kind === "error" ? <span className="hx-errtxt">{status.msg}</span> : t(`${picked.size} slots picked`, `เลือก ${picked.size} ช่อง`)}
            </span>
            <button type="button" className="btn btn--primary" onClick={save} disabled={status.kind === "saving" || (!dirty && !!mine)}>
              {status.kind === "saving" ? t("Saving…", "กำลังบันทึก…") : mine && !dirty ? t("Saved ✓", "บันทึกแล้ว ✓") : t("Save", "บันทึก")}
            </button>
          </div>
          {mine && (
            <button type="button" className="btn btn--text hx-remove" onClick={removeMe}>
              {t("Remove my entry", "ลบข้อมูลของฉัน")}
            </button>
          )}
        </div>
      ) : (
        <div className="hx-summary">
          {people === null && !loadErr ? (
            <p className="muted">{t("Loading…", "กำลังโหลด…")}</p>
          ) : total === 0 ? (
            <div className="tmap__card hx-card hx-empty">
              <p>{t("No one has answered yet. Be the first!", "ยังไม่มีใครกรอกเลย เป็นคนแรกสิ!")}</p>
              <button type="button" className="btn btn--primary" onClick={() => setView("fill")}>
                ✍️ {t("Add mine", "กรอกของฉัน")}
              </button>
            </div>
          ) : (
            <>
              <div className="tmap__card hx-card">
                <p className="mono muted hx-sec">{t("Best picks", "ช่วงที่คนว่างเยอะสุด")}</p>
                <ol className="hx-rank">
                  {ranking.map((r, i) => (
                    <li key={r.k} className={r.who.length === ranking[0].who.length ? "is-best" : undefined}>
                      <span className="hx-rank__no">{r.who.length === ranking[0].who.length ? "🏆" : i + 1}</span>
                      <div>
                        <b>
                          {fmt.long(r.d)} · {slotLabel(r.s.id)}
                        </b>
                        <span className="muted">{r.who.map((p) => p.name).join(", ")}</span>
                      </div>
                      <span className="hx-rank__n mono">
                        {r.who.length}/{total}
                      </span>
                      <i className="hx-rank__bar" style={{ width: `${(r.who.length / total) * 100}%` }} aria-hidden />
                    </li>
                  ))}
                </ol>
              </div>

              <div className="tmap__card hx-card">
                <p className="mono muted hx-sec">{t("Who’s free when · tap a slot", "ใครว่างช่วงไหน · แตะช่องเพื่อดูชื่อ")}</p>
                {calendar("summary")}
                {focus ? detail(focus) : <p className="muted hx-hint">{t("Darker = more people free.", "สีเข้ม = คนว่างเยอะ")}</p>}
              </div>

              <div className="tmap__card hx-card">
                <p className="mono muted hx-sec">{t(`Answered (${total})`, `กรอกแล้ว (${total} คน)`)}</p>
                <ul className="hx-people">
                  {list.map((p) => (
                    <li key={p.id} className={p.id === me ? "is-me" : undefined}>
                      <b>{p.name}</b>
                      <span className="mono muted">{t(`${p.slots.length} slots`, `${p.slots.length} ช่อง`)}</span>
                      <button type="button" className="btn btn--text" onClick={() => editAs(p)}>
                        {p.id === me ? t("Edit", "แก้ไข") : t("That’s me, edit", "นี่ฉัน แก้ไข")}
                      </button>
                    </li>
                  ))}
                </ul>
                <button type="button" className="btn btn--text" onClick={load}>
                  ↻ {t("Refresh", "รีเฟรช")}
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
