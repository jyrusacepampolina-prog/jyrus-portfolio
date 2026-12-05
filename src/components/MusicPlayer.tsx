"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/**
 * Background music player with a visible but discreet vintage UI.
 *
 * Queue (loops forever — after the last track it returns to the first):
 *   1. "Kalendaryo" (bundled) — plays automatically on visit.
 *   2. "Panaginip" (bundled).
 *   3. "Totoong Tayo" (bundled).
 *   4. The configured track (/api/media/music — dashboard upload or the
 *      seeded default, "Pahintulot"); its label is refreshed from the
 *      endpoint's metadata headers so a dashboard swap stays accurate.
 *
 * Browsers block audible autoplay until the visitor interacts with the page,
 * so if the initial attempt is rejected we start playback on the very first
 * pointer press, key press, or scroll.
 */
type Track = { src: string; title: string; artist: string };

const TRACKS: Track[] = [
  { src: "/music-kalendaryo.mp3", title: "Kalendaryo", artist: "nicole" },
  { src: "/music-panaginip.mp3", title: "Panaginip", artist: "nicole" },
  { src: "/music-totoong-tayo.mp3", title: "Totoong Tayo", artist: "Jin DC" },
  { src: "/api/media/music", title: "Pahintulot", artist: "" },
];

export default function MusicPlayer() {
  const reduce = useReducedMotion();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const indexRef = useRef(0);
  const [tracks, setTracks] = useState<Track[]>(TRACKS);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.45;

    // Keep the last track's label accurate if it was swapped in the dashboard.
    fetch("/api/media/music", { method: "HEAD" })
      .then((r) => {
        const title = r.headers.get("x-track-title");
        if (!title) return;
        setTracks((prev) =>
          prev.map((t, i) =>
            i === prev.length - 1
              ? { ...t, title, artist: r.headers.get("x-track-artist") ?? "" }
              : t
          )
        );
      })
      .catch(() => {
        // Static labels remain — non-critical.
      });

    const playIndex = (i: number) => {
      indexRef.current = ((i % tracks.length) + tracks.length) % tracks.length;
      setIndex(indexRef.current);
      audio.src = tracks[indexRef.current].src;
      return audio
        .play()
        .then(() => {
          setPlaying(true);
          return true;
        })
        .catch(() => {
          setPlaying(false);
          return false;
        });
    };

    const begin = () => {
      void playIndex(indexRef.current);
      detach();
    };

    const detach = () => {
      window.removeEventListener("pointerdown", begin);
      window.removeEventListener("keydown", begin);
      window.removeEventListener("touchstart", begin);
      window.removeEventListener("wheel", begin);
    };

    const waitForInteraction = () => {
      window.addEventListener("pointerdown", begin, { once: true });
      window.addEventListener("keydown", begin, { once: true });
      window.addEventListener("touchstart", begin, { once: true, passive: true });
      window.addEventListener("wheel", begin, { once: true, passive: true });
    };

    // Whole-queue loop: after the final track, return to the first.
    const onEnded = () => {
      void playIndex(indexRef.current + 1);
    };
    audio.addEventListener("ended", onEnded);

    // Small delay lets the page finish loading before requesting playback.
    const timer = window.setTimeout(() => {
      void playIndex(0).then((ok) => {
        if (!ok) waitForInteraction();
      });
    }, 600);

    return () => {
      window.clearTimeout(timer);
      detach();
      audio.removeEventListener("ended", onEnded);
      audio.pause();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const selectTrack = (i: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    indexRef.current = i;
    setIndex(i);
    audio.src = tracks[i].src;
    audio.play().then(
      () => setPlaying(true),
      () => setPlaying(false)
    );
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().then(
        () => setPlaying(true),
        () => setPlaying(false)
      );
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  const step = (dir: 1 | -1) => {
    selectTrack((index + dir + tracks.length) % tracks.length);
  };

  const current = tracks[index];

  return (
    <div className="pointer-events-none fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-[calc(1.25rem+env(safe-area-inset-right))] z-[90] flex flex-col items-end gap-2.5">
      {/* Expanded panel */}
      <AnimatePresence>
        {open ? (
          <motion.div
            key="music-panel"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto w-[min(300px,calc(100vw-2.5rem))] overflow-hidden rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-strong)] shadow-[0_24px_60px_-18px_rgba(0,0,0,0.55)]"
            role="region"
            aria-label="Music player"
          >
            <div className="flex items-center justify-between border-b border-[var(--surface-border)] px-4 py-2.5">
              <span className="font-label text-[9px] font-semibold uppercase tracking-[0.3em] text-[var(--gold)]">
                Now Playing
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Minimize player"
                className="flex h-6 w-6 items-center justify-center rounded-full text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
              >
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            </div>

            <div className="px-4 pb-1 pt-3">
              <p className="truncate font-serif text-[15px] text-[var(--fg)]">{current.title}</p>
              <p className="mt-0.5 truncate font-label text-[10px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                {current.artist || "\u00a0"}
              </p>
              <div className={`mt-2 flex h-3 items-end gap-[3px] ${playing ? "" : "opacity-30"}`} aria-hidden="true">
                {[0, 1, 2, 3].map((b) => (
                  <span
                    key={b}
                    className="music-eq w-[3px] rounded-full bg-[var(--gold)]"
                    style={{
                      height: "100%",
                      animationDelay: `${b * 0.18}s`,
                      animationPlayState: playing && !reduce ? "running" : "paused",
                    }}
                  />
                ))}
              </div>
            </div>

            <ul className="max-h-[168px] overflow-y-auto px-2 py-1.5">
              {tracks.map((t, i) => (
                <li key={t.src}>
                  <button
                    type="button"
                    onClick={() => selectTrack(i)}
                    aria-current={i === index ? "true" : undefined}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors ${
                      i === index
                        ? "bg-[var(--gold-soft,rgba(212,184,126,0.14))] text-[var(--fg)]"
                        : "text-[var(--fg-muted)] hover:bg-[rgba(212,184,126,0.08)] hover:text-[var(--fg)]"
                    }`}
                  >
                    <span className="font-label text-[9px] tabular-nums opacity-70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-xs font-medium">{t.title}</span>
                      <span className="block truncate font-label text-[9px] uppercase tracking-[0.14em] opacity-70">
                        {t.artist || "\u00a0"}
                      </span>
                    </span>
                    {i === index && playing ? (
                      <span className="music-eq flex h-2.5 items-end gap-[2px]" aria-hidden="true">
                        <span /><span /><span />
                      </span>
                    ) : null}
                  </button>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-center gap-3 border-t border-[var(--surface-border)] px-4 py-3">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous song"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--surface-border)] text-[var(--fg)] transition-colors hover:border-[var(--gold)] hover:text-[var(--gold)]"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6 5h2v14H6zM20 5v14L9 12z" />
                </svg>
              </button>
              <button
                type="button"
                onClick={togglePlay}
                aria-label={playing ? "Pause music" : "Play music"}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent)] text-[#f5efe2] shadow-[0_10px_24px_-8px_rgba(112,45,58,0.7)] transition-transform hover:scale-105 active:scale-95"
              >
                {playing ? (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
                  </svg>
                ) : (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next song"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--surface-border)] text-[var(--fg)] transition-colors hover:border-[var(--gold)] hover:text-[var(--gold)]"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M16 5h2v14h-2zM4 5l11 7-11 7z" />
                </svg>
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Collapsed launcher */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close music player" : "Open music player"}
        aria-expanded={open}
        className="pointer-events-auto flex h-11 items-center gap-2 rounded-full border border-[var(--surface-border)] bg-[var(--surface-strong)] px-3.5 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.5)] transition-colors hover:border-[var(--gold)]"
      >
        <span className={`music-eq flex h-3.5 items-end gap-[2.5px] ${playing ? "" : "opacity-40"}`} aria-hidden="true">
          <span /><span /><span /><span />
        </span>
        <span className="font-label text-[9px] font-semibold uppercase tracking-[0.22em] text-[var(--fg)]">
          Music
        </span>
      </button>

      {/* data-playlist documents the queue in the markup (and keeps the
          configured-music endpoint discoverable in server-rendered HTML). */}
      <audio
        ref={audioRef}
        src={TRACKS[0].src}
        data-playlist={TRACKS.map((t) => t.src).join(" | ")}
        preload="auto"
        className="hidden"
      />
    </div>
  );
}
