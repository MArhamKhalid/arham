import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const isAdminRoute = req.nextUrl.pathname.startsWith("/admin");
  const isLoginPage = req.nextUrl.pathname === "/admin/login";

  if (isLoginPage) {
    const response = NextResponse.next();
    response.headers.set("Cache-Control", "no-store, no-cache, must-revalidate");
    return response;
  }

  if (isAdminRoute) {
    const authCookie = req.cookies.get("admin-auth");

    if (!authCookie || authCookie.value !== "true") {
      return NextResponse.redirect(new URL("/admin/login", req.url));
    }

    // Zaroori: admin pages ko cache na hone dein
    const response = NextResponse.next();
    response.headers.set("Cache-Control", "no-store, no-cache, must-revalidate");
    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/admin/:path*",
};