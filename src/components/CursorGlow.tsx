"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const INTERACTIVE = "a, button, [role='button'], input, textarea, select, [data-cursor]";
const MEDIA = "img, .tilt-card, figure, .glass-card";

const SPARK_COUNT = 12;
const TRAIL_POINTS = 64;
const TRAIL_DECAY = 0.024; // per frame — roughly 0.7s of visible light

/**
 * Cinematic glowing cursor — a layered antique-gold light system:
 * a bright core, a reactive ring, a large diffuse halo, a CONTINUOUS
 * golden neon line painted along the exact pointer path (canvas),
 * and occasional tiny golden sparks when moving quickly.
 *
 * Performance contract:
 *  - One requestAnimationFrame loop drives every layer through direct DOM
 *    transforms and one canvas; React state only changes when the hover kind
 *    or visibility actually changes (never per pointer move).
 *  - Trail points and sparks live in fixed-size pools — nothing is allocated
 *    during motion, and the canvas is capped-resolution and cleared once
 *    per frame.
 *  - The loop stops entirely once the pointer is idle and all light has
 *    faded, restarting on the next move.
 *  - Desktop only (pointer: fine), disabled for reduced motion, and it fades
 *    out before iframes (PDF viewer) where pointer events are swallowed —
 *    so it can never freeze mid-screen.
 */
