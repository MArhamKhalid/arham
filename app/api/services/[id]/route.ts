import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { withDb } from "@/lib/dbErrors";

export const GET = withDb(async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const service = await prisma.service.findUnique({ where: { id: Number(id) } });

  if (!service) {
    return NextResponse.json({ error: "Service not found" }, { status: 404 });
  }

  return NextResponse.json(service);
});

export const PUT = withDb(async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await req.json();
  const { cardIcon, cardName, cardDescription, order, status } = body;

  const updated = await prisma.service.update({
    where: { id: Number(id) },
    data: { cardIcon, cardName, cardDescription, order: Number(order) || 0, status },
  });

  return NextResponse.json(updated);
});

export const DELETE = withDb(async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  await prisma.service.delete({ where: { id: Number(id) } });
  return NextResponse.json({ success: true });
});
