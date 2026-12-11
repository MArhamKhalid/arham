// Admin pages ke fetch helpers: database down ho to crash ki jagah saaf error
export const DB_UNAVAILABLE = "Database unavailable";

export class DbUnavailableError extends Error {
  constructor() {
    super(DB_UNAVAILABLE);
  }
}

/** Parses JSON only for a 2xx response. 503 -> DbUnavailableError, other errors -> Error. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function readJson<T = any>(res: Response): Promise<T> {
  if (res.status === 503) throw new DbUnavailableError();
  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.error ?? `Request failed (${res.status})`);
  }
  return res.json();
}

/** true when a public GET answered from the JSON snapshot instead of the database */
export const fromSnapshot = (res: Response) => res.headers.get("x-content-source") === "json";

export const isDbDown = (error: unknown) => error instanceof DbUnavailableError;
