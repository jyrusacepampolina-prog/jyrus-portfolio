"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import TiltCard from "@/components/TiltCard";
import GoldDust from "@/components/GoldDust";
import MorphBlob from "@/components/MorphBlob";
import SplitChars from "@/components/SplitChars";
import type { Activity, Award, Certificate } from "@/lib/types";
import {
  PORTFOLIO_TAB_EVENT,
  type PortfolioTab,
} from "@/lib/portfolio-tab";

const TABS: { id: PortfolioTab; label: string; icon: React.ReactNode }[] = [
  {
    id: "projects",
    label: "Mga Gawain",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
      </svg>
    ),
  },
  {
    id: "certificates",
    label: "Mga Sertipiko",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="9" r="5" />
        <path d="m8.5 13.5-1.5 7 5-3 5 3-1.5-7" />
      </svg>
    ),
  },
  {
    id: "awards",
    label: "Mga Parangal",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m12 3 2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4L4.2 8.7l5.4-.8L12 3Z" />
      </svg>
    ),
  },
];

function ArrowButton({
  direction,
  onClick,
  disabled,
}: {
  direction: "left" | "right";
  onClick: () => void;
  disabled: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === "left" ? "Scroll backward" : "Scroll forward"}
      className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-[var(--accent)] text-white shadow-[0_10px_24px_-8px_rgba(112,45,58,0.55)] transition-all duration-200 hover:scale-105 hover:bg-[var(--accent-soft)] active:scale-95 disabled:opacity-30 disabled:hover:scale-100"
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {direction === "left" ? <path d="M19 12H5m6 6-6-6 6-6" /> : <path d="M5 12h14m-6-6 6 6-6 6" />}
      </svg>
    </button>
  );
}

function EmptyState({ note }: { note: string }) {
  return (
    <div className="card-light mx-auto flex max-w-lg flex-col items-center justify-center px-8 py-10 text-center">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[rgba(112,45,58,0.08)] text-[var(--accent)]">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 5v14m-7-7h14" />
        </svg>
      </span>
      <p className="mt-3 text-[13px] leading-relaxed text-[var(--fg-soft)]">{note}</p>
    </div>
  );
}

function Carousel({
  empty,
  emptyNote,
  children,
}: {
  empty: boolean;
  emptyNote: string;
  children: React.ReactNode;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const updateArrows = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 8);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    updateArrows();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    return () => {
      el.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, [updateArrows, empty]);

  if (empty) return <EmptyState note={emptyNote} />;

  return (
    <div className="relative">
      <div className="absolute -left-2 top-1/2 z-20 -translate-y-1/2 sm:-left-5">
        <ArrowButton
          direction="left"
          onClick={() =>
            trackRef.current?.scrollBy({
              left: -Math.min(trackRef.current.clientWidth * 0.8, 640),
              behavior: "smooth",
            })
          }
          disabled={!canLeft}
        />
      </div>
      <div className="absolute -right-2 top-1/2 z-20 -translate-y-1/2 sm:-right-5">
        <ArrowButton
          direction="right"
          onClick={() =>
            trackRef.current?.scrollBy({
              left: Math.min(trackRef.current.clientWidth * 0.8, 640),
              behavior: "smooth",
            })
          }
          disabled={!canRight}
        />
      </div>
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory gap-7 overflow-x-auto scroll-smooth px-1 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
    </div>
  );
}

