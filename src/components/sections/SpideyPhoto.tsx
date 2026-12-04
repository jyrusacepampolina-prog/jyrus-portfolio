"use client";

import { motion, useReducedMotion } from "framer-motion";
import ClipReveal from "@/components/ClipReveal";

export default function SpideyPhoto({ src }: { src: string }) {
  const reduce = useReducedMotion();

  return (
    <div className={reduce ? "" : "animate-float-slow"}>
      <motion.div
        initial={reduce ? undefined : { opacity: 0, y: 26, scale: 0.92 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        whileHover={
          reduce
            ? undefined
            : { scale: 1.06, rotate: [0, 3, -3, 1.5, 0], transition: { duration: 0.65 } }
        }
        whileTap={reduce ? undefined : { scale: 0.97 }}
        className="group relative"
      >
        <span
          aria-hidden="true"
          className="absolute -inset-3 rounded-lg bg-[radial-gradient(circle_at_50%_45%,rgba(182,154,98,0.4),transparent_70%)] opacity-60 blur-lg transition-opacity duration-500 group-hover:opacity-100"
        />
        <ClipReveal className="relative rounded-md">
          <div className="card-sheen relative overflow-hidden rounded-md">
            <img
              src={src}
              alt="Spider-Man in a Santa hat"
              loading="lazy"
              className={`relative block w-52 rounded-md border border-[var(--surface-border)] sm:w-56 ${
                reduce ? "" : "glow-pulse animate-wiggle"
              }`}
            />
          </div>
        </ClipReveal>
      </motion.div>
    </div>
  );
}
