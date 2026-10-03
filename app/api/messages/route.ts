import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

// Admin ke liye - sab messages fetch karna
export async function GET() {
  const messages = await prisma.message.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(messages);
}

// Contact form se naya message save karna
export async function POST(req: Request) {
  const body = await req.json();
  const { name, email, subject, message } = body;

  const saved = await prisma.message.create({
    data: { name, email, subject, message },
  });

  return NextResponse.json(saved);
}