"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { Content } from "@/lib/types";
import Reveal from "@/components/Reveal";
import SectionDivider from "@/components/SectionDivider";
import SectionCurtain from "@/components/SectionCurtain";
import FluidField from "@/components/FluidField";
import WaveBand from "@/components/WaveBand";
import GlowOrb from "@/components/sections/GlowOrb";
import GoldDust from "@/components/GoldDust";
import SplitChars from "@/components/SplitChars";

export default function Closing({ content }: { content: Content }) {
  const { profile, contact } = content;
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });
  const endScale = useTransform(scrollYProgress, [0.35, 1], [0.97, 1]);
  const endOpacity = useTransform(scrollYProgress, [0.35, 0.7], [0.55, 1]);

  return (
    <section
      id="closing"
      ref={sectionRef}
      className="relative overflow-hidden bg-[var(--forest)] text-[#f7f3e9]"
      aria-label="Closing"
    >
      <SectionCurtain color="var(--section-bg)" variant="layered" />
      <WaveBand className="absolute inset-x-0 top-0 text-[#f7f3e9]" />
      <WaveBand flip className="absolute inset-x-0 bottom-0 text-[#f7f3e9]" />
      <span
        aria-hidden="true"
        className="halo left-[calc(50%-300px)] top-[16%] hidden h-[600px] w-[600px] md:block"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: "var(--topo-image)",
          backgroundSize: "900px 900px",
        }}
      />
      <div aria-hidden="true" className="aurora">
        <span />
        <span />
        <span />
      </div>
      <FluidField
        opacity={0.5}
        colors={[
          "rgba(182, 154, 98, 0.6)",
          "rgba(112, 45, 58, 0.55)",
          "rgba(212, 184, 126, 0.4)",
          "rgba(52, 76, 61, 0.5)",
        ]}
      />
      <GlowOrb className="left-1/2 top-24 h-[380px] w-[380px] -translate-x-1/2 opacity-40" />
      <GoldDust density={30} />
      <motion.div
        style={reduce ? undefined : { scale: endScale, opacity: endOpacity }}
        className="relative mx-auto max-w-3xl px-6 py-24 text-center md:py-28"
      >
        <Reveal blur={false}>
          <p className="font-label text-[11px] font-semibold uppercase tracking-[0.4em] text-[var(--gold-soft)]">
            <SplitChars text="Payapang Pagtatapos" delay={0.1} stagger={0.035} />
          </p>
        </Reveal>
        <Reveal delay={0.12}>
          <blockquote className="mt-8 font-quote text-3xl italic leading-snug md:text-4xl">
            <SplitChars
              text="“Ang hindi marunong magmahal sa sariling wika, ay masahol pa sa malansang isda.”"
              delay={0.2}
              stagger={0.014}
            />
          </blockquote>
        </Reveal>
        <Reveal delay={0.22} blur={false}>
          <p className="mt-5 font-label text-xs font-semibold uppercase tracking-[0.3em] text-[#f7f3e9]/70">
            — Gat Jose Rizal
          </p>
        </Reveal>
        <SectionDivider className="mt-12" />
        <Reveal delay={0.35}>
          <p className="quote-shimmer-dark mt-10 font-quote text-xl italic">
            {profile.tagline}
          </p>
        </Reveal>
      </motion.div>

      <div className="relative border-t border-[#f7f3e9]/15">
        <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-4 px-6 py-8 text-center">
          <a
            href="#home"
            aria-label="Return to top"
            className="group flex h-11 w-11 items-center justify-center rounded-full border border-[var(--gold)]/60 text-[var(--gold-soft)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--gold)] hover:bg-[rgba(182,154,98,0.12)] hover:text-[#f7f3e9]"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
            >
              <path d="M12 19V5m-7 7 7-7 7 7" />
            </svg>
          </a>
          <p className="font-label text-[11px] font-medium uppercase tracking-[0.25em] text-[#f7f3e9]/70">
            {profile.subject} &middot; {profile.gradeSection} &middot; S.Y. {profile.schoolYear}
          </p>
          <p className="font-label text-[11px] text-[#f7f3e9]/50">
            {contact.footerText ||
              `© ${new Date().getFullYear()} ${profile.fullName}. All Rights Reserved.`}
          </p>
        </div>
      </div>
    </section>
  );
}
