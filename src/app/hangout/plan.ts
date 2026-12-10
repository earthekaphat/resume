// Shared by the hangout page and its API: which days and time slots people can pick.

export const SLOTS = [
  { id: "pm", en: "Afternoon–evening", th: "บ่าย–เย็น", icon: "☀️" },
  { id: "night", en: "Night", th: "กลางคืน", icon: "🌙" },
] as const;
export type SlotId = (typeof SLOTS)[number]["id"];

// 13–31 December 2026.
export const YEAR = 2026;
export const MONTH = 11; // December, 0-based
export const FIRST_DAY = 13;
export const LAST_DAY = 31;
export const DAYS = Array.from({ length: LAST_DAY - FIRST_DAY + 1 }, (_, i) => FIRST_DAY + i);

export const slotKey = (day: number, slot: SlotId) => `${day}-${slot}`;
export const ALL_KEYS = new Set(DAYS.flatMap((d) => SLOTS.map((s) => slotKey(d, s.id))));

export type Person = { id: string; name: string; slots: string[]; at: number };

export const MAX_NAME = 30;
export const MAX_PEOPLE = 80;
