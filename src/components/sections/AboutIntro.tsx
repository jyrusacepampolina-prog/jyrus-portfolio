"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { Content } from "@/lib/types";
import PortraitFrame from "@/components/sections/PortraitFrame";
import Reveal from "@/components/Reveal";
import GlowOrb from "@/components/sections/GlowOrb";
import MorphBlob from "@/components/MorphBlob";
import FluidField from "@/components/FluidField";
import SplitChars from "@/components/SplitChars";
import Magnetic from "@/components/Magnetic";

export default function AboutIntro({ content }: { content: Content }) {
  const { profile } = content;
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [26, 0]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);

  return (
    <div ref={ref} className="relative mx-auto max-w-[1100px] px-6 pb-24 pt-28">
      <div aria-hidden="true" className="aurora opacity-60">
        <span />
        <span />
        <span />
      </div>
      <FluidField
        opacity={0.42}
        colors={[
          "rgba(182, 154, 98, 0.4)",
          "rgba(112, 45, 58, 0.22)",
          "rgba(52, 76, 61, 0.26)",
          "rgba(233, 224, 209, 0.4)",
        ]}
      />
      <span
        aria-hidden="true"
        className="halo left-[calc(50%-230px)] top-[30%] hidden h-[460px] w-[460px] lg:block"
      />
      <GlowOrb className="left-[-180px] top-[-60px] h-[360px] w-[360px] opacity-50" />
      <MorphBlob
        className="left-[-170px] top-[320px] hidden h-[430px] w-[430px] lg:block"
        color="rgba(112, 45, 58, 0.07)"
      />
      <span
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute right-[7%] top-24 hidden h-3 w-3 md:block"
      >
        <span className="block h-full w-full rotate-45 rounded-[2px] border border-[var(--gold)] opacity-60" />
      </span>
      <span
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute left-[4%] top-[46%] hidden h-14 w-14 rounded-full border border-[var(--gold)]/25 lg:block"
        style={{ animationDelay: "-2.6s" }}
      />
      <span
        aria-hidden="true"
        className="animate-float-slow pointer-events-none absolute bottom-16 right-[12%] hidden h-2 w-2 rounded-full bg-[var(--gold)] opacity-50 lg:block"
        style={{ animationDelay: "-4.4s" }}
      />
      <Reveal>
        <p className="text-center font-label text-[11px] uppercase tracking-[0.35em] text-[var(--gold-soft)]">
          <SplitChars text="Tungkol sa Akin" />
        </p>
        <h2 className="title-shimmer mt-4 text-center font-serif text-[40px] font-bold leading-tight text-[var(--fg)] sm:text-[44px]">
          <SplitChars text="About Me" delay={0.1} stagger={0.028} />
        </h2>
      </Reveal>

      <div className="mt-20 grid items-start gap-12 lg:grid-cols-[1fr_1.05fr_0.85fr] lg:gap-10">
        <Reveal className="order-2 lg:order-1" delay={0.05}>
          <div>
          <h3 className="font-serif text-[42px] font-bold leading-[1.1] tracking-tight sm:text-[48px]">
            <span className="text-[var(--accent-soft)]">
              <SplitChars text="Hi, I’m" delay={0.1} stagger={0.03} />
            </span>
            <SplitChars
              text={profile.fullName}
              delay={0.35}
              stagger={0.028}
              className="mt-1 block text-[var(--fg)]"
            />
          </h3>
          <Magnetic className="mt-9">
          <a
            href={content.archive.pdf ? `/api/media/${content.archive.pdf}` : "#archive"}
            className="btn-accent"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
              <path d="M14 2v6h6M9 15h6M9 11h2" />
            </svg>
            View CV
          </a>
          </Magnetic>
          </div>
        </Reveal>

        <Reveal className="order-1 flex justify-center lg:order-2" delay={0.15}>
          <motion.div
            className="flex justify-center"
            style={
              reduce
                ? undefined
                : {
                    y: portraitY,
                    scale: portraitScale,
                    transformPerspective: 900,
                  }
            }
          >
            <PortraitFrame
              src={profile.portrait ? `/api/media/${profile.portrait}` : "/portrait-default.jpeg"}
              alt={`Portrait of ${profile.fullName}`}
            />
          </motion.div>
        </Reveal>

        <Reveal className="order-3" delay={0.25}>
          <div className="glass-card card-sheen relative rounded-3xl p-7 md:p-8">
          <span
            aria-hidden="true"
            className="absolute left-7 top-0 h-px w-20 bg-gradient-to-r from-[var(--gold)] to-transparent md:left-8"
          />
          <span
            aria-hidden="true"
            className="absolute right-7 top-0 h-px w-20 bg-gradient-to-l from-[var(--gold)] to-transparent md:right-8"
          />
          <p className="text-[15px] leading-[1.85] text-[var(--fg-muted)]">{profile.aboutIntro}</p>
          <p className="mt-5 text-[15px] leading-[1.85] text-[var(--fg-muted)]">{profile.goals}</p>
          <Magnetic className="mt-9">
          <a href="#portfolio" className="btn-accent">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m8 6-6 6 6 6M16 6l6 6-6 6" />
            </svg>
            View Projects
          </a>
          </Magnetic>
          </div>
        </Reveal>
      </div>

    </div>
  );
}
