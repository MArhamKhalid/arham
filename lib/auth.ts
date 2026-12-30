import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { isDbUnavailableError, withDb } from "@/lib/dbErrors";
import { SESSION_COOKIE, safeEqual, verifySession } from "@/lib/session";

type AdminCredential = { value: string; matches: (password: string) => Promise<boolean> };

/** Stored hash first, ADMIN_PASSWORD until one is set. null = nobody can log in. */
export async function getAdminCredential(): Promise<AdminCredential | null> {
  const settings = await prisma.siteSettings.findUnique({ where: { id: 1 }, select: { adminPasswordHash: true } });
  const hash = settings?.adminPasswordHash;
  if (hash) return { value: hash, matches: (password) => bcrypt.compare(password, hash) };

  const initial = process.env.ADMIN_PASSWORD;
  if (initial) return { value: initial, matches: (password) => safeEqual(password, initial) };
  return null;
}

async function isAdmin() {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  // Signature first, so forged cookies never reach the database
  if (!(await verifySession(token))) return false;
  const credential = await getAdminCredential();
  return credential !== null && verifySession(token, credential.value);
}

/** For public routes that show more to the admin: any problem means "not admin". */
export async function isAdminOrFalse() {
  try {
    return await isAdmin();
  } catch (error) {
    if (!isDbUnavailableError(error)) throw error;
    return false;
  }
}

/** withDb plus an admin check, so a route stays closed even if proxy.ts is bypassed. */
export function withAdmin<A extends unknown[]>(handler: (...args: A) => Promise<Response>) {
  return withDb(async (...args: A): Promise<Response> => {
    if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    try {
      return await handler(...args);
    } catch (error) {
      // Prisma: update/delete of a row that does not exist
      if ((error as { code?: string })?.code === "P2025") {
        return NextResponse.json({ error: "Not found" }, { status: 404 });
      }
      throw error;
    }
  });
}
