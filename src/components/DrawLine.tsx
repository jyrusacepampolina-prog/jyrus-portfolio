"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function DrawLine({
  orientation = "horizontal",
  className,
  delay = 0,
}: {
  orientation?: "horizontal" | "vertical";
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const hidden = reduce
    ? undefined
    : orientation === "horizontal"
      ? { scaleX: 0 }
      : { scaleY: 0 };

  return (
    <motion.div
      aria-hidden="true"
      className={className}
      style={{
        transformOrigin: orientation === "horizontal" ? "left center" : "center top",
        willChange: "transform",
      }}
      initial={hidden}
      whileInView={orientation === "horizontal" ? { scaleX: 1 } : { scaleY: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    />
  );
}
