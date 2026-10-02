import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ success: true });

  // Cookie delete kar do - logout ho jayega
  response.cookies.delete("admin-auth");

  return response;
}