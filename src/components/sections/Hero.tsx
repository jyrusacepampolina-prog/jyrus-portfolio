"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { Content } from "@/lib/types";

export default function Hero({ content }: { content: Content }) {
  const reduce = useReducedMotion();
  const { profile } = content;

  const fadeUp = (delay: number) => ({
    initial: reduce ? undefined : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0" aria-hidden="true">
        {profile.heroImage ? (
          <>
            <img
              src={`/api/media/${profile.heroImage}`}
              alt=""
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-[#050b19]/70" />
          </>
        ) : (
          <>
            <div className="topo-hero absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-20%,#12234d_0%,#050b19_62%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(48,101,242,0.22)_0%,transparent_55%)]" />
          </>
        )}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#050b19]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 pt-28 pb-20 text-center">
        <motion.p
          {...fadeUp(0.1)}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-soft)]"
        >
          {profile.school}
        </motion.p>

        <motion.h1
          {...fadeUp(0.22)}
          className="text-balance text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          {profile.fullName}
        </motion.h1>

        <motion.p
          {...fadeUp(0.34)}
          className="mt-5 text-base font-semibold uppercase tracking-[0.3em] text-white/60"
        >
          {profile.gradeSection} · {profile.subject}
        </motion.p>

        <motion.p
          {...fadeUp(0.44)}
          className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/75"
        >
          &ldquo;{profile.tagline}&rdquo;
          <span className="mt-2 block text-sm text-white/50">
            {profile.filipinoTagline}
          </span>
        </motion.p>

        <motion.div
          {...fadeUp(0.56)}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link href="/portfolio" className="btn-accent">
            View Portfolio
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white/85 transition hover:border-white/40 hover:bg-white/5"
          >
            About Me
          </Link>
        </motion.div>
      </div>

      <motion.div
        aria-hidden="true"
        initial={reduce ? undefined : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-1.5">
          <span className="h-2 w-1 animate-bounce rounded-full bg-[var(--accent)]" />
        </div>
      </motion.div>
    </section>
  );
}
