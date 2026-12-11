import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { withDb } from "@/lib/dbErrors";
import { getSettingsForApi } from "@/lib/data";

export async function GET() {
  const { data, source } = await getSettingsForApi();
  return NextResponse.json(data, { headers: { "x-content-source": source } });
}

export const PUT = withDb(async function PUT(req: Request) {
  const body = await req.json();

  const {
    contactEmail,
    resumeLink,
    profileImage,
    heroDescription,
    availableForWork,
    maintenanceMode,
    socialLinkedin,
    socialGithub,
    socialInstagram,
    socialFacebook,
  } = body;

  const updated = await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: {
      contactEmail,
      resumeLink,
      profileImage,
      heroDescription,
      availableForWork,
      maintenanceMode,
      socialLinkedin,
      socialGithub,
      socialInstagram,
      socialFacebook,
    },
    create: {
      id: 1,
      contactEmail,
      resumeLink,
      profileImage,
      heroDescription,
      availableForWork,
      maintenanceMode,
      socialLinkedin,
      socialGithub,
      socialInstagram,
      socialFacebook,
    },
  });
revalidatePath("/", "layout");
  const { adminPasswordHash, ...safeSettings } = updated;
  return NextResponse.json(safeSettings);
});
