"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function SectionDivider({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`mx-auto flex max-w-[220px] items-center justify-center gap-3 ${className}`}
    >
      <motion.span
        className="h-px flex-1 origin-right bg-[rgba(182,154,98,0.55)]"
        initial={reduce ? undefined : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
      <motion.span
        className="glow-pulse h-2 w-2 rotate-45 rounded-[2px] bg-[rgba(182,154,98,0.75)]"
        initial={reduce ? undefined : { scale: 0, rotate: 45 }}
        whileInView={{ scale: 1, rotate: 45 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ delay: 0.35, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      />
      <motion.span
        className="h-px flex-1 origin-left bg-[rgba(182,154,98,0.55)]"
        initial={reduce ? undefined : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />
    </div>
  );
}
