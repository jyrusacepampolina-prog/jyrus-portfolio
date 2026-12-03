import "server-only";
import { cookies } from "next/headers";
import { verifySessionToken } from "@/lib/auth";

export const SESSION_COOKIE = "jp_admin_session";

export async function isAuthenticated(): Promise<boolean> {
  const store = await cookies();
  return verifySessionToken(store.get(SESSION_COOKIE)?.value);
}
