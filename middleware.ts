import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifySession } from "@/lib/session";
import { isJsonOnly } from "@/lib/dbErrors";

// Public site ye padhti hai, is liye GET khula rahega
const PUBLIC_READ = ["/api/projects", "/api/services", "/api/experience", "/api/settings"];

function isPublicApi(path: string, method: string) {
  if (path === "/api/login" || path === "/api/logout" || path === "/api/contact") return true;
  if (method === "POST" && path === "/api/messages") return true; // contact form
  if (method === "GET" && PUBLIC_READ.some((p) => path === p || path.startsWith(`${p}/`))) return true;
  return false;
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // CONTENT_SOURCE=json: no database, so no admin and no writes
  if (isJsonOnly()) return jsonOnlyMode(req, pathname);
  const authed = await verifySession(req.cookies.get("admin-auth")?.value);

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