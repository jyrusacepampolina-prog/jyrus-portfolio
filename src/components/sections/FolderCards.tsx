"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import type { Award, Certificate, Content } from "@/lib/types";
import { requestPortfolioTab, type PortfolioTab } from "@/lib/portfolio-tab";

function AnimatedNumber({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      const raf = requestAnimationFrame(() => setDisplay(value));
      return () => cancelAnimationFrame(raf);
    }
    const controls = animate(0, value, {
      duration: 0.9,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, reduce]);

  return <span ref={ref}>{display}</span>;
}

type CardDef = {
  tab: PortfolioTab;
  label: string;
  count: number;
  previews: (string | null)[];
};

export default function FolderCards({ content }: { content: Content }) {
  const reduce = useReducedMotion();
  const published = content.activities.filter((a) => a.published);

  const cards: CardDef[] = [
    {
      tab: "projects",
      label: "Projects",
      count: published.length,
      previews: published.map((a) => a.images[0] ?? null).slice(0, 3),
    },
    {
      tab: "certificates",
      label: "Certificates",
      count: content.certificates.length,
      previews: content.certificates.map((c: Certificate) => c.image).slice(0, 3),
    },
    {
      tab: "awards",
      label: "Awards",
      count: content.awards.length,
      previews: content.awards.map((a: Award) => a.image).slice(0, 3),
    },
  ];

  return (
    <div className="mx-auto mt-20 flex max-w-4xl flex-wrap items-end justify-center gap-8 sm:gap-12">
      {cards.map((card, index) => (
        <motion.button
          key={card.tab}
          type="button"
          onClick={() => requestPortfolioTab(card.tab)}
          initial={reduce ? undefined : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: index * 0.12 }}
          whileHover={reduce ? undefined : { y: -6 }}
          aria-label={`Open ${card.label} in the portfolio (${card.count})`}
          className="group relative block w-[220px] cursor-pointer text-left"
        >
          <span
            aria-hidden="true"
            className="absolute left-3 top-0 z-0 h-10 w-16 rounded-t-xl border border-b-0 border-[var(--surface-border)] bg-[var(--surface-bg)]"
          />
          <div
            aria-hidden="true"
            className="absolute -top-5 left-8 z-10 flex h-14 w-24 items-center justify-center overflow-hidden rounded-lg border border-[var(--surface-border)] bg-[var(--surface-strong)] shadow-lg shadow-black/40 transition-transform duration-300 group-hover:-translate-y-1"
          >
            {card.previews[0] ? (
              <img
                src={`/api/media/${card.previews[0]}`}
                alt=""
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="topo-section flex h-full w-full items-center justify-center text-xs font-bold text-[var(--fg-faint)]">
                {String(card.count || 0).padStart(2, "0")}
              </span>
            )}
          </div>
          <div
            aria-hidden="true"
            className="absolute -top-3 left-20 z-20 hidden h-12 w-20 rotate-6 items-center justify-center overflow-hidden rounded-lg border border-[var(--surface-border)] bg-[var(--surface-strong)] shadow-lg shadow-black/40 sm:flex"
          >
            {card.previews[1] ? (
              <img
                src={`/api/media/${card.previews[1]}`}
                alt=""
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="topo-section flex h-full w-full items-center justify-center text-[10px] font-bold text-[var(--fg-faint)]">
                +
              </span>
            )}
          </div>

          <div className="relative z-30 mt-8 h-[120px] rounded-b-2xl rounded-tr-lg border border-[var(--surface-border)] bg-[var(--surface-bg)] p-4 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.7)] backdrop-blur-md transition-shadow duration-300 group-hover:shadow-[0_26px_54px_-18px_rgba(53,101,240,0.55)]">
            <div className="flex h-full flex-col justify-end">
              <div className="flex items-end justify-between gap-2">
                <div>
                  <p className="text-3xl font-extrabold leading-none text-[var(--fg)]">
                    <AnimatedNumber value={card.count} />
                  </p>
                  <p className="mt-1.5 text-xs font-semibold text-[var(--fg-muted)]">
                    {card.label}
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 flex-none items-center justify-center gap-[3px] rounded-lg border border-[var(--surface-border)] bg-[var(--surface-bg)] transition-colors duration-200 group-hover:border-[var(--accent-dim)]"
                >
                  <span className="h-0.5 w-0.5 rounded-full bg-[var(--fg-muted)]" />
                  <span className="h-0.5 w-0.5 rounded-full bg-[var(--fg-muted)]" />
                  <span className="h-0.5 w-0.5 rounded-full bg-[var(--fg-muted)]" />
                </span>
              </div>
            </div>
          </div>
        </motion.button>
      ))}
    </div>
  );
}
