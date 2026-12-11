import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { withDb } from "@/lib/dbErrors";

// Single message fetch karo (aur read mark kar do)
export const GET = withDb(async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const message = await prisma.message.findUnique({
    where: { id: Number(id) },
  });

  if (!message) {
    return NextResponse.json({ error: "Message not found" }, { status: 404 });
  }

  // Khol kar dekhte hi automatically "read" mark ho jaye
  if (!message.isRead) {
    await prisma.message.update({
      where: { id: Number(id) },
      data: { isRead: true },
    });
  }

  return NextResponse.json(message);
});

// Message delete karo
export const DELETE = withDb(async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  await prisma.message.delete({ where: { id: Number(id) } });
  return NextResponse.json({ success: true });
});
