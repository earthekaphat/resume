import type { Metadata } from "next";
import { T } from "../i18n";
import Image from "next/image";
import { ArrowIcon } from "../components/Icons";
import { TRIPS, TRIP_GROUPS } from "../data/trips";

export const metadata: Metadata = {
  title: "Trip plans · Ekaphat",
  description: "Day-by-day travel plans with maps, transport and places to eat.",
};

export default function TripsPage() {
  return (
    <main className="page">
      <header className="page-head">
        <p className="eyebrow mono">travel · {TRIPS.length} plan{TRIPS.length === 1 ? "" : "s"}</p>
        <h1>
          <T en="Trip plans" th="แพลนเที่ยว" />
        </h1>
        <p className="muted">
          <T en="Day-by-day trip plans with maps, times, transport and places to eat. Made for phones." th="แพลนเที่ยวรายวัน มีแผนที่ เวลา การเดินทาง และร้านที่ต้องแวะ ออกแบบมาให้เปิดบนมือถือ" />
        </p>
      </header>

      {TRIP_GROUPS.map((g) => {
        const list = TRIPS.filter((t) => t.status === g.status);
        if (!list.length) return null;
        return (
          <section key={g.status} className={`trips-group trips-group--${g.status}`}>
            <h2 className="trips-group__title">
              <T en={g.en} th={g.th} /> <span className="mono">{list.length}</span>
            </h2>
            <ul className="trips">
            {list.map((t) => {
              const body = (
                <>
                  {t.cover && (
                    <span className="trip__cover">
                      <Image src={t.cover.src} alt={`${t.city} cover`} fill sizes="(max-width: 700px) 100vw, 50vw" />
                    </span>
                  )}
                  <span className="trip__body">
                    <span className="trip__meta mono">
                      {t.country} · {t.days} days
                    </span>
                    <span className="trip__city">{t.city}</span>
                    <span className="trip__dates mono">{t.dates}</span>
                    <span className="trip__summary">{t.summary}</span>
                    <span className="trip__tags">
                      {t.highlights.map((h) => (
                        <span key={h}>{h}</span>
                      ))}
                    </span>
                    {t.href ? (
                      <span className="tile__go">
                        Open plan <ArrowIcon />
                      </span>
                    ) : (
                      <span className="trip__soon mono">
                        <T en="Coming soon" th="เร็ว ๆ นี้" />
                      </span>
                    )}
                  </span>
                </>
              );
              return (
                <li key={t.slug}>
                  {t.href ? (
                    <a className="trip" href={t.href}>
                      {body}
                    </a>
                  ) : (
                    <div className={`trip trip--upcoming trip--${t.slug}`}>{body}</div>
                  )}
                  {t.sheet && (
                    <a className="trip__sheet mono" href={t.sheet} target="_blank" rel="noopener noreferrer">
                      Google Sheet ↗
                    </a>
                  )}
                </li>
              );
            })}
            </ul>
          </section>
        );
      })}

      <p className="credit mono muted">
        Cover photos:{" "}
        {TRIPS.filter((t) => t.cover).map((t, i) => (
          <span key={t.slug}>
            {i > 0 && ", "}
            <a href={t.cover!.creditHref} target="_blank" rel="noopener noreferrer">
              {t.city} — {t.cover!.credit}
            </a>
          </span>
        ))}
      </p>
    </main>
  );
}
