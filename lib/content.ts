// JSON snapshot of the public content, used when the database is unreachable
// or when CONTENT_SOURCE=json. Refresh with `npm run sync:content`.
import projectsJson from "@/content/projects.json";
import servicesJson from "@/content/services.json";
import experienceJson from "@/content/experience.json";
import settingsJson from "@/content/settings.json";

export type ContentProject = {
  id: number;
  projectName: string;
  projectLink: string | null;
  imagePath: string;
  basename: string;
  category: string;
  status: string;
  createdAt?: string;
};

export type ContentService = {
  id: number;
  cardIcon: string;
  cardName: string;
  cardDescription: string;
  order: number;
  status: string;
  createdAt?: string;
};

export type ContentExperience = {
  id: number;
  cardIcon: string;
  cardName: string;
  cardInfo: string;
  cardDate: string;
  cardDescription: string;
  order: number;
  status: string;
  createdAt?: string;
};

export type ContentSettings = {
  id: number;
  contactEmail: string | null;
  resumeLink: string | null;
  profileImage: string | null;
  heroDescription: string | null;
  availableForWork: boolean;
  maintenanceMode: boolean;
  socialLinkedin: string | null;
  socialGithub: string | null;
  socialInstagram: string | null;
  socialFacebook: string | null;
  updatedAt?: string | null;
};

export const DEFAULT_SETTINGS: ContentSettings = {
  id: 1,
  contactEmail: null,
  resumeLink: null,
  profileImage: null,
  heroDescription: null,
  availableForWork: true,
  maintenanceMode: false,
  socialLinkedin: null,
  socialGithub: null,
  socialInstagram: null,
  socialFacebook: null,
  updatedAt: null,
};

export const published = <T extends { status?: string }>(rows: T[]) =>
  rows.filter((row) => row.status === "Published");

export const byOrder = <T extends { order?: number }>(rows: T[]) =>
  [...rows].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

const asArray = <T>(value: unknown): T[] => (Array.isArray(value) ? (value as T[]) : []);

// Projects keep file order (already newest first, like the API)
export const loadProjects = () => published(asArray<ContentProject>(projectsJson));
export const loadServices = () => byOrder(published(asArray<ContentService>(servicesJson)));
export const loadExperience = () => byOrder(published(asArray<ContentExperience>(experienceJson)));

export function loadSettings(): ContentSettings {
  const raw =
    settingsJson && typeof settingsJson === "object" && !Array.isArray(settingsJson)
      ? (settingsJson as unknown as Partial<ContentSettings> & { adminPasswordHash?: unknown })
      : {};
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { adminPasswordHash, ...safe } = raw;
  const merged = { ...DEFAULT_SETTINGS, ...safe };
  // null in the file must not turn the booleans off
  merged.availableForWork = typeof safe.availableForWork === "boolean" ? safe.availableForWork : DEFAULT_SETTINGS.availableForWork;
  merged.maintenanceMode = typeof safe.maintenanceMode === "boolean" ? safe.maintenanceMode : DEFAULT_SETTINGS.maintenanceMode;
  return merged;
}
