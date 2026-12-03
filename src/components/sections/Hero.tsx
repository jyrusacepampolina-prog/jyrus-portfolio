"use client";

import { motion } from "framer-motion";
import type { Content } from "@/lib/types";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function Hero({ content }: { content: Content }) {
  const { profile } = content;
  return (
    <section id="home" className="relative flex min-h-screen items-center px-5 pt-28 pb-20 md:px-8">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p
            {...fade(0.1)}
            className="mb-6 text-[11px] font-medium tracking-[0.4em] text-[var(--gold)] uppercase"
          >
            {profile.subject} · S.Y. {profile.schoolYear}
          </motion.p>

          <motion.h1
            {...fade(0.25)}
            className="font-display text-5xl leading-[1.05] text-[var(--foreground)] sm:text-6xl lg:text-7xl"
          >
            {profile.fullName}
          </motion.h1>

          <motion.div {...fade(0.4)} className="mt-6 space-y-2">
            <p className="text-sm font-medium tracking-[0.25em] text-[var(--foreground)] uppercase">
              {profile.gradeSection}
            </p>
            <p className="text-sm tracking-[0.15em] text-[var(--muted)] uppercase">
              {profile.school}
            </p>
          </motion.div>

          <motion.div {...fade(0.55)} className="mt-10">
            <p className="font-serif text-2xl font-light text-[var(--gold-soft)] italic md:text-3xl">
              &ldquo;{profile.tagline}&rdquo;
            </p>
            <p className="mt-3 font-serif text-base italic text-[var(--muted)]">
              {profile.filipinoTagline}
            </p>
          </motion.div>

          <motion.div {...fade(0.7)} className="mt-12 flex flex-wrap items-center gap-4">
            <a
              href="#about"
              className="group relative inline-flex items-center gap-3 rounded-full border border-[var(--gold-dim)] bg-[var(--glow)] px-8 py-3.5 text-sm font-medium tracking-[0.15em] text-[var(--gold)] uppercase transition-all duration-500 hover:border-[var(--gold)] hover:bg-[var(--gold-dim)]"
            >
              Explore Portfolio
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="transition-transform duration-500 group-hover:translate-y-0.5"
              >
                <path d="M12 5v14M19 12l-7 7-7-7" />
              </svg>
            </a>
            <a
              href="#activities"
              className="rounded-full border border-[var(--border-soft)] px-8 py-3.5 text-sm font-medium tracking-[0.15em] text-[var(--muted)] uppercase transition-colors hover:border-[var(--gold-dim)] hover:text-[var(--foreground)]"
            >
              View Activities
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm lg:max-w-none"
        >
          <div
            aria-hidden
            className="absolute -inset-6 rounded-[2rem] opacity-60 blur-2xl"
            style={{
              background: "radial-gradient(ellipse at center, var(--glow), transparent 70%)",
            }}
          />
          <div className="animate-float-slow relative overflow-hidden rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)]">
            {profile.portrait ? (
              <img
                src={`/api/media/${profile.portrait}`}
                alt={`Portrait of ${profile.fullName}`}
                className="aspect-[4/5] w-full object-cover object-top"
                loading="eager"
              />
            ) : (
              <div
                className="flex aspect-[4/5] w-full flex-col items-center justify-center gap-4 text-center"
                style={{
                  background:
                    "linear-gradient(160deg, var(--surface) 0%, var(--background-elevated) 100%)",
                }}
              >
                <span className="flex h-24 w-24 items-center justify-center rounded-full border border-[var(--gold-dim)] font-display text-3xl tracking-[0.2em] text-[var(--gold)]">
                  JP
                </span>
                <p className="px-8 font-serif text-sm italic text-[var(--muted)]">
                  Portrait space reserved.
                  <br />
                  Ang larawan ay idadagdag ng may-akda.
                </p>
              </div>
            )}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-[1.75rem]"
              style={{
                background:
                  "linear-gradient(200deg, rgba(245,242,236,0.05) 0%, transparent 40%, rgba(8,8,8,0.4) 100%)",
              }}
            />
          </div>
          <div
            aria-hidden
            className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-[1.75rem] border border-[var(--gold-dim)]"
          />
        </motion.div>
      </div>
    </section>
  );
}
