"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

export default function ClickRipples() {
  const reduce = useReducedMotion();
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const idRef = useRef(0);

  useEffect(() => {
    if (reduce) return;
    const timers = new Set<number>();
    const onDown = (e: PointerEvent) => {
      const id = ++idRef.current;
      setRipples((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      const timer = window.setTimeout(() => {
        setRipples((prev) => prev.filter((p) => p.id !== id));
        timers.delete(timer);
      }, 900);
      timers.add(timer);
    };
    window.addEventListener("pointerdown", onDown);
    return () => {
      window.removeEventListener("pointerdown", onDown);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [reduce]);

  if (reduce) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[230]">
      {ripples.map((r) => (
        <span key={r.id} className="click-ripple" style={{ left: r.x, top: r.y }} />
      ))}
    </div>
  );
}
