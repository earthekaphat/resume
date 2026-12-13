import type { Metadata } from "next";
import { TripsList } from "../TripsList";

export const metadata: Metadata = {
  title: "Trips in plan · Ekaphat",
  description: "Day-by-day travel plans with maps, transport and places to eat.",
};

export default function PlanningTripsPage() {
  return <TripsList status="planning" />;
}
