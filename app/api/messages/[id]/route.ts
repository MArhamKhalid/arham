import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { withAdmin } from "@/lib/auth";
import { invalidId, parseId } from "@/lib/validation";

type Context = { params: Promise<{ id: string }> };

// Message kholo: "read" mark karo aur wapis bhejo.
// PATCH, not GET, because it changes data.
export const PATCH = withAdmin(async function PATCH(req: Request, { params }: Context) {
  const id = await parseId(params);
  if (id === null) return invalidId();

  const message = await prisma.message.update({ where: { id }, data: { isRead: true } });
  return NextResponse.json(message);
});

// Message delete karo
export const DELETE = withAdmin(async function DELETE(req: Request, { params }: Context) {
  const id = await parseId(params);
  if (id === null) return invalidId();

  await prisma.message.delete({ where: { id } });
  return NextResponse.json({ success: true });
});
