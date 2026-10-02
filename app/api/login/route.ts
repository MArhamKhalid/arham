import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { password } = await req.json();

  // Password sahi hai ya nahi, check karo
  if (password === process.env.ADMIN_PASSWORD) {
    const response = NextResponse.json({ success: true });

    // Cookie set karo - 1 din ke liye valid
    response.cookies.set("admin-auth", "true", {
      httpOnly: true, // JavaScript se access nahi ho sakti (secure)
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24, // 1 din
      path: "/",
    });

    return response;
  }

  return NextResponse.json({ error: "Invalid password" }, { status: 401 });
}