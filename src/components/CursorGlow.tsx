"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const INTERACTIVE = "a, button, [role='button'], input, textarea, select, [data-cursor]";
const MEDIA = "img, .tilt-card, figure, .glass-card";

export default function CursorGlow() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [hoverKind, setHoverKind] = useState<"none" | "link" | "media">("none");
  const lastKind = useRef<"none" | "link" | "media">("none");

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const ringX = useSpring(rawX, { stiffness: 260, damping: 26, mass: 0.6 });
  const ringY = useSpring(rawY, { stiffness: 260, damping: 26, mass: 0.6 });
  const dotX = useSpring(rawX, { stiffness: 900, damping: 45, mass: 0.3 });
  const dotY = useSpring(rawY, { stiffness: 900, damping: 45, mass: 0.3 });
  const auraX = useSpring(rawX, { stiffness: 90, damping: 22, mass: 0.9 });
  const auraY = useSpring(rawY, { stiffness: 90, damping: 22, mass: 0.9 });

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (event: MouseEvent) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      setVisible(true);
      // Only classify the target when the hover kind actually changes —
      // this avoids per-event closest() scans and redundant re-renders.
      const target = event.target instanceof Element ? event.target : null;
      const kind = target?.closest(INTERACTIVE)
        ? "link"
        : target?.closest(MEDIA)
          ? "media"
          : "none";
      if (kind !== lastKind.current) {
        lastKind.current = kind;
        setHoverKind(kind);
      }
    };
    // Moving into an iframe (PDF viewer, embedded documents) stops mousemove
    // events from reaching the page — fade the custom cursor out instead of
    // letting it freeze mid-screen. Any mousemove over the page fades it back.
    const onOut = (event: MouseEvent) => {
      if (!event.relatedTarget) setVisible(false);
    };
    const onLeave = () => setVisible(false);

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseout", onOut, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseout", onOut);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [rawX, rawY, reduce]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[250]"
      style={{ opacity: visible ? 1 : 0, transition: "opacity 200ms" }}
    >
      <motion.div
        aria-hidden="true"
        className="cursor-aura absolute h-[340px] w-[340px] rounded-full"
        style={{
          x: auraX,
          y: auraY,
          translateX: "-50%",
          translateY: "-50%",
          willChange: "transform",
        }}
      />
      <motion.div
        className="absolute h-9 w-9 rounded-full border border-[var(--gold)]"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          backgroundColor:
            hoverKind === "none"
              ? "transparent"
              : hoverKind === "media"
                ? "rgba(182, 154, 98, 0.1)"
                : "rgba(182, 154, 98, 0.14)",
          willChange: "transform",
        }}
        animate={{ scale: hoverKind === "link" ? 1.6 : hoverKind === "media" ? 2.1 : 1 }}
        transition={{ type: "spring", stiffness: 320, damping: 22 }}
      />
      <motion.div
        className="absolute h-1.5 w-1.5 rounded-full bg-[var(--gold)]"
        style={{
          x: dotX,
          y: dotY,
          translateX: "-50%",
          translateY: "-50%",
          willChange: "transform",
        }}
        animate={{ opacity: hoverKind === "media" ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      />
    </div>
  );
}
