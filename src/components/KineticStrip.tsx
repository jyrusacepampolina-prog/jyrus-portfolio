"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export default function KineticStrip({
  text,
  reverse = false,
  className = "",
}: {
  text: string;
  reverse?: boolean;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    reverse ? ["-10%", "12%"] : ["8%", "-16%"]
  );

  if (reduce) return null;

  const phrase = `${text} \u00b7 ${text} \u00b7 ${text} \u00b7 `;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`kinetic-strip relative flex items-center overflow-hidden ${className}`}
    >
      <motion.span className="kinetic-text relative w-max whitespace-nowrap font-serif font-bold" style={{ x }}>
        {phrase}
        {phrase}
      </motion.span>
    </div>
  );
}
