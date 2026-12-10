import type { Metadata } from "next";
import { Hangout } from "../components/Hangout";

// Not in the menu: shared by link with friends only.
export const metadata: Metadata = {
  title: "When are you free? · Ekaphat",
  description: "Pick the days and times you're free between 13 and 31 December 2026.",
  robots: { index: false, follow: false },
};

export default function HangoutPage() {
  return (
    <main className="page">
      <Hangout />
    </main>
  );
}
