import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { withAdmin } from "@/lib/auth";
import { withFallback } from "@/lib/data";
import { rateLimit } from "@/lib/rateLimit";
import { contactSchema, parseBody } from "@/lib/validation";

// Admin ke liye - sab messages fetch karna
export const GET = withAdmin(async function GET() {
  const messages = await prisma.message.findMany({
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(messages);
});

// Contact form se naya message save karna.
// Email (/api/contact) already ja chuki hoti hai, is liye DB fail ho to bhi 200.
export async function POST(req: Request) {
  const limited = await rateLimit("message", req);
  if (limited) return limited;

  const body = await parseBody(req, contactSchema);
  if (!body.ok) return body.response;

  const { source } = await withFallback(
    () => prisma.message.create({ data: body.data, select: { id: true } }),
    () => null
  );
  return NextResponse.json({ ok: true, saved: source === "db" });
}
