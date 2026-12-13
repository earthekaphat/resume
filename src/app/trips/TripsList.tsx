import Image from "next/image";
import { T } from "../i18n";
import { ArrowIcon } from "../components/Icons";
import { TRIPS, TRIP_GROUPS, type TripStatus } from "../data/trips";

const EMPTY: Record<TripStatus, { en: string; th: string }> = {
  upcoming: { en: "No upcoming trips yet.", th: "ยังไม่มีทริปที่จะไป" },
  planning: { en: "Nothing in plan right now.", th: "ตอนนี้ยังไม่มีทริปที่กำลังวางแผน" },
  completed: { en: "No finished trips yet.", th: "ยังไม่มีทริปที่ไปมาแล้ว" },
};

export function TripsList({ status }: { status: TripStatus }) {
  const list = TRIPS.filter((t) => t.status === status);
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

      <nav className="trips-tabs" aria-label="Trip groups">
        {TRIP_GROUPS.map((g) => (
          <a key={g.status} href={g.href} className="trips-tab" aria-current={g.status === status ? "page" : undefined}>
            <T en={g.en} th={g.th} /> <span className="mono">{TRIPS.filter((t) => t.status === g.status).length}</span>
          </a>
        ))}
      </nav>

      <section className={`trips-group trips-group--${status}`}>
        {list.length ? (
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
        ) : (
          <p className="trips-empty muted">
            <T en={EMPTY[status].en} th={EMPTY[status].th} />
          </p>
        )}
      </section>

      {list.some((t) => t.cover) && (
        <p className="credit mono muted">
          Cover photos:{" "}
          {list
            .filter((t) => t.cover)
            .map((t, i) => (
              <span key={t.slug}>
                {i > 0 && ", "}
                <a href={t.cover!.creditHref} target="_blank" rel="noopener noreferrer">
                  {t.city} — {t.cover!.credit}
                </a>
              </span>
            ))}
        </p>
      )}
    </main>
  );
}
