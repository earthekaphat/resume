import { NextResponse } from "next/server";
import { ALL_KEYS, MAX_NAME, MAX_PEOPLE, type Person } from "../../hangout/plan";

// Everyone's free slots live in one Redis hash (Upstash, connected through Vercel).
// Without the store's env vars, local dev falls back to memory so the page can be tried.
const KEY = "hangout:2026-12";
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const memory = new Map<string, string>();

export const dynamic = "force-dynamic";

async function redis(cmd: (string | number)[]) {
  const r = await fetch(URL_ as string, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmd),
    cache: "no-store",
  });
  if (!r.ok) throw new Error(`store ${r.status}`);
  return (await r.json()).result;
}

function ready() {
  return !!(URL_ && TOKEN) || process.env.NODE_ENV !== "production";
}

async function all(): Promise<Person[]> {
  let raw: string[] = [];
  if (URL_ && TOKEN) raw = (await redis(["HGETALL", KEY])) ?? [];
  else for (const [k, v] of memory) raw.push(k, v);
  const out: Person[] = [];
  for (let i = 1; i < raw.length; i += 2) {
    try {
      out.push(JSON.parse(raw[i]));
    } catch {}
  }
  return out.sort((a, b) => a.at - b.at);
}

async function put(p: Person) {
  if (URL_ && TOKEN) await redis(["HSET", KEY, p.id, JSON.stringify(p)]);
  else memory.set(p.id, JSON.stringify(p));
}

async function remove(id: string) {
  if (URL_ && TOKEN) await redis(["HDEL", KEY, id]);
  else memory.delete(id);
}

const ID = /^[a-z0-9]{8,32}$/;

export async function GET() {
  if (!ready()) return NextResponse.json({ error: "not-configured" }, { status: 503 });
  try {
    return NextResponse.json({ people: await all() }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return NextResponse.json({ error: "store-failed" }, { status: 502 });
  }
}

export async function POST(req: Request) {
  if (!ready()) return NextResponse.json({ error: "not-configured" }, { status: 503 });
  let body: { id?: unknown; name?: unknown; slots?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad-json" }, { status: 400 });
  }
  const id = String(body.id ?? "");
  const name = String(body.name ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_NAME);
  const slots = Array.isArray(body.slots) ? [...new Set(body.slots.map(String).filter((s) => ALL_KEYS.has(s)))] : null;
  if (!ID.test(id) || !name || !slots) return NextResponse.json({ error: "invalid" }, { status: 400 });
  try {
    const people = await all();
    if (!people.some((p) => p.id === id) && people.length >= MAX_PEOPLE) return NextResponse.json({ error: "full" }, { status: 409 });
    const person: Person = { id, name, slots, at: Date.now() };
    await put(person);
    return NextResponse.json({ person });
  } catch {
    return NextResponse.json({ error: "store-failed" }, { status: 502 });
  }
}

export async function DELETE(req: Request) {
  if (!ready()) return NextResponse.json({ error: "not-configured" }, { status: 503 });
  const id = new URL(req.url).searchParams.get("id") ?? "";
  if (!ID.test(id)) return NextResponse.json({ error: "invalid" }, { status: 400 });
  try {
    await remove(id);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "store-failed" }, { status: 502 });
  }
}
