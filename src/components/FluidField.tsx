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

  useEffect(() => {
    if (reduce) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const palette =
      colors ?? [
        "rgba(182, 154, 98, 0.55)",
        "rgba(112, 45, 58, 0.45)",
        "rgba(52, 76, 61, 0.5)",
        "rgba(182, 154, 98, 0.3)",
      ];

    let w = 2;
    let h = 2;
    let raf = 0;
    let running = true;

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

    const onVisibility = () => {
      running = !document.hidden;
      if (running) raf = requestAnimationFrame(frame);
    };
    document.addEventListener("visibilitychange", onVisibility);

    let t = Math.random() * 1000;
    const frame = () => {
      if (!running) return;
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
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduce, colors]);

  if (reduce) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      style={{
        opacity,
        filter: "blur(52px) saturate(1.15)",
        transform: "scale(1.12)",
      }}
    />
  );
}
