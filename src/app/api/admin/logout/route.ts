import { NextResponse } from "next/server";
import { SESSION_COOKIE, isAuthenticated } from "@/lib/request-auth";
import { bumpSessionVersion } from "@/lib/auth";

export async function POST() {
  if (await isAuthenticated()) {
    bumpSessionVersion();
  }
  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE, "", { path: "/", maxAge: 0 });
  return response;
}
