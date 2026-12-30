import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/lib/session";
import { isJsonOnly } from "@/lib/dbErrors";

// First gate only: every admin route handler checks the session again (lib/auth.ts).

// Public site ye padhti hai, is liye GET khula rahega (sirf list, /[id] nahi)
const PUBLIC_READ = ["/api/projects", "/api/services", "/api/experience", "/api/settings"];
const PUBLIC_POST = ["/api/login", "/api/logout", "/api/contact", "/api/messages"];

function isPublicApi(path: string, method: string) {
  return method === "POST" ? PUBLIC_POST.includes(path) : method === "GET" && PUBLIC_READ.includes(path);
}

/** CSRF: browsers always send Origin on cross-site writes, so it must match our host. */
function isCrossSiteWrite(req: NextRequest) {
  if (["GET", "HEAD", "OPTIONS"].includes(req.method)) return false;
  const origin = req.headers.get("origin");
  if (origin === null) return req.headers.get("sec-fetch-site") === "cross-site";
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  return !URL.canParse(origin) || new URL(origin).host !== host;
}

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (isCrossSiteWrite(req)) {
    return NextResponse.json({ error: "Cross-site request blocked" }, { status: 403 });
  }

  // CONTENT_SOURCE=json: no database, so no admin and no writes
  if (isJsonOnly()) return jsonOnlyMode(req, pathname);
  const authed = await verifySession(req.cookies.get(SESSION_COOKIE)?.value);

  // API routes
  if (pathname.startsWith("/api/")) {
    if (authed || isPublicApi(pathname, req.method)) return NextResponse.next();
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Admin pages
  const isLoginPage = pathname === "/admin/login";
  if (!isLoginPage && !authed) {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }

  const response = NextResponse.next();
  response.headers.set("Cache-Control", "no-store, no-cache, must-revalidate");
  return response;
}

// Sirf public reads aur contact form; baaki sab 404
function jsonOnlyMode(req: NextRequest, pathname: string) {
  const { method } = req;
  if (pathname.startsWith("/api/")) {
    if (method === "GET" && PUBLIC_READ.includes(pathname)) return NextResponse.next();
    if (method === "POST" && pathname === "/api/contact") return NextResponse.next();
    if (method === "POST" && pathname === "/api/messages") return NextResponse.json({ ok: true, saved: false });
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  // /admin pages: app ka normal 404 page dikhao
  return NextResponse.rewrite(new URL("/_admin-disabled", req.url), { status: 404 });
}

export const config = {
  matcher: ["/admin/:path*", "/api/:path*"],
};
