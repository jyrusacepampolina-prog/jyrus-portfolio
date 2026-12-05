"use client";

import { useEffect, useRef } from "react";

/**
 * Invisible background music: attempts to autoplay on repeat.
 * Browsers block audible autoplay until the visitor interacts with the page,
 * so if the initial attempt is rejected we start playback on the very first
 * pointer press, key press, or scroll. No visible player UI.
 */
export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.45;

    let started = false;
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
      audio.pause();
    };
  }, []);

  return <audio ref={audioRef} src="/api/media/music" loop preload="auto" />;
}
