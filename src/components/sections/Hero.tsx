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
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden"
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
        <div className="absolute inset-0 bg-[#17110d]/45" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[var(--section-bg)]" />
      </div>

      <div className="relative z-10 mx-auto flex h-full max-w-[1100px] flex-col justify-end px-6 pb-24 md:pb-28">
        <motion.p
          initial={reduce ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-label text-[11px] font-semibold uppercase tracking-[0.45em] text-[var(--gold-soft)]"
        >
          Akademikong Portfolio &middot; S.Y. {profile.schoolYear}
        </motion.p>

        <motion.h1
          initial={reduce ? undefined : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 font-serif text-[13vw] font-bold leading-[0.95] tracking-tight text-[#f7f3e9] sm:text-7xl md:text-[92px]"
        >
          PILING LARANG
        </motion.h1>

        <motion.p
          initial={reduce ? undefined : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-3 font-quote text-2xl italic text-[#f7f3e9]/90 md:text-3xl"
        >
          {profile.filipinoTagline}
        </motion.p>

        <motion.div
          initial={reduce ? undefined : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.8 }}
          className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 font-label text-[11px] font-semibold uppercase tracking-[0.3em] text-[#f7f3e9]/80"
        >
          <span>{profile.fullName}</span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[var(--gold)]" />
          <span>{profile.gradeSection}</span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[var(--gold)]" />
          <span>{profile.school}</span>
        </motion.div>

        <motion.div
          initial={reduce ? undefined : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.8 }}
          className="mt-9"
        >
          <a href="#toc" className="btn-accent">
            Explore My Portfolio
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#toc"
        aria-label="Scroll to table of contents"
        initial={reduce ? undefined : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2"
      >
        <span className="flex h-9 w-6 items-start justify-center rounded-full border border-[#f7f3e9]/40 p-1.5">
          <span className="h-2 w-1 animate-bounce rounded-full bg-[#f7f3e9]/80" />
        </span>
      </motion.a>
    </section>
  );
}
