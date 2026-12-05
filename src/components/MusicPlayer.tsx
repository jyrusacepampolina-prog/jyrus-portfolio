"use client";

import { useEffect, useRef } from "react";

/**
 * Invisible background music with a four-track queue:
 *   1. "Kalendaryo" (bundled) — plays first, once through.
 *   2. "Panaginip" (bundled) — plays second, once through.
 *   3. "Totoong Tayo" (bundled) — plays third, once through.
 *   4. The configured track (/api/media/music — dashboard upload or the
 *      seeded default, "Pahintulot") — plays last and loops forever.
 *
 * Browsers block audible autoplay until the visitor interacts with the page,
 * so if the initial attempt is rejected we start playback on the very first
 * pointer press, key press, or scroll. No visible player UI.
 */
const PLAYLIST = [
  "/music-kalendaryo.mp3",
  "/music-panaginip.mp3",
  "/music-totoong-tayo.mp3",
  "/api/media/music",
];

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.45;

    let started = false;
    let index = 0;

    const begin = () => {
      if (started) return;
      started = true;
      audio.play().catch(() => {
        started = false;
      });
    };

    const detach = () => {
      window.removeEventListener("pointerdown", begin);
      window.removeEventListener("keydown", begin);
      window.removeEventListener("touchstart", begin);
      window.removeEventListener("wheel", begin);
    };

    // When the first track finishes, hand off to the configured track —
    // which then loops forever (the original background-music behavior).
    const onEnded = () => {
      if (index >= PLAYLIST.length - 1) return;
      index += 1;
      audio.src = PLAYLIST[index];
      audio.loop = true;
      audio.play().catch(() => {
        // Autoplay policy tightened mid-session — wait for interaction.
        started = false;
        window.addEventListener("pointerdown", begin, { once: true });
        window.addEventListener("keydown", begin, { once: true });
        window.addEventListener("touchstart", begin, { once: true, passive: true });
        window.addEventListener("wheel", begin, { once: true, passive: true });
      });
    };
    audio.addEventListener("ended", onEnded);

    const attempt = () => {
      audio
        .play()
        .then(() => {
          started = true;
        })
        .catch(() => {
          // Autoplay blocked: wait for the visitor's first interaction.
          window.addEventListener("pointerdown", begin, { once: true });
          window.addEventListener("keydown", begin, { once: true });
          window.addEventListener("touchstart", begin, { once: true, passive: true });
          window.addEventListener("wheel", begin, { once: true, passive: true });
        });
    };

    // Small delay lets the page finish loading before requesting playback.
    const timer = window.setTimeout(attempt, 600);
    return () => {
      window.clearTimeout(timer);
      detach();
      audio.removeEventListener("ended", onEnded);
      audio.pause();
    };
  }, []);

  // data-playlist documents the full queue in the markup (and keeps the
  // configured-music endpoint discoverable in server-rendered HTML).
  return (
    <audio
      ref={audioRef}
      src={PLAYLIST[0]}
      data-playlist={PLAYLIST.join(" | ")}
      preload="auto"
    />
  );
}
