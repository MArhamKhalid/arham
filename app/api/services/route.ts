import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { getAllServicesForApi } from "@/lib/data";

export async function GET() {
  const { data, source } = await getAllServicesForApi();
  return NextResponse.json(data, { headers: { "x-content-source": source } });
}

export async function POST(req: Request) {
  const body = await req.json();
  const { cardIcon, cardName, cardDescription, order, status } = body;

  const service = await prisma.service.create({
    data: { cardIcon, cardName, cardDescription, order: Number(order) || 0, status },
  });

  return NextResponse.json(service);
}