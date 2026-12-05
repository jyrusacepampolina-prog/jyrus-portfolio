"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const INTERACTIVE = "a, button, [role='button'], input, textarea, select, [data-cursor]";
const MEDIA = "img, .tilt-card, figure, .glass-card";

const TRAIL_COUNT = 12;
const SPARK_COUNT = 12;

/**
 * Cinematic glowing cursor — layered antique-gold light that follows the
 * pointer: a bright core, a reactive ring, a large diffuse halo, a fading
 * luminous trail, and occasional tiny golden sparks when moving quickly.
 *
 * Performance contract:
 *  - One requestAnimationFrame loop drives every layer through direct DOM
 *    transforms; React state only changes when the hover kind or visibility
 *    actually changes (never per pointer move).
 *  - Trail dots and sparks are fixed-size pooled elements that are reused,
 *    never allocated during motion.
 *  - The loop stops entirely once the pointer is idle and the light has
 *    settled, and restarts on the next move.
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
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const sparkRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const aura = auraRef.current;
    if (!dot || !ring || !aura) return;

    const trailEls = trailRefs.current.filter(Boolean) as HTMLSpanElement[];
    const sparkEls = sparkRefs.current.filter(Boolean) as HTMLSpanElement[];

    const target = { x: -200, y: -200 };
    const dotPos = { x: -200, y: -200 };
    const ringPos = { x: -200, y: -200 };
    const auraPos = { x: -200, y: -200 };
    const trailPos = trailEls.map(() => ({ x: -200, y: -200 }));
    const sparks = sparkEls.map(() => ({
      x: -200,
      y: -200,
      vx: 0,
      vy: 0,
      life: 1,
      active: false,
    }));

    let speed = 0;
    let lastMove = 0;
    let raf = 0;
    let running = false;

    const place = (el: HTMLElement, x: number, y: number) => {
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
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

      // Luminous trail: each dot chases the one ahead of it, so the trace
      // curves fluidly instead of snapping. Opacity rides on speed — fast
      // movement leaves a bright, expressive wake; stopping lets it settle.
      let px = dotPos.x;
      let py = dotPos.y;
      const energy = Math.min(speed / 42, 1);
      for (let i = 0; i < trailEls.length; i++) {
        const p = trailPos[i];
        p.x += (px - p.x) * 0.38;
        p.y += (py - p.y) * 0.38;
        place(trailEls[i], p.x, p.y);
        trailEls[i].style.opacity = String(
          (1 - i / TRAIL_COUNT) * energy * 0.75
        );
        px = p.x;
        py = p.y;
      }

      // Occasional golden sparks shed while moving fast — pooled, brief,
      // drifting against the direction of travel like disturbed dust.
      if (energy > 0.3) {
        const chance = Math.min((speed - 14) / 200, 0.3);
        if (Math.random() < chance) {
          const spark = sparks.find((s) => !s.active);
          if (spark) {
            const idx = sparks.indexOf(spark);
            const dirX = (target.x - dotPos.x) / (dist || 1);
            const dirY = (target.y - dotPos.y) / (dist || 1);
            spark.x = dotPos.x + (Math.random() - 0.5) * 14;
            spark.y = dotPos.y + (Math.random() - 0.5) * 14;
            spark.vx = -dirX * (0.8 + Math.random() * 1.8) + (Math.random() - 0.5) * 0.8;
            spark.vy = -dirY * (0.8 + Math.random() * 1.8) - 0.35 - Math.random() * 0.5;
            spark.life = 0;
            spark.active = true;
            void idx;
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

      // Idle shutdown: once the pointer has rested and the light settled,
      // stop the loop completely (zero cost at rest).
      if (now - lastMove > 1400 && speed < 0.6 && !sparksAlive) {
        for (const el of trailEls) el.style.opacity = "0";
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

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseout", onOut, { passive: true });
    document.addEventListener("pointerdown", onDown, { passive: true });
    document.addEventListener("pointerup", onUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseout", onOut);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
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
      {/* Large diffuse halo */}
      <div ref={auraRef} className={`cursor-lux-aura absolute left-0 top-0${hoverClass}`}>
        <span className="cursor-lux-bloom" />
      </div>

      {/* Fading luminous trail (pooled) */}
      {Array.from({ length: TRAIL_COUNT }, (_, i) => (
        <span
          key={`trail-${i}`}
          ref={(el) => {
            trailRefs.current[i] = el;
          }}
          className="cursor-lux-trail absolute left-0 top-0"
          style={{ opacity: 0 }}
        />
      ))}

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
