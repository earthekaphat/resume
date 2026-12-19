"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import type { Map as MLMap, Marker, Popup, LngLatBoundsLike, StyleSpecification } from "maplibre-gl";
import { useEffect, useRef, useState } from "react";
import s from "./beijing.module.css";
import { AREAS, FAR, HOTELS, METRO, type HotelKey } from "./data";

// Free vector tiles, no key needed: https://openfreemap.org
const STYLE = "https://tiles.openfreemap.org/styles/liberty";

const CITY: LngLatBoundsLike = [
  [116.378, 39.84],
  [116.5, 39.995],
];
// The Sanlitun hotels and their subway stations. JI (Sanyuanqiao) and JianGuo (Wangfujing) show under "ในเมือง".
const STAY: LngLatBoundsLike = [
  [116.4375, 39.9185],
  [116.4600, 39.9375],
];
const WIDE: LngLatBoundsLike = [
  [116.25, 39.49],
  [116.72, 40.45],
];

const esc = (t: string) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

const BED =
  '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M3 6a1 1 0 0 1 2 0v7h6V9a1 1 0 0 1 1-1h6a4 4 0 0 1 4 4v6a1 1 0 0 1-2 0v-2H5v2a1 1 0 0 1-2 0V6Zm4.5 1.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z"/></svg>';
const PLANE =
  '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5Z"/></svg>';

// Show street and place names in English with the Chinese name under it, like the big map apps do.
function bilingual(style: StyleSpecification) {
  for (const layer of style.layers) {
    if (layer.type !== "symbol" || !layer.layout?.["text-field"]) continue;
    const id = layer.id;
    if (id.startsWith("highway-name") || id.includes("waterway")) {
      layer.layout["text-field"] = ["coalesce", ["get", "name:en"], ["get", "name_en"], ["get", "name"]];
    } else if (id.startsWith("poi") || id.startsWith("label") || id.startsWith("water_name") || id === "airport") {
      layer.layout["text-field"] = [
        "case",
        ["has", "name:en"],
        ["format", ["get", "name:en"], {}, "\n", {}, ["get", "name"], { "font-scale": 0.85 }],
        ["get", "name"],
      ];
    }
    // Fewer small shop icons so our pins stand out.
    if (id === "poi_r1") layer.layout.visibility = "none";
  }
  return style;
}

export type MapFocus = { n?: number; hotel?: HotelKey; at: number } | null;
type View = "stay" | "city" | "wide";
const BOUNDS: Record<View, LngLatBoundsLike> = { stay: STAY, city: CITY, wide: WIDE };
const TIER = { a: s.mTierA, b: s.mTierB, cut: s.mTierCut };

