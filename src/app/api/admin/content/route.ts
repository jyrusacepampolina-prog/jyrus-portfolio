import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/request-auth";
import { readContent, writeContent } from "@/lib/db";
import type { Content } from "@/lib/types";

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json(readContent());
}

export async function PUT(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  let next: Content;
  try {
    next = (await request.json()) as Content;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  if (!next || typeof next !== "object" || !Array.isArray(next.activities) || !next.profile) {
    return NextResponse.json({ error: "Content shape is invalid" }, { status: 400 });
  }
  const current = readContent();
  if (typeof next.version === "number" && next.version < current.version) {
    return NextResponse.json(
      { error: "Newer content exists on the server. Refresh and re-apply your changes." },
      { status: 409 }
    );
  }
  writeContent({ ...next, version: current.version + 1 });
  return NextResponse.json({ ok: true, version: current.version + 1 });
}
