"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

type TrackInfo = {
  title: string;
  artist: string;
};

export default function MusicPlayer() {
  const [available, setAvailable] = useState(false);
  const [checked, setChecked] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.6);
  const [muted, setMuted] = useState(false);
  const [track, setTrack] = useState<TrackInfo | null>(null);
  const [hidden, setHidden] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const barsRef = useRef<Array<HTMLSpanElement | null>>([]);
  const playingRef = useRef(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      if (Math.abs(delta) > 12) {
        setHidden(delta > 0 && y > 160 && !playingRef.current);
        lastY = y;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);


  useEffect(() => {
    playingRef.current = playing;
  }, [playing]);

  useEffect(() => {
    let cancelled = false;
    const check = async () => {
      try {
        const res = await fetch("/api/media/music", { method: "HEAD" });
        if (!cancelled) {
          setAvailable(res.ok);
          if (res.ok) {
            const title = res.headers.get("x-track-title") || "Portfolio Theme";
            const artist = res.headers.get("x-track-artist") || "";
            setTrack({ title, artist });
          }
        }
      } catch {
        if (!cancelled) setAvailable(false);
      } finally {
        if (!cancelled) setChecked(true);
      }
    };
    check();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = muted ? 0 : volume;
    }
  }, [volume, muted]);

  useEffect(() => {
    return () => {
      ctxRef.current?.close().catch(() => {});
    };
  }, []);

  const start = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!ctxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const source = ctx.createMediaElementSource(audio);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      source.connect(analyser);
      analyser.connect(ctx.destination);
      ctxRef.current = ctx;
      analyserRef.current = analyser;
    }
    await ctxRef.current.resume();
    try {
      await audio.play();
      setPlaying(true);
      animateBars();
    } catch {
      setPlaying(false);
    }
  };

  const animateBars = () => {
    const analyser = analyserRef.current;
    if (!analyser) return;
    const data = new Uint8Array(analyser.frequencyBinCount);
    const loop = () => {
      if (!playingRef.current) return;
      analyser.getByteFrequencyData(data);
      barsRef.current.forEach((bar, i) => {
        if (!bar) return;
        const v = data[i % data.length] / 255;
        bar.style.transform = `scaleY(${Math.max(0.15, v)})`;
      });
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  };

  const toggle = () => {
    if (playing) {
      audioRef.current?.pause();
      setPlaying(false);
      barsRef.current.forEach((bar) => {
        if (bar) bar.style.transform = "scaleY(0.3)";
      });
    } else {
      start();
    }
  };

  if (!checked || !available) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: hidden ? 96 : 0 }}
      transition={{ delay: hidden ? 0 : 1, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-6 right-6 z-[90]"
    >
      <div
        className="glass-card flex items-center gap-3 rounded-full py-2 pl-3 pr-4 shadow-lg"
        role="region"
        aria-label="Background music player"
      >
        <button
          onClick={toggle}
          aria-label={playing ? "Pause music" : "Play music"}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--gold-dim)] text-[var(--gold)] transition-colors hover:bg-[var(--glow)]"
        >
          {playing ? (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <rect x="5" y="4" width="4" height="16" rx="1" />
              <rect x="15" y="4" width="4" height="16" rx="1" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
              <path d="M7 4.5v15l13-7.5-13-7.5z" />
            </svg>
          )}
        </button>

        <div className="flex h-6 items-end gap-[3px]" aria-hidden>
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              ref={(el) => {
                barsRef.current[i] = el;
              }}
              className="block w-[3px] rounded-full bg-[var(--gold)]"
              style={{
                height: "100%",
                transform: "scaleY(0.3)",
                transformOrigin: "bottom",
                transition: "transform 0.12s ease",
                animation: playing ? `soundwave 1s ease-in-out ${i * 0.12}s infinite` : "none",
              }}
            />
          ))}
        </div>

        <div className="hidden min-w-0 sm:block">
          <p className="truncate text-[11px] font-medium text-[var(--foreground)]">{track?.title}</p>
          {track?.artist ? <p className="truncate text-[10px] text-[var(--muted)]">{track.artist}</p> : null}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <button
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? "Unmute" : "Mute"}
            className="text-[var(--muted)] transition-colors hover:text-[var(--gold)]"
          >
            {muted ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M11 5L6 9H2v6h4l5 4V5zM22 9l-6 6M16 9l6 6" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
            )}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => {
              setVolume(Number(e.target.value));
              setMuted(false);
            }}
            aria-label="Volume"
            className="h-1 w-16 cursor-pointer appearance-none rounded-full bg-[var(--border-soft)] accent-[var(--gold)]"
          />
        </div>
      </div>

      <audio ref={audioRef} src="/api/media/music" loop preload="none" />
    </motion.div>
  );
}
