// Admin session cookie: "<expiry>.<version>.<signature>", valid for 24 hours.
// `version` is derived from the current admin password, so changing the
// password signs out every existing session (checked in lib/auth.ts).
export const SESSION_COOKIE = "admin-auth";
const SESSION_SECONDS = 60 * 60 * 24;

const encoder = new TextEncoder();

async function hmac(value: string) {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) throw new Error("ADMIN_SESSION_SECRET is not set");

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(value));

  return Array.from(new Uint8Array(signature))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/** Constant-time for strings of equal length. Compare digests, not raw secrets. */
function equalDigests(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** Compares two secrets without leaking their length or content through timing. */
export async function safeEqual(a: string, b: string) {
  return equalDigests(await hmac(`compare:${a}`), await hmac(`compare:${b}`));
}

const credentialVersion = async (credential: string) => (await hmac(`credential:${credential}`)).slice(0, 32);

export async function createSession(credential: string) {
  const payload = `${Date.now() + SESSION_SECONDS * 1000}.${await credentialVersion(credential)}`;
  return `${payload}.${await hmac(`session:${payload}`)}`;
}

/**
 * Checks signature and expiry (no database, safe for proxy.ts).
 * Pass `credential` to also reject sessions issued before a password change.
 */
export async function verifySession(token?: string | null, credential?: string) {
  const [expires, version, signature, extra] = token?.split(".") ?? [];
  if (!expires || !version || !signature || extra !== undefined) return false;
  if (!(Number(expires) > Date.now())) return false;

  try {
    if (!equalDigests(signature, await hmac(`session:${expires}.${version}`))) return false;
    return credential === undefined || equalDigests(version, await credentialVersion(credential));
  } catch {
    return false;
  }
}

export const sessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  maxAge: SESSION_SECONDS,
  path: "/",
} as const;
