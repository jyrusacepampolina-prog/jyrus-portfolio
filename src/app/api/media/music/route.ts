import { createReadStream, existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { Readable } from "node:stream";
import { NextResponse } from "next/server";
import { MEDIA_DIR, readContent } from "@/lib/db";

export async function HEAD() {
  const content = readContent();
  if (!content.music.file || !existsSync(join(MEDIA_DIR, content.music.file))) {
    return new NextResponse(null, { status: 404 });
  }
  return new NextResponse(null, {
    status: 200,
    headers: {
      "x-track-title": content.music.title,
      "x-track-artist": content.music.artist,
    },
  });
}

export async function GET() {
  const content = readContent();
  if (!content.music.file) {
    return NextResponse.json({ error: "Music not configured" }, { status: 404 });
  }
  const path = join(MEDIA_DIR, content.music.file);
  if (!existsSync(path)) {
    return NextResponse.json({ error: "Music file is missing" }, { status: 404 });
  }
  const ext = content.music.file.split(".").pop() || "mp3";
  const types: Record<string, string> = {
    mp3: "audio/mpeg",
    wav: "audio/wav",
    ogg: "audio/ogg",
    m4a: "audio/mp4",
  };
  const stat = statSync(path);
  const stream = Readable.toWeb(createReadStream(path)) as unknown as ReadableStream;
  return new NextResponse(stream, {
    headers: {
      "content-type": types[ext] || "audio/mpeg",
      "content-length": String(stat.size),
      "cache-control": "private, max-age=3600",
    },
  });
}
