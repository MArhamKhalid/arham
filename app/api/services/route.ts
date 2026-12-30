import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import { isAdminOrFalse, withAdmin } from "@/lib/auth";
import { getAllServicesForApi } from "@/lib/data";
import { parseBody, serviceSchema } from "@/lib/validation";

// Public: published rows only. Drafts are included for a signed-in admin.
export async function GET() {
  const { data, source } = await getAllServicesForApi(await isAdminOrFalse());
  return NextResponse.json(data, { headers: { "x-content-source": source } });
}

export const POST = withAdmin(async function POST(req: Request) {
  const body = await parseBody(req, serviceSchema);
  if (!body.ok) return body.response;

  const created = await prisma.service.create({ data: body.data });
  return NextResponse.json(created);
});
