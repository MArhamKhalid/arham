import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { withAdmin } from "@/lib/auth";
import { getSettingsForApi, settingsFields } from "@/lib/data";
import { parseBody, settingsSchema } from "@/lib/validation";

export async function GET() {
  const { data, source } = await getSettingsForApi();
  return NextResponse.json(data, { headers: { "x-content-source": source } });
}

export const PUT = withAdmin(async function PUT(req: Request) {
  const body = await parseBody(req, settingsSchema);
  if (!body.ok) return body.response;

  const updated = await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: body.data,
    create: { id: 1, ...body.data },
    select: settingsFields, // never the password hash
  });
  revalidatePath("/", "layout");
  return NextResponse.json(updated);
});
