import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/request-auth";
import { readContent, writeContent } from "@/lib/db";
import type { Content } from "@/lib/types";

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const content = readContent();
  const filename = `portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
  return new NextResponse(JSON.stringify(content, null, 2), {
    headers: {
      "content-type": "application/json",
      "content-disposition": `attachment; filename="${filename}"`,
    },
  });
}

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  let backup: Content;
  try {
    backup = (await request.json()) as Content;
  } catch {
    return NextResponse.json({ error: "Invalid JSON backup file" }, { status: 400 });
  }
  if (!backup || typeof backup !== "object" || !Array.isArray(backup.activities) || !backup.profile) {
    return NextResponse.json({ error: "Backup file does not contain valid portfolio content" }, { status: 400 });
  }
  const current = readContent();
  writeContent({ ...backup, version: current.version + 1 });
  return NextResponse.json({ ok: true, version: current.version + 1 });
}
