import { put } from "@vercel/blob";
import { NextResponse } from "next/server";
import { withAdmin } from "@/lib/auth";

const MAX_BYTES = 4 * 1024 * 1024; // Vercel rejects request bodies over 4.5 MB

// The type comes from the file's own bytes: names and Content-Type can lie.
// SVG is left out on purpose because it can contain scripts.
function detectImage(bytes: Buffer): { type: string; ext: string } | null {
  const ascii = (start: number, end: number) => bytes.toString("latin1", start, end);
  if (ascii(0, 8) === "\x89PNG\r\n\x1a\n") return { type: "image/png", ext: "png" };
  if (ascii(0, 3) === "\xff\xd8\xff") return { type: "image/jpeg", ext: "jpg" };
  if (ascii(0, 6) === "GIF87a" || ascii(0, 6) === "GIF89a") return { type: "image/gif", ext: "gif" };
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return { type: "image/webp", ext: "webp" };
  if (ascii(4, 8) === "ftyp" && ["avif", "avis"].includes(ascii(8, 12))) return { type: "image/avif", ext: "avif" };
  return null;
}

export const POST = withAdmin(async function POST(req: Request) {
  const tooLarge = () => NextResponse.json({ error: "Image must be 4 MB or smaller" }, { status: 413 });
  if (Number(req.headers.get("content-length")) > MAX_BYTES + 10_000) return tooLarge();

  const file = (await req.formData().catch(() => null))?.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }
  if (file.size > MAX_BYTES) return tooLarge();

  const bytes = Buffer.from(await file.arrayBuffer());
  const image = detectImage(bytes);
  if (!image) {
    return NextResponse.json({ error: "Only PNG, JPG, GIF, WebP or AVIF images are allowed" }, { status: 415 });
  }

  const baseName = file.name.replace(/\.[^.]*$/, "").replace(/[^\w-]+/g, "-").slice(0, 60) || "image";
  const blob = await put(`${baseName}.${image.ext}`, bytes, {
    access: "public",
    addRandomSuffix: true,
    contentType: image.type,
  });

  return NextResponse.json({ url: blob.url });
});
