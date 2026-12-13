import type { Metadata } from "next";
import { TripsList } from "./TripsList";

export const metadata: Metadata = {
  title: "Trip plans · Ekaphat",
  description: "Day-by-day travel plans with maps, transport and places to eat.",
};

export default function TripsPage() {
  return <TripsList status="upcoming" />;
}
