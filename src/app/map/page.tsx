import type { Metadata } from "next";
import { T } from "../i18n";
import { MapTabs } from "../components/MapTabs";

export const metadata: Metadata = {
  title: "Studio · Ekaphat",
  description: "Make story-ready images: travel maps of countries and Thai provinces, a trip calendar and monthly photo dumps.",
};

export default function MapPage() {
  return (
    <main className="page">
      <header className="page-head">
        <p className="eyebrow mono">studio · make an image</p>
        <h1>
          <T en="Make something to share" th="ทำรูปไว้แชร์กัน" />
        </h1>
        <p className="muted">
          <T
            en="Travel maps, a trip calendar or a monthly photo dump. Pick a style, preview it and download. Everything stays on this device."
            th="แผนที่ที่เคยไป ปฏิทินทริป หรือ photo dump รายเดือน เลือกสไตล์ ดูตัวอย่าง แล้วดาวน์โหลดได้เลย ข้อมูลทั้งหมดเก็บอยู่ในเครื่องนี้"
          />
        </p>
      </header>
      <MapTabs />
    </main>
  );
}
