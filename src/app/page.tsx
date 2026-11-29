import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "./components/Icons";
import { TRIPS } from "./data/trips";
import { T } from "./i18n";

export default function Home() {
  const ready = TRIPS.filter((t) => t.href).map((t) => t.city);
  const soon = TRIPS.filter((t) => !t.href).map((t) => t.city);

  return (
    <main className="page">
      <header className="page-head hub-head">
        <p className="eyebrow mono">
          <span className="pulse" aria-hidden /> earth.ekp
        </p>
        <h1>
          <T en="What do you want to do today?" th="วันนี้อยากทำอะไรดี?" />
        </h1>
        <p className="muted">
          <T en="Pick one: my resume, an image studio, a random picker, trip plans, or party games." th="เลือกได้เลย มีเรซูเม่ สตูดิโอทำรูป เครื่องมือสุ่ม แพลนเที่ยว และเกมปาร์ตี้" />
        </p>
      </header>

      <section className="tiles hub" aria-label="Pages">
        <Link href="/resume" className="tile tile--resume">
          <span className="tile__kicker mono">resume</span>
          <h2>Ekaphat Seamthong</h2>
          <p>
            <T en="QA Engineer at Fastwork · experience, skills and how to reach me" th="QA Engineer ที่ Fastwork · ประสบการณ์ ทักษะ และช่องทางติดต่อ" />
          </p>
          <span className="tile__avatar" aria-hidden>
            <Image src="/earth-profile-2026.jpg" alt="" width={84} height={126} />
          </span>
          <span className="tile__go">
            <T en="Open" th="เปิด" /> <ArrowIcon />
          </span>
        </Link>

        <Link href="/game" className="tile tile--game">
          <span className="tile__kicker mono">game · 2–10 players</span>
          <h2>
            <T en="Find the Loser" th="เกมหาคนแพ้" />
          </h2>
          <p>
            <T en="Quick two-player duels plus party games for the whole group: What am I? and Head Rush. All on one phone." th="เกมดวลสองคน และเกมปาร์ตี้เล่นกันทั้งแก๊ง: บนหัวฉันคืออะไร? และทายไวบนหัว เล่นด้วยมือถือเครื่องเดียว" />
          </p>
          <span className="tile__digits mono" aria-hidden>
            {[3, "?", 7].map((d, i) => (
              <i key={i}>{d}</i>
            ))}
          </span>
          <span className="tile__go">
            <T en="Play" th="เล่น" /> <ArrowIcon />
          </span>
        </Link>

        <Link href="/map" className="tile tile--map">
          <span className="tile__kicker mono">studio · new</span>
          <h2>
            <T en="Image studio" th="สตูดิโอทำรูป" />
          </h2>
          <p>
            <T en="Make story-ready images: travel maps, a trip calendar and monthly photo dumps, in lots of styles." th="ทำรูปไว้ลงสตอรี่: แผนที่ที่เคยไป ปฏิทินทริป และ photo dump รายเดือน มีหลายสไตล์ให้เลือก" />
          </p>
          <span className="tile__globe" aria-hidden>
            <i />
            <i />
            <i />
          </span>
          <span className="tile__go">
            <T en="Open" th="เปิด" /> <ArrowIcon />
          </span>
        </Link>

        <Link href="/random" className="tile tile--random">
          <span className="tile__kicker mono">tool</span>
          <h2>
            <T en="Random picker" th="สุ่มให้เลือก" />
          </h2>
          <p>
            <T en="Add up to 10 choices, shuffle the cards and flip one." th="ใส่ตัวเลือกได้ถึง 10 อัน สับไพ่แล้วพลิกขึ้นมาหนึ่งใบ" />
          </p>
          <span className="tile__deck" aria-hidden>
            <i />
            <i />
            <i />
          </span>
          <span className="tile__go">
            <T en="Open" th="เปิด" /> <ArrowIcon />
          </span>
        </Link>

        <Link href="/trips" className="tile tile--trips">
          <span className="tile__kicker mono">travel</span>
          <h2>
            <T en="Trip plans" th="แพลนเที่ยว" />
          </h2>
          <p>
            <T
              en={`Ready: ${ready.join(", ") || "none yet"}.${soon.length ? ` Coming soon: ${soon.join(", ")}.` : ""}`}
              th={`พร้อมแล้ว: ${ready.join(", ") || "ยังไม่มี"}${soon.length ? ` · เร็ว ๆ นี้: ${soon.join(", ")}` : ""}`}
            />
          </p>
          <span className="tile__stamp mono" aria-hidden>
            {ready[0]?.toUpperCase()}
          </span>
          <span className="tile__go">
            <T en="Open" th="เปิด" /> <ArrowIcon />
          </span>
        </Link>
      </section>
    </main>
  );
}
