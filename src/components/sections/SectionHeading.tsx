"use client";

import { motion, useReducedMotion } from "framer-motion";
import Reveal from "@/components/Reveal";
import DrawLine from "@/components/DrawLine";
import SplitChars from "@/components/SplitChars";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  numeral,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  numeral?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <Reveal className="relative mb-12 md:mb-16">
      <motion.div
        initial={reduce ? undefined : { opacity: 0, rotateX: 14, y: 34, scale: 0.97 }}
        whileInView={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-15%" }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        style={reduce ? undefined : { transformPerspective: 900 }}
        className="relative"
      >
        {numeral ? (
          <span
            aria-hidden="true"
            className="section-numeral pointer-events-auto absolute -top-14 right-0 hidden font-serif text-[150px] font-bold leading-none opacity-70 md:block"
          >
            {numeral}
          </span>
        ) : null}
        <p className="mb-3 font-label text-[11px] font-semibold tracking-[0.35em] text-[var(--gold)] uppercase">
          <SplitChars text={eyebrow} />
        </p>
        <h2 className="title-shimmer font-serif text-4xl font-light md:text-5xl">
          <SplitChars text={title} delay={0.1} stagger={0.022} />
        </h2>
        {subtitle ? (
          <p className="mt-4 max-w-2xl font-serif text-lg italic text-[var(--muted)]">{subtitle}</p>
        ) : null}
        <DrawLine className="hairline mt-8 w-full max-w-xs" delay={0.15} />
      </motion.div>
    </Reveal>
  );
}
