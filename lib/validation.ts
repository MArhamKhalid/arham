import { NextResponse } from "next/server";
import { z } from "zod";

const MAX_BODY_BYTES = 64 * 1024;
const VARCHAR = 191; // Prisma's default MySQL String length

// ---- Field types ----

const line = (max = VARCHAR) => z.string().trim().max(max);
const requiredLine = (max = VARCHAR) => line(max).min(1);
// One line only: these end up in email subjects and headers
const plainLine = (max: number) =>
  z.string().max(max).transform((value) => value.replace(/[\u0000-\u001f\u007f]+/g, " ").trim());

const hasScheme = (value: string) => /^[a-z][a-z\d+.-]*:/i.test(value);
const isHttpUrl = (value: string) => {
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
};

/** http(s) link or a path on this site. "" and "#" mean no link; "example.com" gets https://. */
const link = line(VARCHAR - "https://".length)
  .transform((value) => {
    if (value === "" || value === "#") return null;
    if (hasScheme(value) || /^\/(?![/\\])/.test(value)) return value;
    return `https://${value}`;
  })
  .refine((value) => value === null || value.startsWith("/") || isHttpUrl(value), "Links must start with http:// or https://")
  .nullable();

/** Uploaded image URL or a path inside /public. */
const image = requiredLine().refine((value) => !hasScheme(value) || isHttpUrl(value), "Invalid image URL");

const order = z.preprocess((value) => Number(value) || 0, z.number().int().min(-100_000).max(100_000));
const status = z.enum(["Published", "Draft"]).default("Published");

// ---- Request bodies ----

export const projectSchema = z.object({
  projectName: requiredLine(),
  projectLink: link.optional(),
  imagePath: image,
  basename: requiredLine(),
  category: requiredLine(),
  status,
});

export const serviceSchema = z.object({
  cardIcon: line(),
  cardName: requiredLine(),
  cardDescription: line(5000),
  order,
  status,
});

export const experienceSchema = serviceSchema.extend({ cardInfo: line(), cardDate: line() });

export const settingsSchema = z.object({
  contactEmail: z.union([z.literal("").transform(() => null), z.email().max(VARCHAR)]).nullable().optional(),
  resumeLink: link.optional(),
  profileImage: z.union([z.literal("").transform(() => null), image]).nullable().optional(),
  heroDescription: line(5000).nullable().optional(),
  availableForWork: z.boolean().optional(),
  maintenanceMode: z.boolean().optional(),
  socialLinkedin: link.optional(),
  socialGithub: link.optional(),
  socialInstagram: link.optional(),
  socialFacebook: link.optional(),
});

export const contactSchema = z.object({
  name: plainLine(100).pipe(z.string().min(1)),
  email: z.string().trim().pipe(z.email().max(VARCHAR)),
  subject: plainLine(150).default(""),
  message: z.string().trim().min(1).max(5000),
});

export const loginSchema = z.object({ password: z.string().min(1).max(200) });

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1).max(200),
  newPassword: z
    .string()
    .min(12, "New password must be at least 12 characters")
    // bcrypt ignores everything after 72 bytes
    .refine((value) => Buffer.byteLength(value) <= 72, "New password must be at most 72 bytes"),
});

// ---- Helpers ----

const badRequest = (error: string, status = 400) => ({ ok: false as const, response: NextResponse.json({ error }, { status }) });

/** Parses and validates a JSON body. On failure `response` is ready to return. */
export async function parseBody<S extends z.ZodType>(req: Request, schema: S) {
  // Requiring JSON also stops cross-site form posts, which can't set this header
  if (!req.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return badRequest("Content-Type must be application/json", 415);
  }
  if (Number(req.headers.get("content-length")) > MAX_BODY_BYTES) return badRequest("Request too large", 413);

  const text = await req.text();
  if (Buffer.byteLength(text) > MAX_BODY_BYTES) return badRequest("Request too large", 413);

  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    return badRequest("Invalid JSON");
  }

  const result = schema.safeParse(json);
  if (!result.success) {
    const issue = result.error.issues[0];
    return badRequest(issue.path.length ? `${issue.path.join(".")}: ${issue.message}` : issue.message);
  }
  return { ok: true as const, data: result.data as z.output<S> };
}

/** Route `[id]` as a positive integer, or null. */
export async function parseId(params: Promise<{ id: string }>) {
  const { id } = await params;
  return /^[1-9]\d{0,9}$/.test(id) && Number(id) <= 2_147_483_647 ? Number(id) : null;
}

export const invalidId = () => NextResponse.json({ error: "Invalid id" }, { status: 400 });
