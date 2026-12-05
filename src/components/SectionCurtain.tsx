"use client";

import { motion, useReducedMotion } from "framer-motion";

type Variant = "wipe" | "diagonal" | "circle" | "layered";

const EASE = [0.76, 0, 0.24, 1] as const;

const CLIPS: Record<Exclude<Variant, "layered">, [string, string]> = {
  wipe: ["inset(0% 0% 0% 0%)", "inset(0% 0% 100% 0%)"],
  diagonal: [
    "polygon(0 0, 100% 0, 100% 100%, 0 78%)",
    "polygon(0 0, 100% 0, 100% 0%, 0 0%)",
  ],
  circle: ["circle(145% at 50% 0%)", "circle(0% at 50% 0%)"],
};

export default function SectionCurtain({
  color,
  accent = "rgba(182, 154, 98, 0.75)",
  variant = "wipe",
}: {
  color: string;
  accent?: string;
  variant?: Variant;
}) {
  const reduce = useReducedMotion();
  if (reduce) return null;

  if (variant === "layered") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[38vh]"
      >
        <motion.div
          className="absolute inset-0"
          style={{ background: accent }}
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          whileInView={{ clipPath: "inset(0% 0% 100% 0%)" }}
          viewport={{ once: true, margin: "-12%" }}
          transition={{ duration: 0.9, ease: EASE }}
        />
        <motion.div
          className="absolute inset-0"
          style={{ background: color }}
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          whileInView={{ clipPath: "inset(0% 0% 100% 0%)" }}
          viewport={{ once: true, margin: "-12%" }}
          transition={{ duration: 0.9, delay: 0.18, ease: EASE }}
        />
        <motion.span
          className="curtain-edge"
          initial={{ top: "100%" }}
          whileInView={{ top: "0%" }}
          viewport={{ once: true, margin: "-12%" }}
          transition={{ duration: 0.9, delay: 0.18, ease: EASE }}
        />
      </div>
    );
  }

  const [from, to] = CLIPS[variant];

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[38vh]"
      style={{ background: color }}
      initial={{ clipPath: from }}
      whileInView={{ clipPath: to }}
      viewport={{ once: true, margin: "-12%" }}
      transition={{ duration: 1, ease: EASE }}
    >
      {variant === "wipe" ? (
        <motion.span
          className="curtain-edge"
          initial={{ top: "100%" }}
          whileInView={{ top: "0%" }}
          viewport={{ once: true, margin: "-12%" }}
          transition={{ duration: 1, ease: EASE }}
        />
      ) : null}
    </motion.div>
  );
}
