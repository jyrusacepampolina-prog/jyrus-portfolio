"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function SpideyPhoto({ src }: { src: string }) {
  const reduce = useReducedMotion();

  return (
    <div className={reduce ? "" : "animate-float-slow"}>
      <motion.div
        initial={reduce ? undefined : { opacity: 0, y: 26, scale: 0.92 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        whileHover={reduce ? undefined : { scale: 1.06, rotate: -2 }}
        whileTap={reduce ? undefined : { scale: 0.97 }}
        className="group relative"
      >
        <span
          aria-hidden="true"
          className="absolute -inset-3 rounded-[28px] bg-[radial-gradient(circle_at_50%_45%,rgba(53,101,240,0.35),transparent_70%)] opacity-60 blur-lg transition-opacity duration-500 group-hover:opacity-100"
        />
        <img
          src={src}
          alt="Spider-Man in a Santa hat"
          loading="lazy"
          className="relative w-52 rounded-2xl border border-[var(--surface-border)] shadow-[0_24px_54px_-20px_rgba(53,101,240,0.55)] sm:w-56"
        />
      </motion.div>
    </div>
  );
}
