import type { Metadata } from "next";
import { BeijingTrip } from "./BeijingTrip";

export const metadata: Metadata = {
  title: "ปักกิ่ง ก.พ. 2570 · Trip plans",
  description: "แพลนเที่ยวปักกิ่ง 5 วัน 4 คืน ช่วงมาฆบูชา: Universal กำแพงเมืองจีน และย่านกินเที่ยว เลือกไฟลต์กับโรงแรมแล้วดูราคาต่อคน",
};

export default function BeijingPage() {
  return <BeijingTrip />;
}
