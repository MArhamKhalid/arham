import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifySession } from "@/lib/session";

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

export const config = {
  matcher: ["/admin/:path*", "/api/:path*"],
};