"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { Content } from "@/lib/types";

export default function Hero({ content }: { content: Content }) {
  const reduce = useReducedMotion();
  const { profile } = content;
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], [0, 130]);
  const bgScale = useTransform(scrollY, [0, 700], [1.06, 1]);

  return (
    <section
      id="home"
      className="relative h-[100svh] min-h-[560px] w-full overflow-hidden"
      aria-label="Home"
    >
      <div className="absolute inset-0">
        <motion.div
          className="h-full w-full"
          style={reduce ? undefined : { y: bgY, scale: bgScale }}
        >
          <img
            src={profile.heroImage ? `/api/media/${profile.heroImage}` : "/hero-default.jpeg"}
            alt=""
            className="animate-hero-zoom h-full w-full object-cover object-center"
          />
        </motion.div>
        <div className="absolute inset-0 bg-[#030713]/25" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[var(--section-bg)]" />
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={reduce ? undefined : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2"
      >
        <span className="flex h-9 w-6 items-start justify-center rounded-full border border-white/30 p-1.5">
          <span className="h-2 w-1 animate-bounce rounded-full bg-white/80" />
        </span>
      </motion.a>
    </section>
  );
}
