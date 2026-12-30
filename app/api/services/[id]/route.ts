import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { withAdmin } from "@/lib/auth";
import { invalidId, parseBody, parseId, serviceSchema } from "@/lib/validation";

type Context = { params: Promise<{ id: string }> };

// Edit page ke liye (admin only: drafts bhi aate hain)
export const GET = withAdmin(async function GET(req: Request, { params }: Context) {
  const id = await parseId(params);
  if (id === null) return invalidId();

  const row = await prisma.service.findUnique({ where: { id } });
  if (!row) return NextResponse.json({ error: "Service not found" }, { status: 404 });
  return NextResponse.json(row);
});

export const PUT = withAdmin(async function PUT(req: Request, { params }: Context) {
  const id = await parseId(params);
  if (id === null) return invalidId();
  const body = await parseBody(req, serviceSchema);
  if (!body.ok) return body.response;

  const updated = await prisma.service.update({ where: { id }, data: body.data });
  return NextResponse.json(updated);
});

export const DELETE = withAdmin(async function DELETE(req: Request, { params }: Context) {
  const id = await parseId(params);
  if (id === null) return invalidId();

  await prisma.service.delete({ where: { id } });
  return NextResponse.json({ success: true });
});
