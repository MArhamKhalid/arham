import { createHmac } from "node:crypto";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { withFallback } from "@/lib/data";
import { isDbUnavailableError } from "@/lib/dbErrors";

type Hit = { count: number; resetAt: number };
type Limit = { limit: number; windowMs: number };

const MINUTE = 60_000;
export const LIMITS = {
  login: { limit: 5, windowMs: 15 * MINUTE },
  password: { limit: 5, windowMs: 15 * MINUTE },
  contact: { limit: 5, windowMs: 10 * MINUTE },
  message: { limit: 5, windowMs: 10 * MINUTE },
} satisfies Record<string, Limit>;

// Two layers: memory (always works, but per server instance) and the RateLimit
// table (shared by all instances; skipped until its migration has been applied).
const memory = new Map<string, Hit>();
const MAX_MEMORY_KEYS = 10_000;
let tableMissing = false;

function clientKey(name: string, req: Request) {
  // On Vercel these headers are set by the platform and can't be spoofed
  let ip = req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  // One IPv6 customer owns a whole /64, so limit that instead of single addresses
  if (ip.includes(":") && !ip.includes(".")) ip = expandIpv6Prefix(ip);
  const digest = createHmac("sha256", process.env.ADMIN_SESSION_SECRET ?? "rate-limit").update(ip).digest("hex");
  return `${name}:${digest.slice(0, 32)}`;
}

function expandIpv6Prefix(ip: string) {
  const [head, tail] = ip.toLowerCase().split("::");
  const left = head ? head.split(":") : [];
  const right = tail ? tail.split(":") : [];
  const zeros = tail === undefined ? 0 : Math.max(0, 8 - left.length - right.length);
  return [...left, ...Array<string>(zeros).fill("0"), ...right].slice(0, 4).map((part) => part.replace(/^0+(?=.)/, "")).join(":");
}

function hitMemory(key: string, windowMs: number): Hit {
  const now = Date.now();
  if (memory.size >= MAX_MEMORY_KEYS) {
    for (const [k, v] of memory) if (v.resetAt <= now) memory.delete(k);
    if (memory.size >= MAX_MEMORY_KEYS) memory.delete(memory.keys().next().value!);
  }
  const current = memory.get(key);
  const hit = current && current.resetAt > now ? { ...current, count: current.count + 1 } : { count: 1, resetAt: now + windowMs };
  memory.set(key, hit);
  return hit;
}

async function hitDatabase(key: string, windowMs: number): Promise<Hit | null> {
  if (tableMissing) return null;
  const now = new Date();
  try {
    // Expired rows (this key's included) go first, so the upsert starts a new window
    await prisma.rateLimit.deleteMany({ where: { resetAt: { lte: now } } });
    const row = await prisma.rateLimit.upsert({
      where: { key },
      create: { key, count: 1, resetAt: new Date(now.getTime() + windowMs) },
      update: { count: { increment: 1 } },
    });
    return { count: row.count, resetAt: row.resetAt.getTime() };
  } catch (error) {
    if (isDbUnavailableError(error)) throw error;
    if ((error as { code?: string }).code === "P2021") {
      tableMissing = true;
      console.warn("[rate-limit] RateLimit table missing, using per-instance memory. Run the database migration.");
    }
    return null;
  }
}

/** Counts this request. Returns a ready 429 response when over the limit, else null. */
export async function rateLimit(name: keyof typeof LIMITS, req: Request) {
  const { limit, windowMs } = LIMITS[name];
  const key = clientKey(name, req);

  let hit = hitMemory(key, windowMs);
  if (hit.count <= limit) {
    const { data } = await withFallback(() => hitDatabase(key, windowMs), () => null);
    if (data) hit = data;
  }
  if (hit.count <= limit) return null;

  const retryAfter = Math.max(1, Math.ceil((hit.resetAt - Date.now()) / 1000));
  return NextResponse.json(
    { error: "Too many attempts. Please try again later." },
    { status: 429, headers: { "Retry-After": String(retryAfter) } }
  );
}

/** Forget earlier attempts, e.g. after a successful login. */
export async function clearRateLimit(name: keyof typeof LIMITS, req: Request) {
  const key = clientKey(name, req);
  memory.delete(key);
  if (!tableMissing) await prisma.rateLimit.deleteMany({ where: { key } }).catch(() => {});
}
