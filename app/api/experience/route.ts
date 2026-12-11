import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { withDb } from "@/lib/dbErrors";
import { getAllExperienceForApi } from "@/lib/data";

export async function GET() {
  const { data, source } = await getAllExperienceForApi();
  return NextResponse.json(data, { headers: { "x-content-source": source } });
}

export const POST = withDb(async function POST(req: Request) {
  const body = await req.json();
  const { cardIcon, cardName, cardInfo, cardDate, cardDescription, order, status } = body;

  const experience = await prisma.experience.create({
    data: { cardIcon, cardName, cardInfo, cardDate, cardDescription, order: Number(order) || 0, status },
  });

  return NextResponse.json(experience);
});
