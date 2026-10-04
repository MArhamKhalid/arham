import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  let settings = await prisma.siteSettings.findUnique({ where: { id: 1 } });

  if (!settings) {
    settings = await prisma.siteSettings.create({
      data: { id: 1 },
    });
  }

  const { adminPasswordHash, ...safeSettings } = settings;
  return NextResponse.json(safeSettings);
}

export async function PUT(req: Request) {
  const body = await req.json();

  const {
    contactEmail,
    resumeLink,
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
      availableForWork,
      maintenanceMode,
      socialLinkedin,
      socialGithub,
      socialInstagram,
      socialFacebook,
    },
  });

  const { adminPasswordHash, ...safeSettings } = updated;
  return NextResponse.json(safeSettings);
}