import type { Metadata } from "next";
import { Hangout } from "../components/Hangout";

// Not in the menu: shared by link with friends only.
export const metadata: Metadata = {
  title: "Christmas gift swap · pick a day",
  description: "Pick the days and times you can make it to the year-end gift swap, 13–31 December 2026.",
  robots: { index: false, follow: false },
};

export default function XmasPage() {
  return (
    <main className="page">
      <Hangout />
    </main>
  );
}
