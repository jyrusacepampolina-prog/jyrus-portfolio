import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/request-auth";
import { getAdmin } from "@/lib/auth";

export async function GET() {
  const authed = await isAuthenticated();
  const admin = getAdmin();
  return NextResponse.json({
    authenticated: authed,
    initialized: Boolean(admin),
    email: authed ? admin?.email ?? null : null,
  });
}