export function TripMap({ selected, focus }: { selected: HotelKey; focus: MapFocus }) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<MLMap | null>(null);
  const hotelEls = useRef<Partial<Record<HotelKey, HTMLElement>>>({});
  const hotelMarkers = useRef<Partial<Record<HotelKey, Marker>>>({});
  const spotMarkers = useRef<Record<number, Marker>>({});
  const allMarkers = useRef<Marker[]>([]);
  const [failed, setFailed] = useState(false);
  const [view, setView] = useState<View>("stay");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let dead = false;
    let m: MLMap | undefined;
    (async () => {
      try {
        const ml = (await import("maplibre-gl")).default;
        const style = bilingual(await (await fetch(STYLE)).json());
        if (dead || !box.current) return;
        m = new ml.Map({
          container: box.current,
          style,
          bounds: STAY,
          fitBoundsOptions: { padding: 24 },
          cooperativeGestures: true,
          attributionControl: { compact: true },
          dragRotate: false,
          pitchWithRotate: false,
          locale: {
            "CooperativeGesturesHandler.WindowsHelpText": "กด Ctrl ค้างแล้วเลื่อนลูกกลิ้งเพื่อซูม",
            "CooperativeGesturesHandler.MacHelpText": "กด ⌘ ค้างแล้วเลื่อนเพื่อซูม",
            "CooperativeGesturesHandler.MobileHelpText": "ใช้สองนิ้วเพื่อเลื่อนหรือซูมแผนที่",
            "NavigationControl.ZoomIn": "ซูมเข้า",
            "NavigationControl.ZoomOut": "ซูมออก",
            "FullscreenControl.Enter": "เต็มจอ",
            "FullscreenControl.Exit": "ออกจากเต็มจอ",
          },
        });
        m.touchZoomRotate.disableRotation();
        m.addControl(new ml.NavigationControl({ showCompass: false }), "top-right");
        m.addControl(new ml.FullscreenControl(), "top-right");
        map.current = m;

        const keep = (mk: Marker) => (allMarkers.current.push(mk), mk);
        const popup = (html: string): Popup => new ml.Popup({ offset: 26, maxWidth: "260px", closeButton: true }).setHTML(html);

        for (const a of AREAS) {
          const el = document.createElement("button");
          el.type = "button";
          el.className = s.mPhoto;
          el.setAttribute("aria-label", a.name);
          el.innerHTML = `<img src="${a.photo.src}" alt=""><i>${a.n}</i><span class="${s.mLabel}"><b>${esc(a.name)}</b><small>${esc(a.pinyin)}</small></span>`;
          const mk = keep(new ml.Marker({ element: el, anchor: "center" }))
            .setLngLat(a.lngLat)
            .setPopup(
              popup(
                `<div class="${s.pop}"><img src="${a.photo.src}" alt=""><b>${a.n} · ${esc(a.name)}</b><small>${esc(a.pinyin)}</small><p>${esc(a.about)}</p>${a.eat ? `<p class="${s.popEat}">กิน: ${esc(a.eat)}</p>` : ""}</div>`,
              ),
            )
            .addTo(m);
          spotMarkers.current[a.n] = mk;
        }

        for (const f of FAR) {
          const el = document.createElement("button");
          el.type = "button";
          el.className = f.photo ? s.mPhoto : s.mAir;
          el.setAttribute("aria-label", f.name);
          el.innerHTML = `${f.photo ? `<img src="${f.photo}" alt="">` : PLANE}<span class="${s.mLabel}"><b>${esc(f.name)}</b><small>${esc(f.pinyin)}</small></span>`;
          keep(new ml.Marker({ element: el, anchor: "center" }))
            .setLngLat(f.lngLat)
            .setPopup(popup(`<div class="${s.pop}">${f.photo ? `<img src="${f.photo}" alt="">` : ""}<b>${esc(f.name)}</b><small>${esc(f.pinyin)}</small></div>`))
            .addTo(m);
        }

        for (const st of METRO) {
          const el = document.createElement("button");
          el.type = "button";
          el.className = s.mMetro;
          el.setAttribute("aria-label", `สถานี ${st.name} ${st.lines}`);
          el.innerHTML = `M<span class="${s.mLabel}"><b>${esc(st.name)}</b><small>${esc(st.zh)} · ${esc(st.lines)}</small></span>`;
          keep(new ml.Marker({ element: el, anchor: "center" }))
            .setLngLat(st.lngLat)
            .setPopup(popup(`<div class="${s.pop}"><b>สถานี ${esc(st.name)}</b><small>${esc(st.zh)}</small><p>${esc(st.lines)}</p></div>`))
            .addTo(m);
        }

        for (const k of Object.keys(HOTELS) as HotelKey[]) {
          const h = HOTELS[k];
          const el = document.createElement("button");
          el.type = "button";
          el.className = `${s.mHotel} ${TIER[h.group]}`;
          el.setAttribute("aria-label", h.name);
          el.innerHTML = `${BED}<span class="${s.mLabel}"><b>${esc(h.name)}</b><small>${esc(h.tag)}</small></span>`;
          hotelMarkers.current[k] = keep(new ml.Marker({ element: el, anchor: "center" }))
            .setLngLat(h.lngLat)
            .setPopup(popup(`<div class="${s.pop}"><b>${esc(h.name)}</b><small>★ ${esc(h.rating)} · ${esc(h.tag)}</small><p>${esc(h.area)}</p></div>`))
            .addTo(m);
          hotelEls.current[k] = el;
        }

        setReady(true);

        // Names only once there is room for them.
        const zoomLabels = () => box.current?.classList.toggle(s.mapZoomed, m!.getZoom() >= 12.4);
        m.on("zoom", zoomLabels);
        m.on("load", () => {
          zoomLabels();
          // Start with the credit line folded into its (i) button so it does not cover the map.
          box.current?.querySelector(".maplibregl-ctrl-attrib")?.classList.remove("maplibregl-compact-show");
        });
        m.on("error", (e) => {
          if (String(e.error?.message || "").includes("style")) setFailed(true);
        });
      } catch {
        if (!dead) setFailed(true);
      }
    })();
    return () => {
      dead = true;
      m?.remove();
      map.current = null;
    };
  }, []);

  // Highlight the hotel picked above.
  useEffect(() => {
    if (!ready) return;
    for (const [k, el] of Object.entries(hotelEls.current)) el?.classList.toggle(s.mHotelOn, k === selected);
  }, [ready, selected]);

  // A tap on a numbered card below flies the map to that place.
  useEffect(() => {
    const m = map.current;
    if (!focus || !m) return;
    const mk = focus.hotel ? hotelMarkers.current[focus.hotel] : focus.n ? spotMarkers.current[focus.n] : undefined;
    if (!mk) return;
    for (const other of allMarkers.current) if (other !== mk && other.getPopup()?.isOpen()) other.togglePopup();
    box.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    // Put the pin low in the frame so its card opens above it.
    m.flyTo({ center: mk.getLngLat(), zoom: focus.hotel ? 15.2 : 14.5, duration: 900, offset: [0, Math.min(150, m.getContainer().clientHeight * 0.3)] });
    m.once("moveend", () => {
      if (!mk.getPopup()?.isOpen()) mk.togglePopup();
    });
  }, [focus]);

  const fit = (v: View) => {
    setView(v);
    for (const mk of allMarkers.current) if (mk.getPopup()?.isOpen()) mk.togglePopup();
    map.current?.fitBounds(BOUNDS[v], { padding: 30, duration: 800 });
  };

  return (
    <div className={s.mapWrap}>
      <div className={s.seg} role="radiogroup" aria-label="มุมมองแผนที่">
        <label>
          <input type="radio" name="map-view" checked={view === "stay"} onChange={() => fit("stay")} />
          โรงแรม + สถานี
        </label>
        <label>
          <input type="radio" name="map-view" checked={view === "city"} onChange={() => fit("city")} />
          ในเมือง
        </label>
        <label>
          <input type="radio" name="map-view" checked={view === "wide"} onChange={() => fit("wide")} />
          รวมกำแพงเมืองจีน · Universal · สนามบิน
        </label>
      </div>
      <div className={s.map} ref={box} role="region" aria-label="แผนที่ปักกิ่ง ใช้สองนิ้วเพื่อเลื่อนบนมือถือ">
        {failed && <p className={s.mapFail}>โหลดแผนที่ไม่ได้ ลองรีเฟรชหน้าอีกครั้ง</p>}
      </div>
    </div>
  );
}
