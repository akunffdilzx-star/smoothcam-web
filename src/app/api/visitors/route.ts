import { NextResponse } from "next/server";

const REDIS_URL =
  process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
const REDIS_TOKEN =
  process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
const VISITOR_KEY = "smoothcam_v5_visitors";

async function callRedis(command: "GET" | "INCR"): Promise<number | null> {
  if (!REDIS_URL || !REDIS_TOKEN) return null;

  const endpoint = `${REDIS_URL.replace(/\/$/, "")}/${command.toLowerCase()}/${VISITOR_KEY}`;
  const res = await fetch(endpoint, {
    method: command === "INCR" ? "POST" : "GET",
    headers: {
      Authorization: `Bearer ${REDIS_TOKEN}`,
    },
    cache: "no-store",
  });

  if (!res.ok) return null;
  const data = (await res.json()) as { result?: number | string | null };
  const parsed = Number(data?.result ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
}

export async function GET() {
  if (!REDIS_URL || !REDIS_TOKEN) {
    return NextResponse.json({ configured: false, count: null });
  }

  try {
    const count = await callRedis("GET");
    return NextResponse.json({ configured: count !== null, count });
  } catch {
    return NextResponse.json({ configured: false, count: null });
  }
}

export async function POST() {
  if (!REDIS_URL || !REDIS_TOKEN) {
    return NextResponse.json({ configured: false, count: null });
  }

  try {
    const count = await callRedis("INCR");
    return NextResponse.json({ configured: count !== null, count });
  } catch {
    return NextResponse.json({ configured: false, count: null });
  }
}
