import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { withDb } from "@/lib/dbErrors";

export const GET = withDb(async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const experience = await prisma.experience.findUnique({ where: { id: Number(id) } });

  if (!experience) {
    return NextResponse.json({ error: "Experience not found" }, { status: 404 });
  }

  return NextResponse.json(experience);
});

export const PUT = withDb(async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await req.json();
  const { cardIcon, cardName, cardInfo, cardDate, cardDescription, order, status } = body;

  const updated = await prisma.experience.update({
    where: { id: Number(id) },
    data: { cardIcon, cardName, cardInfo, cardDate, cardDescription, order: Number(order) || 0, status },
  });

  return NextResponse.json(updated);
});

export const DELETE = withDb(async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  await prisma.experience.delete({ where: { id: Number(id) } });
  return NextResponse.json({ success: true });
});