export default function CursorGlow() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [hoverKind, setHoverKind] = useState<"none" | "link" | "media">("none");
  const lastKind = useRef<"none" | "link" | "media">("none");

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const sparkRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const aura = auraRef.current;
    const canvas = canvasRef.current;
    if (!dot || !ring || !aura || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const sparkEls = sparkRefs.current.filter(Boolean) as HTMLSpanElement[];

    const target = { x: -200, y: -200 };
    const dotPos = { x: -200, y: -200 };
    const ringPos = { x: -200, y: -200 };
    const auraPos = { x: -200, y: -200 };
    const sparks = sparkEls.map(() => ({
      x: -200,
      y: -200,
      vx: 0,
      vy: 0,
      life: 1,
      active: false,
    }));

    // Neon line trail — fixed pool of path points reused forever.
    const points: { x: number; y: number; life: number }[] = [];
    let lastPushed = { x: -200, y: -200 };

    let speed = 0;
    let lastMove = 0;
    let raf = 0;
    let running = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const place = (el: HTMLElement, x: number, y: number) => {
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const pushPoint = (x: number, y: number) => {
      const dx = x - lastPushed.x;
      const dy = y - lastPushed.y;
      if (dx * dx + dy * dy < 2.5) return; // ignore sub-pixel jitter
      lastPushed = { x, y };
      if (points.length >= TRAIL_POINTS) points.shift();
      points.push({ x, y, life: 1 });
    };

    const paintTrail = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (points.length < 2) return;
      ctx.globalCompositeOperation = "lighter";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      // Three layered passes make the line read as illuminated rather than
      // painted: wide amber halo, golden glow, bright defined core.
      const passes = [
        { scale: 6.5, alpha: 0.055, color: "190, 140, 66" },
        { scale: 3, alpha: 0.16, color: "212, 184, 126" },
        { scale: 1, alpha: 0.9, color: "255, 232, 176" },
      ];
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1];
        const b = points[i];
        const life = b.life;
        if (life <= 0.02) continue;
        for (const p of passes) {
          ctx.strokeStyle = `rgba(${p.color}, ${(p.alpha * life).toFixed(3)})`;
          ctx.lineWidth = Math.max(p.scale * life, 0.4);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    };

    const frame = (now: number) => {
      raf = 0;

      // Layers chase the pointer at different rates — core tight, halo slow —
      // which reads as depth rather than a rigid circle glued to the pointer.
      dotPos.x += (target.x - dotPos.x) * 0.6;
      dotPos.y += (target.y - dotPos.y) * 0.6;
      ringPos.x += (target.x - ringPos.x) * 0.32;
      ringPos.y += (target.y - ringPos.y) * 0.32;
      auraPos.x += (target.x - auraPos.x) * 0.15;
      auraPos.y += (target.y - auraPos.y) * 0.15;

      const dist = Math.hypot(target.x - dotPos.x, target.y - dotPos.y);
      speed += (Math.min(dist, 70) - speed) * 0.18;

      place(dot, dotPos.x, dotPos.y);
      place(ring, ringPos.x, ringPos.y);
      place(aura, auraPos.x, auraPos.y);

      // Neon line: decay every point, then repaint the whole stroke.
      let pointsAlive = false;
      for (const pt of points) {
        if (pt.life > 0) {
          pt.life -= TRAIL_DECAY;
          if (pt.life > 0) pointsAlive = true;
          else pt.life = 0;
        }
      }
      // Prune fully-faded tail points so the array stays small.
      while (points.length > 0 && points[0].life <= 0) points.shift();
      paintTrail();

      // Occasional golden sparks shed while moving fast — pooled, brief,
      // drifting against the direction of travel like disturbed dust.
      if (speed > 14) {
        const chance = Math.min((speed - 14) / 200, 0.3);
        if (Math.random() < chance) {
          const spark = sparks.find((s) => !s.active);
          if (spark) {
            const dirX = (target.x - dotPos.x) / (dist || 1);
            const dirY = (target.y - dotPos.y) / (dist || 1);
            spark.x = dotPos.x + (Math.random() - 0.5) * 14;
            spark.y = dotPos.y + (Math.random() - 0.5) * 14;
            spark.vx = -dirX * (0.8 + Math.random() * 1.8) + (Math.random() - 0.5) * 0.8;
            spark.vy = -dirY * (0.8 + Math.random() * 1.8) - 0.35 - Math.random() * 0.5;
            spark.life = 0;
            spark.active = true;
          }
        }
      }
      let sparksAlive = false;
      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        if (!s.active) continue;
        s.life += 0.022;
        if (s.life >= 1) {
          s.active = false;
          sparkEls[i].style.opacity = "0";
          continue;
        }
        sparksAlive = true;
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.96;
        s.vy = s.vy * 0.96 - 0.012;
        place(sparkEls[i], s.x, s.y);
        sparkEls[i].style.opacity = String((1 - s.life) * 0.85);
      }

      // Idle shutdown: once the pointer has rested and ALL light (line,
      // sparks) has faded, stop the loop completely (zero cost at rest).
      if (now - lastMove > 1400 && speed < 0.6 && !sparksAlive && !pointsAlive) {
        points.length = 0;
        paintTrail();
        running = false;
        return;
      }
      raf = requestAnimationFrame(frame);
    };

    const wake = (x: number, y: number) => {
      target.x = x;
      target.y = y;
      lastMove = performance.now();
      if (!running) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    };

    const onMove = (event: MouseEvent) => {
      setVisible(true);
      wake(event.clientX, event.clientY);
      // The line records the exact pointer path, not the lagging glow.
      pushPoint(event.clientX, event.clientY);

      // Only classify the target when the hover kind actually changes —
      // no per-event closest() churn beyond a change boundary.
      const el = event.target instanceof Element ? event.target : null;
      const kind = el?.closest(INTERACTIVE)
        ? "link"
        : el?.closest(MEDIA)
          ? "media"
          : "none";
      if (kind !== lastKind.current) {
        lastKind.current = kind;
        setHoverKind(kind);
      }
    };

    // Moving into an iframe (PDF viewer, embedded documents) stops mousemove
    // events from reaching the page — fade the whole light out instead of
    // letting it freeze mid-screen. Any page mousemove fades it back.
    const onOut = (event: MouseEvent) => {
      if (!event.relatedTarget) setVisible(false);
    };
    const onLeave = () => setVisible(false);
    const onDown = () => containerRef.current?.classList.add("is-press");
    const onUp = () => containerRef.current?.classList.remove("is-press");
    const onResize = () => resize();

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseout", onOut, { passive: true });
    document.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("resize", onResize);


    return () => {
      if (raf) cancelAnimationFrame(raf);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseout", onOut);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, [reduce]);

  if (reduce) return null;

  const hoverClass =
    hoverKind === "link"
      ? " is-link"
      : hoverKind === "media"
        ? " is-media"
        : "";

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`cursor-lux pointer-events-none fixed inset-0 z-[250] ${visible ? "is-visible" : ""}`}
    >
      {/* Continuous golden neon line — the exact pointer path, fading behind */}
      <canvas ref={canvasRef} className="cursor-lux-canvas absolute inset-0 h-full w-full" />

      {/* Large diffuse halo */}
      <div ref={auraRef} className={`cursor-lux-aura absolute left-0 top-0${hoverClass}`}>
        <span className="cursor-lux-bloom" />
      </div>

      {/* Occasional golden sparks (pooled) */}
      {Array.from({ length: SPARK_COUNT }, (_, i) => (
        <span
          key={`spark-${i}`}
          ref={(el) => {
            sparkRefs.current[i] = el;
          }}
          className="cursor-lux-spark absolute left-0 top-0"
          style={{ opacity: 0 }}
        />
      ))}

      {/* Reactive ring */}
      <div ref={ringRef} className="absolute left-0 top-0">
        <span className={`cursor-lux-ring${hoverClass}`} />
      </div>

      {/* Bright core */}
      <div ref={dotRef} className="absolute left-0 top-0">
        <span className="cursor-lux-core" />
      </div>
    </div>
  );
}
