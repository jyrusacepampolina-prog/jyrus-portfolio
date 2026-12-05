"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

type Blob = {
  x: number;
  y: number;
  r: number;
  color: string;
  phase: number;
  orbit: number;
  drift: number;
};

const DEFAULT_PALETTE = [
  "rgba(182, 154, 98, 0.55)",
  "rgba(112, 45, 58, 0.45)",
  "rgba(52, 76, 61, 0.5)",
  "rgba(182, 154, 98, 0.3)",
];

const FRAME_MIN_INTERVAL = 1000 / 30; // cap ambient fluid at ~30fps

export default function FluidField({
  className = "",
  colors,
  opacity = 0.5,
}: {
  className?: string;
  colors?: string[];
  opacity?: number;
}) {
  const reduce = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Stable primitive key so inline color arrays never re-trigger the engine
  const colorsKey = (colors ?? []).join("|");

  useEffect(() => {
    if (reduce) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const palette = colorsKey ? colorsKey.split("|") : DEFAULT_PALETTE;

    let w = 2;
    let h = 2;
    let raf = 0;
    let running = true; // tab visible
    let visible = false; // section on screen
    let last = 0;
    let t = Math.random() * 1000;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(2, Math.round(rect.width / 3));
      h = Math.max(2, Math.round(rect.height / 3));
      canvas.width = w;
      canvas.height = h;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const blobs: Blob[] = palette.map((color, i) => ({
      x: 0.2 + 0.6 * Math.random(),
      y: 0.2 + 0.6 * Math.random(),
      r: 0.3 + 0.08 * i,
      color,
      phase: (Math.PI * 2 * i) / palette.length,
      orbit: 0.08 + 0.05 * ((i % 3) + 1),
      drift: 0.00011 + 0.00007 * i,
    }));

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      pointer.tx = e.clientX / window.innerWidth - 0.5;
      pointer.ty = e.clientY / window.innerHeight - 0.5;
    };
    const onLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);

    const frame = (now: number) => {
      raf = 0;
      if (!running || !visible) return;
      // While the PDF viewer is open it owns the screen — skip rendering
      // entirely (the loop stays alive and resumes the moment it closes).
      if (document.documentElement.hasAttribute("data-viewer-open")) {
        raf = requestAnimationFrame(frame);
        return;
      }
      if (now - last >= FRAME_MIN_INTERVAL) {
        last = now;
        t += 1;
        pointer.x += (pointer.tx - pointer.x) * 0.03;
        pointer.y += (pointer.ty - pointer.y) * 0.03;

        ctx.clearRect(0, 0, w, h);
        ctx.globalCompositeOperation = "lighter";

        const maxR = Math.max(w, h);
        for (const b of blobs) {
          const bx = (b.x + Math.cos(t * b.drift * 60 + b.phase) * b.orbit + pointer.x * 0.14) * w;
          const by = (b.y + Math.sin(t * b.drift * 52 + b.phase * 1.3) * b.orbit + pointer.y * 0.14) * h;
          const br = b.r * maxR;
          const grad = ctx.createRadialGradient(bx, by, 0, bx, by, br);
          grad.addColorStop(0, b.color);
          grad.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, w, h);
        }
      }
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (!raf && running && visible) raf = requestAnimationFrame(frame);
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

    const onVisibility = () => {
      running = !document.hidden;
      if (running) start();
      else stop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduce, colorsKey]);

  if (reduce) return null;

  // Smaller blur radius on phones — same liquid atmosphere, far less GPU work.
  const isSmall =
    typeof window !== "undefined" && window.matchMedia("(max-width: 768px)").matches;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      style={{
        opacity,
        filter: `blur(${isSmall ? 34 : 52}px) saturate(1.15)`,
        transform: "scale(1.12)",
      }}
    />
  );
}
