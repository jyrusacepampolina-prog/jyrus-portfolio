"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { ReactNode } from "react";

export default function TiltCard({
  children,
  className,
  maxTilt = 7,
}: {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const reduce = useReducedMotion();
  const [glow, setGlow] = useState(false);

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 260, damping: 24, mass: 0.5 });
  const rotateY = useSpring(ry, { stiffness: 260, damping: 24, mass: 0.5 });

  if (reduce) return <div className={className}>{children}</div>;

  const onMove = (event: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    // Cached on enter — avoids a forced layout read on every mousemove.
    const rect = rectRef.current ?? el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    ry.set((px - 0.5) * maxTilt * 2);
    rx.set(-(py - 0.5) * maxTilt * 2);
    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
  };

  const reset = () => {
    rx.set(0);
    ry.set(0);
    rectRef.current = null;
    setGlow(false);
  };

  return (
    <div className="[perspective:900px]">
      <motion.div
        ref={ref}
        className={`tilt-card relative ${glow ? "is-glowing" : ""} ${className ?? ""}`}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d", willChange: "transform" }}
        onMouseMove={onMove}
        onMouseEnter={() => {
          rectRef.current = ref.current?.getBoundingClientRect() ?? null;
          setGlow(true);
        }}
        onMouseLeave={reset}
      >
        {children}
      </motion.div>
    </div>
  );
}
