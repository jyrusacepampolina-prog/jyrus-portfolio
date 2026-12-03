import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { Readable } from "node:stream";
import { NextResponse } from "next/server";

const MEDIA_DIR = join(process.cwd(), "data", "media");
const FORMATS = ["music.mp3", "music.wav", "music.ogg", "music.m4a"] as const;

function findTrack(): string | null {
  for (const name of FORMATS) {
    const p = join(MEDIA_DIR, name);
    if (existsSync(p)) return p;
  }
  return null;
}

function readMeta(): { title: string; artist: string } {
  const p = join(MEDIA_DIR, "music.json");
  try {
    if (existsSync(p)) {
      const raw = JSON.parse(readFileSync(p, "utf-8"));
      return { title: raw.title || "Portfolio Theme", artist: raw.artist || "" };
    }
  } catch {}
  return { title: "Portfolio Theme", artist: "" };
}

export async function HEAD() {
  const track = findTrack();
  if (!track) return new NextResponse(null, { status: 404 });
  const meta = readMeta();
  return new NextResponse(null, {
    status: 200,
    headers: {
      "x-track-title": meta.title,
      "x-track-artist": meta.artist,
      "content-type": "audio/mpeg",
    },
  });
}

export async function GET() {
  const track = findTrack();
  if (!track) return NextResponse.json({ error: "Music not configured" }, { status: 404 });
  const stat = statSync(track);
  const stream = Readable.toWeb(createReadStream(track)) as unknown as ReadableStream;
  return new NextResponse(stream, {
    headers: {
      "content-type": track.endsWith(".wav") ? "audio/wav" : "audio/mpeg",
      "content-length": String(stat.size),
      "cache-control": "private, max-age=3600",
    },
  });
}
