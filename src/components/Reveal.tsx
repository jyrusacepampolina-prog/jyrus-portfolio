"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type Direction = "up" | "left" | "right";

const OFFSETS: Record<Direction, { x: number; y: number }> = {
  up: { x: 0, y: 26 },
  left: { x: -34, y: 12 },
  right: { x: 34, y: 12 },
};

export default function Reveal({
  children,
  delay = 0,
  y,
  className,
  direction = "up",
  blur = true,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  direction?: Direction;
  blur?: boolean;
}) {
  const reduce = useReducedMotion();
  const offset = OFFSETS[direction];
  const hidden = reduce
    ? undefined
    : { opacity: 0, x: offset.x, y: y ?? offset.y, filter: blur ? "blur(6px)" : "blur(0px)" };

  return (
    <motion.div
      className={className}
      initial={hidden}
      whileInView={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
