import { createReadStream, existsSync, statSync } from "node:fs";
import { extname, join, basename } from "node:path";
import { Readable } from "node:stream";
import { NextResponse } from "next/server";
import { MEDIA_DIR } from "@/lib/db";

const MIME: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".pdf": "application/pdf",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".ogg": "audio/ogg",
  ".m4a": "audio/mp4",
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ file: string }> }
) {
  const { file } = await params;
  const safe = basename(file);
  const path = join(MEDIA_DIR, safe);
  if (!existsSync(path)) {
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }
  const type = MIME[extname(safe).toLowerCase()];
  if (!type) {
    return NextResponse.json({ error: "Unsupported file type" }, { status: 415 });
  }
  const stat = statSync(path);
  const stream = Readable.toWeb(createReadStream(path)) as unknown as ReadableStream;
  return new NextResponse(stream, {
    headers: {
      "content-type": type,
      "content-length": String(stat.size),
      "cache-control": "private, max-age=600",
    },
  });
}

export async function HEAD(
  _request: Request,
  { params }: { params: Promise<{ file: string }> }
) {
  const { file } = await params;
  const safe = basename(file);
  const path = join(MEDIA_DIR, safe);
  if (!existsSync(path)) return new NextResponse(null, { status: 404 });
  const type = MIME[extname(safe).toLowerCase()];
  if (!type) return new NextResponse(null, { status: 415 });
  return new NextResponse(null, {
    status: 200,
    headers: { "content-type": type, "content-length": String(statSync(path).size) },
  });
}
