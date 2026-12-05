"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

type Particle = {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  phase: number;
  alpha: number;
};

const FRAME_MIN_INTERVAL = 1000 / 30; // cap ambient dust at ~30fps

export default function GoldDust({ density = 42 }: { density?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let raf = 0;
    let visible = false; // section on screen
    let last = 0;
    let particles: Particle[] = [];

    const resize = () => {
      // Dust specks are soft glowing dots — they don't need retina-sharp
      // backing pixels. Tall sections (the archive spans several thousand
      // px) would otherwise allocate a canvas of 40M+ pixels and clear all
      // of them 30x per second, so the backing store is capped to a budget.
      // The canvas still stretches to the same CSS size, so every speck
      // keeps its exact on-screen position and size.
      const MAX_BACKING_PIXELS = 2_600_000; // ≈ 10MB GPU memory
      let dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const rawPixels = width * height * dpr * dpr;
      if (rawPixels > MAX_BACKING_PIXELS) {
        dpr *= Math.sqrt(MAX_BACKING_PIXELS / rawPixels);
      }
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = Array.from({ length: density }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.6 + Math.random() * 1.8,
        speed: 0.08 + Math.random() * 0.28,
        drift: (Math.random() - 0.5) * 0.16,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.25 + Math.random() * 0.5,
      }));
    };

    const viewerOpen = () =>
      typeof document !== "undefined" &&
      document.documentElement.hasAttribute("data-viewer-open");

    const draw = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      // While the PDF viewer is open it owns the screen — skip rendering
      // entirely (the loop stays alive and resumes the moment it closes).
      if (viewerOpen()) {
        raf = requestAnimationFrame(draw);
        return;
      }
      if (now - last >= FRAME_MIN_INTERVAL) {
        last = now;
        ctx.clearRect(0, 0, width, height);
        const t = performance.now() / 1000;
        for (const p of particles) {
          p.y -= p.speed;
          p.x += p.drift + Math.sin(t * 0.6 + p.phase) * 0.08;
          if (p.y < -6) {
            p.y = height + 6;
            p.x = Math.random() * width;
          }
          const twinkle = 0.55 + 0.45 * Math.sin(t * 1.4 + p.phase);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(212, 184, 126, ${(p.alpha * twinkle).toFixed(3)})`;
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(draw);
    };

    const start = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(draw);
    };
    const stop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
        if (visible) start();
        else stop();
      },
      { rootMargin: "100px" }
    );
    io.observe(canvas);

    resize();
    window.addEventListener("resize", resize);
    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      io.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [density, reduce]);

  if (reduce) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
