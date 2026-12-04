import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/request-auth";
import { MEDIA_DIR, ensureDirs, readContent, writeContent } from "@/lib/db";

const MAX_SIZE = 50 * 1024 * 1024;

const KIND_RULES: Record<string, { exts: string[]; rename?: (ext: string) => string }> = {
  portrait: { exts: ["jpg", "jpeg", "png", "webp"], rename: () => "portrait" },
  hero: { exts: ["jpg", "jpeg", "png", "webp"], rename: () => "hero" },
  music: { exts: ["mp3", "wav", "ogg", "m4a"], rename: () => "music" },
  "archive-pdf": { exts: ["pdf"], rename: () => "archive" },
  "activity-pdf": { exts: ["pdf"] },
  image: { exts: ["jpg", "jpeg", "png", "webp", "gif"] },
};

export async function POST(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Expected multipart form data" }, { status: 400 });
  }
  const file = form.get("file");
  const kind = String(form.get("kind") || "");
  if (!(file instanceof File) || !KIND_RULES[kind]) {
    return NextResponse.json({ error: "A file and a valid upload kind are required" }, { status: 400 });
  }
  if (file.size > MAX_SIZE) {
    return NextResponse.json({ error: "File exceeds the 50 MB limit" }, { status: 413 });
  }
  const ext = (file.name.split(".").pop() || "").toLowerCase();
  if (!KIND_RULES[kind].exts.includes(ext)) {
    return NextResponse.json(
      { error: `Allowed formats for ${kind}: ${KIND_RULES[kind].exts.join(", ")}` },
      { status: 415 }
    );
  }

  const base = KIND_RULES[kind].rename
    ? KIND_RULES[kind].rename!(ext)
    : `${kind}-${Date.now().toString(36)}`;
  const filename = `${base}.${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  ensureDirs();
  await writeFile(join(MEDIA_DIR, filename), buffer);

  const content = readContent();
  if (kind === "portrait") content.profile.portrait = filename;
  if (kind === "hero") content.profile.heroImage = filename;
  if (kind === "music") {
    content.music.file = filename;
    const title = String(form.get("title") || "");
    const artist = String(form.get("artist") || "");
    if (title) content.music.title = title;
    if (artist) content.music.artist = artist;
  }
  if (kind === "archive-pdf") content.archive.pdf = filename;
  writeContent(content);

  return NextResponse.json({ ok: true, filename, path: `/api/media/${filename}` });
}
