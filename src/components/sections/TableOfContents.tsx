"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Reveal from "@/components/Reveal";
import SplitChars from "@/components/SplitChars";
import GoldDust from "@/components/GoldDust";

const ITEMS = [
  { n: "01", label: "About Me", fil: "Tungkol sa Akin", href: "#about" },
  { n: "02", label: "Academic Outputs", fil: "Mga Gawain", href: "#portfolio" },
  { n: "03", label: "Learning Journey", fil: "Lakbay ng Pagkatuto", href: "#journey" },
  { n: "04", label: "Reflection", fil: "Repleksyon", href: "#reflections" },
  { n: "05", label: "Portfolio Archive", fil: "Arkibo", href: "#archive" },
  { n: "06", label: "Contact", fil: "Makipag-ugnayan", href: "#contact" },
];

function Heading() {
  return (
    <div>
      <p className="font-label text-[11px] font-semibold uppercase tracking-[0.4em] text-[var(--gold)]">
        <SplitChars text="Table of Contents" />
      </p>
      <h2 className="title-shimmer mt-3 font-serif text-4xl font-bold md:text-5xl">
        <SplitChars text="Mga Nilalaman" delay={0.1} stagger={0.022} />
      </h2>
    </div>
  );
}

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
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
      className={className}
    >
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

export default function TableOfContents() {
  const reduce = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState(0);
  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0.06, 0.94], [0, -shift]);

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      setShift(Math.max(0, track.scrollWidth - window.innerWidth + 48));
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <section
      id="toc"
      className="topo-section relative z-10 -mt-24 rounded-t-[44px] shadow-[0_-24px_60px_rgba(23,17,13,0.18)]"
      aria-label="Table of contents"
    >
      <GoldDust density={22} />
      <div className="mx-auto max-w-[1100px] px-6 pb-24 pt-24 lg:hidden">
        <Heading />
        <ol className="mt-12 border-y border-[var(--surface-border)]">
          {ITEMS.map((item, index) => (
            <li key={item.n} className="border-b border-[var(--surface-border)] last:border-b-0">
              <Reveal delay={index * 0.06} y={14} blur={false}>
                <a
                  href={item.href}
                  className="hover-sweep group relative flex items-center justify-between gap-6 px-2 py-5 transition-colors duration-200 md:py-6"
                >
                  <span className="flex min-w-0 items-baseline gap-6">
                    <span className="font-label text-xs font-semibold tracking-[0.2em] text-[var(--gold)]">
                      {item.n}
                    </span>
                    <span className="truncate font-serif text-xl text-[var(--fg)] transition-colors duration-200 group-hover:text-[var(--accent)] md:text-2xl">
                      {item.label}
                    </span>
                  </span>
                  <span className="flex flex-none items-center gap-4">
                    <span className="hidden font-label text-[10px] font-medium uppercase tracking-[0.3em] text-[var(--fg-soft)] sm:inline">
                      {item.fil}
                    </span>
                    <ArrowIcon className="text-[var(--fg-faint)] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[var(--accent)]" />
                  </span>
                </a>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      {!reduce ? (
        <div ref={wrapRef} className="relative hidden lg:block" style={{ height: "270vh" }}>
          <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
            <div className="mx-auto w-full max-w-[1100px] px-6">
              <Heading />
            </div>
            <motion.div
              ref={trackRef}
              style={{ x }}
              className="mt-14 flex w-max items-stretch gap-7 pl-[max(1.5rem,calc((100vw-1100px)/2+1.5rem))] pr-12"
            >
              {ITEMS.map((item) => (
                <a
                  key={item.n}
                  href={item.href}
                  className="hover-sweep card-sheen glass-card group relative flex h-[340px] w-[360px] flex-none flex-col justify-between overflow-hidden rounded-3xl p-8 transition-all duration-300 hover:-translate-y-2"
                >
                  <span className="section-numeral pointer-events-auto absolute right-5 top-4 font-serif text-[92px] font-bold leading-none opacity-60">
                    {item.n}
                  </span>
                  <span className="relative font-label text-[11px] font-semibold uppercase tracking-[0.3em] text-[var(--gold)]">
                    Kabanata {item.n}
                  </span>
                  <span className="relative">
                    <span className="block font-serif text-3xl font-bold leading-tight text-[var(--fg)] transition-colors duration-300 group-hover:text-[var(--accent)]">
                      {item.label}
                    </span>
                    <span className="mt-2 block font-label text-[11px] font-medium uppercase tracking-[0.3em] text-[var(--fg-soft)]">
                      {item.fil}
                    </span>
                    <span className="mt-6 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--surface-border)] text-[var(--fg-soft)] transition-all duration-300 group-hover:border-[var(--gold)] group-hover:bg-[rgba(182,154,98,0.12)] group-hover:text-[var(--accent)]">
                      <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </span>
                </a>
              ))}
            </motion.div>
            <div className="mx-auto mt-14 w-full max-w-[1100px] px-6">
              <div className="h-px w-full bg-[var(--surface-border)]">
                <motion.span
                  className="block h-px origin-left bg-[var(--gold)]"
                  style={{ scaleX: scrollYProgress }}
                />
              </div>
              <p className="mt-4 text-center font-label text-[10px] font-medium uppercase tracking-[0.35em] text-[var(--fg-faint)]">
                I-scroll upang tuklasin
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
