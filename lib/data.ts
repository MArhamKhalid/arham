import { prisma } from "@/lib/prisma";
import { cache } from "react";
import { isJsonOnly } from "@/lib/dbErrors";
import { loadExperience, loadProjects, loadServices, loadSettings } from "@/lib/content";

export type ContentSource = "db" | "json";

const DB_TIMEOUT_MS = 4000;
const DB_COOLDOWN_MS = 60_000;

// Circuit breaker: after a failure skip the database for a minute,
// so every request doesn't wait for the timeout again.
let dbDownUntil = 0;
let warned = false;

/**
 * Database first, JSON snapshot on failure (error, timeout, missing URL).
 * An empty result from a healthy database is returned as is.
 */
export async function withFallback<T>(
  dbFn: () => Promise<T>,
  jsonFn: () => T
): Promise<{ data: T; source: ContentSource }> {
  if (isJsonOnly() || Date.now() < dbDownUntil) return { data: jsonFn(), source: "json" };

  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not set");
    const timeout = new Promise<never>((_, reject) => {
      timer = setTimeout(() => reject(new Error(`database timeout after ${DB_TIMEOUT_MS} ms`)), DB_TIMEOUT_MS);
    });
    const data = await Promise.race([dbFn(), timeout]);
    dbDownUntil = 0;
    return { data, source: "db" };
  } catch (error) {
    dbDownUntil = Date.now() + DB_COOLDOWN_MS;
    if (!warned) {
      warned = true;
      const e = error as { code?: string; name?: string; message?: string };
      // Only the code/name: Prisma messages can contain the host name
      console.warn("[content] database unavailable, using JSON snapshot", `(${e.code ?? e.name ?? "error"})`);
    }
    return { data: jsonFn(), source: "json" };
  } finally {
    clearTimeout(timer);
  }
}

export const getMaintenanceMode = cache(async (): Promise<boolean> => {
  const { data } = await withFallback(
    async () => {
      const settings = await prisma.siteSettings.findUnique({
        where: { id: 1 },
        select: { maintenanceMode: true },
      });
      return Boolean(settings?.maintenanceMode);
    },
    () => loadSettings().maintenanceMode
  );
  return data;
});

const projectFields = { id: true, projectName: true, projectLink: true, imagePath: true, basename: true, category: true, status: true } as const;
const serviceFields = { id: true, cardIcon: true, cardName: true, cardDescription: true } as const;
const experienceFields = { id: true, cardIcon: true, cardName: true, cardInfo: true, cardDate: true, cardDescription: true } as const;

export const getPublishedProjects = async () =>
  (
    await withFallback(
      () =>
        prisma.project.findMany({
          where: { status: "Published" },
          orderBy: { createdAt: "desc" },
          select: projectFields,
        }),
      () =>
        loadProjects().map(({ id, projectName, projectLink, imagePath, basename, category, status }) => ({
          id, projectName, projectLink: projectLink ?? null, imagePath, basename, category, status,
        }))
    )
  ).data;

export const getPublishedServices = async () =>
  (
    await withFallback(
      () =>
        prisma.service.findMany({
          where: { status: "Published" },
          orderBy: { order: "asc" },
          select: serviceFields,
        }),
      () => loadServices().map(({ id, cardIcon, cardName, cardDescription }) => ({ id, cardIcon, cardName, cardDescription }))
    )
  ).data;

export const getPublishedExperience = async () =>
  (
    await withFallback(
      () =>
        prisma.experience.findMany({
          where: { status: "Published" },
          orderBy: { order: "asc" },
          select: experienceFields,
        }),
      () =>
        loadExperience().map(({ id, cardIcon, cardName, cardInfo, cardDate, cardDescription }) => ({
          id, cardIcon, cardName, cardInfo, cardDate, cardDescription,
        }))
    )
  ).data;

// string = custom image, null = default image
export async function getProfileImage(): Promise<string | null | undefined> {
  const { data } = await withFallback(
    async () => {
      const settings = await prisma.siteSettings.findUnique({ where: { id: 1 }, select: { profileImage: true } });
      return settings?.profileImage ?? null;
    },
    () => loadSettings().profileImage
  );
  return data;
}

// ---- Full rows for the public GET API routes (same shape as before) ----

export const getAllProjectsForApi = () =>
  withFallback<unknown>(() => prisma.project.findMany({ orderBy: { createdAt: "desc" } }), loadProjects);

export const getAllServicesForApi = () =>
  withFallback<unknown>(() => prisma.service.findMany({ orderBy: { order: "asc" } }), loadServices);

export const getAllExperienceForApi = () =>
  withFallback<unknown>(() => prisma.experience.findMany({ orderBy: { order: "asc" } }), loadExperience);

export const getSettingsForApi = () =>
  withFallback(async () => {
    let settings = await prisma.siteSettings.findUnique({ where: { id: 1 } });
    if (!settings) settings = await prisma.siteSettings.create({ data: { id: 1 } });
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { adminPasswordHash, ...safeSettings } = settings;
    return safeSettings as unknown as Record<string, unknown>;
  }, () => loadSettings() as unknown as Record<string, unknown>);
