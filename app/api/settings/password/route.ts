import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getAdminCredential, withAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { clearRateLimit, rateLimit } from "@/lib/rateLimit";
import { SESSION_COOKIE, createSession, sessionCookieOptions } from "@/lib/session";
import { changePasswordSchema, parseBody } from "@/lib/validation";

export const PUT = withAdmin(async function PUT(req: Request) {
  const limited = await rateLimit("password", req);
  if (limited) return limited;

  const body = await parseBody(req, changePasswordSchema);
  if (!body.ok) return body.response;
  const { currentPassword, newPassword } = body.data;

  const credential = await getAdminCredential();
  if (!credential || !(await credential.matches(currentPassword))) {
    return NextResponse.json({ error: "Current password is incorrect" }, { status: 401 });
  }

  const newHash = await bcrypt.hash(newPassword, 12);
  await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: { adminPasswordHash: newHash },
    create: { id: 1, adminPasswordHash: newHash },
  });
  await clearRateLimit("password", req);

  // The new hash ends every session; keep only this browser signed in
  const response = NextResponse.json({ success: true });
  response.cookies.set(SESSION_COOKIE, await createSession(newHash), sessionCookieOptions);
  return response;
});
