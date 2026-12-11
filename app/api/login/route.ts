import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { withDb } from "@/lib/dbErrors";
import bcrypt from "bcryptjs";
import { createSession } from "@/lib/session";

export const POST = withDb(async function POST(req: Request) {
  const { password } = await req.json();

  const settings = await prisma.siteSettings.findUnique({ where: { id: 1 } });

  let isValid = false;

  if (settings?.adminPasswordHash) {
    isValid = await bcrypt.compare(password, settings.adminPasswordHash);
  } else {
    isValid = password === process.env.ADMIN_PASSWORD;
  }

  if (isValid) {
  const response = NextResponse.json({ success: true });
  response.cookies.set("admin-auth", await createSession(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24,
    path: "/",
  });
  return response;

  }

  return NextResponse.json({ error: "Invalid password" }, { status: 401 });
});
