import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { withDb } from "@/lib/dbErrors";
import { withFallback } from "@/lib/data";

// Admin ke liye - sab messages fetch karna
export const GET = withDb(async function GET() {
  const messages = await prisma.message.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(messages);
});

// Contact form se naya message save karna.
// Email (/api/contact) already ja chuki hoti hai, is liye DB fail ho to bhi 200.
export async function POST(req: Request) {
  const body = await req.json();
  const { name, email, subject, message } = body;

  const { data: saved, source } = await withFallback(
    () => prisma.message.create({ data: { name, email, subject, message } }),
    () => null
  );

  if (source === "db" && saved) return NextResponse.json(saved);
  return NextResponse.json({ ok: true, saved: false });
}