export default function PortfolioClient({
  activities,
  certificates,
  awards,
}: {
  activities: Pick<Activity, "id" | "number" | "title" | "category" | "date" | "preview" | "images">[];
  certificates: Certificate[];
  awards: Award[];
}) {
  const searchParams = useSearchParams();
  const initialTab = (["projects", "certificates", "awards"] as const).includes(
    searchParams.get("tab") as PortfolioTab
  )
    ? (searchParams.get("tab") as PortfolioTab)
    : "projects";

  const [tab, setTab] = useState<PortfolioTab>(initialTab);
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortMode, setSortMode] = useState<"default" | "az" | "za" | "newest" | "oldest">("default");

  const categories = [
    ...new Set(activities.map((a) => a.category).filter((c): c is string => Boolean(c))),
  ];
  const visibleActivities = (() => {
    let list = selectedCategory
      ? activities.filter((a) => a.category === selectedCategory)
      : [...activities];
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          (a.preview ?? "").toLowerCase().includes(q) ||
          (a.category ?? "").toLowerCase().includes(q)
      );
    }
    if (sortMode === "az") list.sort((a, b) => a.title.localeCompare(b.title));
    else if (sortMode === "za") list.sort((a, b) => b.title.localeCompare(a.title));
    else if (sortMode === "newest")
      list.sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
    else if (sortMode === "oldest")
      list.sort((a, b) => (a.date ?? "").localeCompare(b.date ?? ""));
    return list;
  })();

  const tabCounts: Record<PortfolioTab, number> = {
    projects: activities.length,
    certificates: certificates.length,
    awards: awards.length,
  };
  const visibleTabs = TABS.filter((t) => tabCounts[t.id] > 0);
  const showTabBar = visibleTabs.length > 1;
  const effectiveTab = visibleTabs.some((t) => t.id === tab)
    ? tab
    : (visibleTabs[0]?.id ?? "projects");

  useEffect(() => {
    const onTabEvent = (e: Event) => {
      const detail = (e as CustomEvent).detail as PortfolioTab;
      if (["projects", "certificates", "awards"].includes(detail)) setTab(detail);
    };
    window.addEventListener(PORTFOLIO_TAB_EVENT, onTabEvent);
    return () => window.removeEventListener(PORTFOLIO_TAB_EVENT, onTabEvent);
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  return (
    <div className="relative mx-auto max-w-[1100px] px-6 pb-28 pt-24">
      <GoldDust density={20} />
      <MorphBlob
        className="right-[-220px] top-[60px] hidden h-[520px] w-[520px] lg:block"
        color="rgba(182, 154, 98, 0.1)"
      />
      <p className="relative text-center font-label text-[11px] font-semibold uppercase tracking-[0.4em] text-[var(--gold)]">
        <SplitChars text="Academic Outputs" />
      </p>
      <h2 className="title-shimmer relative mt-3 text-center font-serif text-4xl font-bold sm:text-5xl">
        <SplitChars text="Mga Gawain at Output" delay={0.1} stagger={0.022} />
      </h2>

      <div
        role="tablist"
        aria-label="Portfolio categories"
        className={`mx-auto mt-10 grid w-full max-w-[540px] rounded-2xl border border-[var(--surface-border)] bg-[var(--surface-bg)] p-1.5 shadow-[0_16px_40px_-24px_rgba(41,41,41,0.35)] ${
          showTabBar ? "grid-cols-3" : "hidden"
        }`}
      >
        {TABS.map((t) => {
          if (tabCounts[t.id] === 0) return null;
          const active = effectiveTab === t.id;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.id)}
              className={`relative flex items-center justify-center gap-2 rounded-lg px-3 py-3 font-label text-[12px] font-semibold tracking-wide transition-colors duration-200 ${
                active ? "text-white" : "text-[var(--fg)] hover:text-[var(--accent)]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="portfolio-tab"
                  className="absolute inset-0 rounded-xl bg-[var(--accent)] shadow-[0_10px_24px_-10px_rgba(112,45,58,0.6)]"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                {t.icon}
                {t.label}
              </span>
            </button>
          );
        })}
      </div>

      {categories.length > 0 && effectiveTab === "projects" && (
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory(null)}
            className={`rounded-full border px-4 py-1.5 font-label text-[11px] font-medium uppercase tracking-[0.15em] transition-colors duration-200 ${
              selectedCategory === null
                ? "border-transparent bg-[var(--accent)] text-[#f7f3e9]"
                : "border-[var(--surface-border)] bg-[var(--surface-bg)] text-[var(--fg-muted)] hover:border-[var(--gold)] hover:text-[var(--accent)]"
            }`}
          >
            Lahat
          </button>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full border px-4 py-1.5 font-label text-[11px] font-medium uppercase tracking-[0.15em] transition-colors duration-200 ${
                selectedCategory === category
                  ? "border-transparent bg-[var(--accent)] text-[#f7f3e9]"
                  : "border-[var(--surface-border)] bg-[var(--surface-bg)] text-[var(--fg-muted)] hover:border-[var(--gold)] hover:text-[var(--accent)]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      {effectiveTab === "projects" && activities.length > 0 && (
        <div className="mx-auto mt-8 flex max-w-[540px] flex-col gap-3 sm:flex-row">
          <label className="relative flex-1">
            <span className="sr-only">Search outputs</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--fg-soft)]"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Hanapin ang gawain..."
              className="w-full rounded-full border border-[var(--surface-border)] bg-[var(--surface-bg)] py-2.5 pl-10 pr-4 text-[13px] text-[var(--fg)] outline-none transition-colors placeholder:text-[var(--fg-faint)] focus:border-[var(--gold)]"
            />
          </label>
          <label className="relative">
            <span className="sr-only">Sort outputs</span>
            <select
              value={sortMode}
              onChange={(e) => setSortMode(e.target.value as typeof sortMode)}
              className="w-full cursor-pointer appearance-none rounded-full border border-[var(--surface-border)] bg-[var(--surface-bg)] py-2.5 pl-4 pr-9 text-[13px] text-[var(--fg)] outline-none transition-colors focus:border-[var(--gold)]"
            >
              <option value="default">Default order</option>
              <option value="az">A to Z</option>
              <option value="za">Z to A</option>
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[var(--fg-soft)]"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </label>
        </div>
      )}

      <div className="mt-14">
        {effectiveTab === "projects" && (
          <Carousel
            empty={visibleActivities.length === 0}
            emptyNote="No academic projects have been published yet. Activities will appear here once they are added through the dashboard from the compiled portfolio document."
          >
            {visibleActivities.map((activity, index) => (
              <TiltCard key={activity.id} className="w-[300px] flex-none snap-start sm:w-[330px]">
              <motion.article
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.07, 0.5) }}
                className="card-light card-sheen group w-full overflow-hidden transition-shadow duration-300 hover:shadow-[0_24px_50px_-24px_rgba(112,45,58,0.4)]"
              >
                <div className="relative h-44 overflow-hidden bg-gradient-to-br from-[var(--surface-strong)] to-[var(--section-bg)]">
                  {activity.images[0] ? (
                    <img
                      src={`/api/media/${activity.images[0]}`}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="topo-section absolute inset-0 flex items-center justify-center"
                    >
                      <span className="text-4xl font-extrabold text-[var(--fg-faint)]">
                        {String(activity.number).padStart(2, "0")}
                      </span>
                    </span>
                  )}
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-[var(--accent)]">
                    {activity.category || "Project"}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="line-clamp-2 text-base font-semibold leading-snug text-[var(--fg)]">
                    {activity.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-[var(--fg-muted)]">
                    {activity.preview}
                  </p>
                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-[11px] font-medium text-[var(--fg-muted)]">
                      {activity.date || ""}
                    </span>
                    <Link
                      href={`/activities/${activity.id}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--accent-soft)]"
                    >
                      View details
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M7 17 17 7m0 0H8m9 0v9" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </motion.article>
              </TiltCard>
            ))}
          </Carousel>
        )}

        {effectiveTab === "certificates" && (
          <Carousel
            empty={certificates.length === 0}
            emptyNote="Certificates will appear here once they are uploaded through the dashboard. The structure is ready."
          >
            {certificates.map((certificate, index) => (
              <TiltCard key={certificate.id} className="w-[420px] max-w-[85vw] flex-none snap-start" maxTilt={4}>
              <motion.figure
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.07, 0.5) }}
                className="card-light card-sheen group w-full overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() =>
                    certificate.image &&
                    setLightbox({
                      src: `/api/media/${certificate.image}`,
                      title: certificate.title,
                    })
                  }
                  className="block w-full cursor-zoom-in bg-[var(--surface-strong)] p-5"
                  aria-label={`Enlarge preview of ${certificate.title}`}
                >
                  {certificate.image ? (
                    <img
                      src={`/api/media/${certificate.image}`}
                      alt={certificate.title}
                      loading="lazy"
                      className="mx-auto max-h-72 w-full object-contain"
                    />
                  ) : (
                    <span className="flex h-44 items-center justify-center rounded-lg border border-[var(--surface-border)] bg-[var(--surface-bg)] text-sm text-[var(--fg-muted)]">
                      No preview image yet
                    </span>
                  )}
                </button>
                <figcaption className="flex items-baseline justify-between gap-3 border-t border-[var(--surface-border)] p-5">
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-[var(--fg)]">
                      {certificate.title}
                    </h3>
                    <p className="mt-0.5 truncate text-xs text-[var(--fg-muted)]">
                      {certificate.issuer || ""}
                    </p>
                  </div>
                  <span className="flex-none text-xs text-[var(--fg-muted)]">{certificate.date}</span>
                </figcaption>
              </motion.figure>
              </TiltCard>
            ))}
          </Carousel>
        )}

        {effectiveTab === "awards" && (
          <Carousel
            empty={awards.length === 0}
            emptyNote="Awards and academic recognitions will appear here once they are added through the dashboard."
          >
            {awards.map((award, index) => (
              <TiltCard key={award.id} className="w-[360px] max-w-[85vw] flex-none snap-start" maxTilt={5}>
              <motion.article
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.07, 0.5) }}
                className="card-light card-sheen group w-full overflow-hidden"
              >
                <div className="flex h-52 items-center justify-center overflow-hidden bg-[var(--surface-strong)] p-5">
                  {award.image ? (
                    <img
                      src={`/api/media/${award.image}`}
                      alt=""
                      loading="lazy"
                      className="max-h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="rgba(112,45,58,0.35)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m12 3 2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4L4.2 8.7l5.4-.8L12 3Z" />
                    </svg>
                  )}
                </div>
                <div className="border-t border-[var(--surface-border)] p-5">
                  <h3 className="text-base font-semibold text-[var(--fg)]">{award.title}</h3>
                  <p className="mt-0.5 text-xs font-medium text-[var(--accent)]">
                    {[award.issuer, award.date].filter(Boolean).join(" · ")}
                  </p>
                  {award.description ? (
                    <p className="mt-2.5 text-[13px] leading-relaxed text-[var(--fg-muted)]">
                      {award.description}
                    </p>
                  ) : null}
                </div>
              </motion.article>
              </TiltCard>
            ))}
          </Carousel>
        )}
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#17110d]/90 p-6 backdrop-blur-sm"
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.title}
          >
            <motion.figure
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="max-h-full max-w-5xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="max-h-[80vh] w-full rounded-2xl object-contain"
              />
              <figcaption className="mt-4 text-center text-sm font-medium text-white/80">
                {lightbox.title}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
