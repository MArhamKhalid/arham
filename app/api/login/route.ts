import { NextResponse } from "next/server";
import { getAdminCredential } from "@/lib/auth";
import { withDb } from "@/lib/dbErrors";
import { clearRateLimit, rateLimit } from "@/lib/rateLimit";
import { SESSION_COOKIE, createSession, sessionCookieOptions } from "@/lib/session";
import { loginSchema, parseBody } from "@/lib/validation";

export const POST = withDb(async function POST(req: Request) {
  const limited = await rateLimit("login", req);
  if (limited) return limited;

  const body = await parseBody(req, loginSchema);
  if (!body.ok) return body.response;

  const credential = await getAdminCredential();
  if (!credential || !(await credential.matches(body.data.password))) {
    return NextResponse.json({ error: "Invalid password" }, { status: 401 });
  }

  await clearRateLimit("login", req);
  const response = NextResponse.json({ success: true });
  response.cookies.set(SESSION_COOKIE, await createSession(credential.value), sessionCookieOptions);
  return response;
});
