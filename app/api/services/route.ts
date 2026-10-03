import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const services = await prisma.service.findMany({
    orderBy: { order: "asc" },
  });
  return NextResponse.json(services);
}

export async function POST(req: Request) {
  const body = await req.json();
  const { cardIcon, cardName, cardDescription, order, status } = body;

  const service = await prisma.service.create({
    data: { cardIcon, cardName, cardDescription, order: Number(order) || 0, status },
  });

  return NextResponse.json(service);
}