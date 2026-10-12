import { prisma } from "@/lib/prisma";
import { cache } from "react";

export const getMaintenanceMode = cache(async (): Promise<boolean> => {
  try {
    const settings = await prisma.siteSettings.findUnique({
      where: { id: 1 },
      select: { maintenanceMode: true },
    });
    return Boolean(settings?.maintenanceMode);
  } catch (error) {
    console.error("[data] maintenance", error);
    return false; // DB na mile to site normal chale
  }
});
// DB down ho to undefined: components khud client se fetch kar lenge
async function safe<T>(fn: () => Promise<T>): Promise<T | undefined> {
  try {
    return await fn();
  } catch (error) {
    console.error("[data]", error);
    return undefined;
  }
}

export const getPublishedProjects = () =>
  safe(() =>
    prisma.project.findMany({
      where: { status: "Published" },
      orderBy: { createdAt: "desc" },
      select: { id: true, projectName: true, projectLink: true, imagePath: true, basename: true, category: true, status: true },
    })
  );

export const getPublishedServices = () =>
  safe(() =>
    prisma.service.findMany({
      where: { status: "Published" },
      orderBy: { order: "asc" },
      select: { id: true, cardIcon: true, cardName: true, cardDescription: true },
    })
  );

export const getPublishedExperience = () =>
  safe(() =>
    prisma.experience.findMany({
      where: { status: "Published" },
      orderBy: { order: "asc" },
      select: { id: true, cardIcon: true, cardName: true, cardInfo: true, cardDate: true, cardDescription: true },
    })
  );

// string = custom image, null = default image, undefined = fetch fail
export async function getProfileImage() {
  const settings = await safe(() =>
    prisma.siteSettings.findUnique({ where: { id: 1 }, select: { profileImage: true } })
  );
  return settings === undefined ? undefined : settings?.profileImage ?? null;
}