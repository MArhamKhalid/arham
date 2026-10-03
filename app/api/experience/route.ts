import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const experiences = await prisma.experience.findMany({
    orderBy: { order: "asc" },
  });
  return NextResponse.json(experiences);
}

export async function POST(req: Request) {
  const body = await req.json();
  const { cardIcon, cardName, cardInfo, cardDate, cardDescription, order, status } = body;

  const experience = await prisma.experience.create({
    data: { cardIcon, cardName, cardInfo, cardDate, cardDescription, order: Number(order) || 0, status },
  });

  return NextResponse.json(experience);
}