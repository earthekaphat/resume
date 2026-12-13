import type { Metadata } from "next";
import { IndiaAlmatyTrip } from "./IndiaAlmatyTrip";

export const metadata: Metadata = {
  title: "ทัชมาฮาล + อัลมาตี ก.ค. 2570 · Trip plans",
  description: "แวะทัชมาฮาลระหว่างต่อเครื่องที่เดลี แล้วเที่ยวภูเขากับทะเลสาบรอบอัลมาตี เลือกไฟลต์แล้วดูราคาต่อคน",
};

export default function IndiaAlmatyPage() {
  return <IndiaAlmatyTrip />;
}
