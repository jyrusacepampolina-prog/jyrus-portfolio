import { createReadStream, existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { Readable } from "node:stream";
import { NextResponse } from "next/server";
import { MEDIA_DIR, readContent } from "@/lib/db";

const DEFAULT_MUSIC = {
  path: join(process.cwd(), "public", "music-default.mp3"),
  title: "Favorite Vice",
  artist: "Arthur Nery",
};

function resolveTrack() {
  const content = readContent();
  if (content.music.file) {
    const path = join(MEDIA_DIR, content.music.file);
    if (existsSync(path)) {
      return { path, title: content.music.title, artist: content.music.artist };
    }
    return null;
  }
  if (existsSync(DEFAULT_MUSIC.path)) {
    return {
      path: DEFAULT_MUSIC.path,
      title: content.music.title || DEFAULT_MUSIC.title,
      artist: content.music.artist || DEFAULT_MUSIC.artist,
    };
  }
  return null;
}

export async function HEAD() {
  const track = resolveTrack();
  if (!track) {
    return new NextResponse(null, { status: 404 });
  }
  return new NextResponse(null, {
    status: 200,
    headers: {
      "x-track-title": track.title,
      "x-track-artist": track.artist,
    },
  });
}

export async function GET() {
  const track = resolveTrack();
  if (!track) {
    return NextResponse.json({ error: "Music not configured" }, { status: 404 });
  }
  const ext = track.path.split(".").pop() || "mp3";
  const types: Record<string, string> = {
    mp3: "audio/mpeg",
    wav: "audio/wav",
    ogg: "audio/ogg",
    m4a: "audio/mp4",
  };
  const stat = statSync(track.path);
  const stream = Readable.toWeb(createReadStream(track.path)) as unknown as ReadableStream;
  return new NextResponse(stream, {
    headers: {
      "content-type": types[ext] || "audio/mpeg",
      "content-length": String(stat.size),
      "cache-control": "private, max-age=3600",
    },
  });
}
