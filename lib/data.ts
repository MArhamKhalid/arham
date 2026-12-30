import { prisma } from "@/lib/prisma";
import { cache } from "react";
import { dbBreaker, isDbUnavailableError, isJsonOnly } from "@/lib/dbErrors";
import { DEFAULT_SETTINGS, loadExperience, loadProjects, loadServices, loadSettings } from "@/lib/content";

export type ContentSource = "db" | "json";

const DB_TIMEOUT_MS = 4000;

/** Missing URL or timeout: like a connection error, it means the database is down. */
class DbDownError extends Error {}

/**
 * Database first, JSON snapshot on failure (error, timeout, missing URL).
 * An empty result from a healthy database is returned as is.
 */
export async function withFallback<T>(
  dbFn: () => Promise<T>,
  jsonFn: () => T
): Promise<{ data: T; source: ContentSource }> {
  // dbBreaker (lib/dbErrors): skip the database for 60 s after a failure
  if (isJsonOnly() || dbBreaker.isOpen()) return { data: jsonFn(), source: "json" };

  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    if (!process.env.DATABASE_URL) throw new DbDownError("DATABASE_URL is not set");
    const timeout = new Promise<never>((_, reject) => {
      timer = setTimeout(() => reject(new DbDownError(`database timeout after ${DB_TIMEOUT_MS} ms`)), DB_TIMEOUT_MS);
    });
    const data = await Promise.race([dbFn(), timeout]);
    dbBreaker.reset();
    return { data, source: "db" };
  } catch (error) {
    // Only a real outage pauses the database. Tripping on any error let one bad
    // public request take the admin panel offline.
    if (error instanceof DbDownError || isDbUnavailableError(error)) dbBreaker.trip();
    if (dbBreaker.firstWarning()) {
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

// ---- Rows for the GET API routes. Drafts only when the caller is the admin. ----

const visible = (includeDrafts: boolean) => (includeDrafts ? {} : { status: "Published" });

export const getAllProjectsForApi = (includeDrafts: boolean) =>
  withFallback<unknown>(
    () => prisma.project.findMany({ where: visible(includeDrafts), orderBy: { createdAt: "desc" } }),
    loadProjects
  );

export const getAllServicesForApi = (includeDrafts: boolean) =>
  withFallback<unknown>(
    () => prisma.service.findMany({ where: visible(includeDrafts), orderBy: { order: "asc" } }),
    loadServices
  );

export const getAllExperienceForApi = (includeDrafts: boolean) =>
  withFallback<unknown>(
    () => prisma.experience.findMany({ where: visible(includeDrafts), orderBy: { order: "asc" } }),
    loadExperience
  );

// Everything except adminPasswordHash: new columns stay private until listed here
export const settingsFields = {
  id: true,
  contactEmail: true,
  resumeLink: true,
  profileImage: true,
  heroDescription: true,
  availableForWork: true,
  maintenanceMode: true,
  socialLinkedin: true,
  socialGithub: true,
  socialInstagram: true,
  socialFacebook: true,
  updatedAt: true,
} as const;

export const getSettingsForApi = () =>
  withFallback<unknown>(
    async () => (await prisma.siteSettings.findUnique({ where: { id: 1 }, select: settingsFields })) ?? DEFAULT_SETTINGS,
    loadSettings
  );
