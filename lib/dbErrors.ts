import { NextResponse } from "next/server";

// Prisma codes that mean "can't talk to the database at all"
const CONNECTION_CODES = new Set(["P1000", "P1001", "P1002", "P1008", "P1017"]);

/** CONTENT_SOURCE=json: never touch the database. Safe to import from middleware. */
export const isJsonOnly = () => process.env.CONTENT_SOURCE?.trim().toLowerCase() === "json";

const DB_COOLDOWN_MS = 60_000;

// Circuit breaker: after a failure skip the database for a minute, so requests
// don't each wait for a dead server. Kept on globalThis so pages and route
// handlers (separate module copies) share one state per server process.
type Breaker = { downUntil: number; warned: boolean };
const breaker: Breaker = ((globalThis as { __dbBreaker?: Breaker }).__dbBreaker ??= { downUntil: 0, warned: false });

export const dbBreaker = {
  isOpen: () => Date.now() < breaker.downUntil,
  trip: () => {
    breaker.downUntil = Date.now() + DB_COOLDOWN_MS;
  },
  reset: () => {
    breaker.downUntil = 0;
  },
  /** true only the first time per server process */
  firstWarning: () => !breaker.warned && (breaker.warned = true),
};

export function isDbUnavailableError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const e = error as { name?: string; code?: string; errorCode?: string };
  if (e.name === "PrismaClientInitializationError") return true;
  return CONNECTION_CODES.has(e.code ?? "") || CONNECTION_CODES.has(e.errorCode ?? "");
}

export const dbUnavailableResponse = () =>
  NextResponse.json({ error: "Database unavailable" }, { status: 503 });

/**
 * Wraps a route handler that writes to (or reads private data from) the database.
 * Connection problems become a 503 instead of a crash; other errors keep their
 * old behaviour (Next turns them into a 500).
 */
export function withDb<A extends unknown[]>(handler: (...args: A) => Promise<Response>) {
  return async (...args: A): Promise<Response> => {
    if (isJsonOnly() || dbBreaker.isOpen()) return dbUnavailableResponse();
    try {
      const response = await handler(...args);
      dbBreaker.reset();
      return response;
    } catch (error) {
      if (isDbUnavailableError(error)) {
        dbBreaker.trip();
        console.warn("[db] database unavailable:", (error as { code?: string }).code ?? (error as Error).name);
        return dbUnavailableResponse();
      }
      throw error;
    }
  };
}
