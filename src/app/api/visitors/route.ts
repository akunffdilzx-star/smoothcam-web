import { NextResponse } from "next/server";

const REDIS_URL =
  process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
const REDIS_TOKEN =
  process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
const VISITOR_KEY = "smoothcam_v5_visitors";

const ABACUS_NAMESPACE = "smoothcam-v5-liquid-glass";
const ABACUS_KEY = "visits";
const COUNTAPI_KEY = "smoothcam_v5_liquid_glass_visits";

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
  return Number.isFinite(parsed) ? parsed : null;
}

async function callAbacus(mode: "get" | "hit"): Promise<number | null> {
  try {
    const res = await fetch(
      `https://abacus.jasoncameron.dev/${mode}/${ABACUS_NAMESPACE}/${ABACUS_KEY}`,
      { cache: "no-store", signal: AbortSignal.timeout(4500) }
    );
    if (res.status === 404 && mode === "get") {
      return callAbacus("hit");
    }
    if (!res.ok) return null;
    const data = (await res.json()) as { value?: number | string };
    const parsed = Number(data?.value);
    return Number.isFinite(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

async function callMilesCountApi(mode: "get" | "hit"): Promise<number | null> {
  try {
    const res = await fetch(
      `https://countapi.mileshilliard.com/api/v1/${mode}/${COUNTAPI_KEY}`,
      { cache: "no-store", signal: AbortSignal.timeout(4500) }
    );
    if (res.status === 404 && mode === "get") {
      return callMilesCountApi("hit");
    }
    if (!res.ok) return null;
    const data = (await res.json()) as { value?: number | string };
    const parsed = Number(data?.value);
    return Number.isFinite(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

async function resolveVisitorCount(mode: "get" | "hit"): Promise<number | null> {
  if (REDIS_URL && REDIS_TOKEN) {
    const redisVal = await callRedis(mode === "hit" ? "INCR" : "GET");
    if (redisVal !== null) return redisVal;
  }

  const abacusVal = await callAbacus(mode);
  if (abacusVal !== null) return abacusVal;

  return callMilesCountApi(mode);
}

export async function GET() {
  const count = await resolveVisitorCount("get");
  return NextResponse.json(
    {
      configured: count !== null,
      count,
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    }
  );
}

export async function POST() {
  const count = await resolveVisitorCount("hit");
  return NextResponse.json(
    {
      configured: count !== null,
      count,
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    }
  );
}
