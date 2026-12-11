import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { withDb } from "@/lib/dbErrors";
import bcrypt from "bcryptjs";

export const PUT = withDb(async function PUT(req: Request) {
  const { currentPassword, newPassword } = await req.json();

  if (!currentPassword || !newPassword) {
    return NextResponse.json({ error: "Both fields are required" }, { status: 400 });
  }

  if (newPassword.length < 6) {
    return NextResponse.json({ error: "New password must be at least 6 characters" }, { status: 400 });
  }

  const settings = await prisma.siteSettings.findUnique({ where: { id: 1 } });

  let isCurrentValid = false;

  if (settings?.adminPasswordHash) {
    isCurrentValid = await bcrypt.compare(currentPassword, settings.adminPasswordHash);
  } else {
    isCurrentValid = currentPassword === process.env.ADMIN_PASSWORD;
  }

  if (!isCurrentValid) {
    return NextResponse.json({ error: "Current password is incorrect" }, { status: 401 });
  }

  const newHash = await bcrypt.hash(newPassword, 10);

  await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: { adminPasswordHash: newHash },
    create: { id: 1, adminPasswordHash: newHash },
  });

  return NextResponse.json({ success: true });
});
