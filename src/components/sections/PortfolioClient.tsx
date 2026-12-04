"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Activity, Award, Certificate } from "@/lib/types";

type Tab = "projects" | "certificates" | "awards";

const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
  {
    id: "projects",
    label: "Projects",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
      </svg>
    ),
  },
  {
    id: "certificates",
    label: "Certificates",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="9" r="5" />
        <path d="m8.5 13.5-1.5 7 5-3 5 3-1.5-7" />
      </svg>
    ),
  },
  {
    id: "awards",
    label: "Awards",
    icon: (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
      aria-label={direction === "left" ? "Scroll left" : "Scroll right"}
      className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-[var(--accent)] text-white shadow-lg shadow-[rgba(48,101,242,0.4)] transition hover:bg-[var(--accent-soft)] hover:scale-105 active:scale-95 disabled:opacity-30 disabled:hover:scale-100"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {direction === "left" ? <path d="M19 12H5m6 6-6-6 6-6" /> : <path d="M5 12h14m-6-6 6 6-6 6" />}
      </svg>
    </button>
  );
}

function EmptyState({ note }: { note: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-[rgba(41,45,53,0.12)] bg-white px-8 py-16 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[rgba(48,101,242,0.08)] text-[var(--accent)]">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 5v14m-7-7h14" />
        </svg>
      </span>
      <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#8a91a0]">{note}</p>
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
    searchParams.get("tab") as Tab
  )
    ? (searchParams.get("tab") as Tab)
    : "projects";

  const [tab, setTab] = useState<Tab>(initialTab);
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);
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
  }, [updateArrows, tab]);

  const scrollBy = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * Math.min(el.clientWidth * 0.8, 640), behavior: "smooth" });
  };

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  return (
    <div className="relative mx-auto max-w-6xl px-6 py-24">
      <h2 className="text-center text-4xl font-extrabold tracking-tight text-[#292d35] sm:text-5xl">
        Academic Portfolio
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-center text-[#8a91a0]">
        School activities, written outputs, performance tasks, certificates, and
        academic achievements.
      </p>

      <div
        role="tablist"
        aria-label="Portfolio categories"
        className="mx-auto mt-12 flex w-fit max-w-full items-center gap-1 overflow-x-auto rounded-full border border-[rgba(41,45,53,0.08)] bg-white p-1.5 shadow-[0_16px_40px_-24px_rgba(41,45,53,0.4)]"
      >
        {TABS.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.id)}
              className={`relative flex flex-none items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                active
                  ? "text-white"
                  : "text-[#292d35] hover:text-[var(--accent)]"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="portfolio-tab"
                  className="absolute inset-0 rounded-full bg-[var(--accent)] shadow-[0_10px_24px_-10px_rgba(48,101,242,0.8)]"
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

      <div className="mt-14">
        {tab === "projects" && (
          <div>
            {activities.length === 0 ? (
              <EmptyState note="No academic projects have been published yet. Activities will appear here once they are added through the dashboard from the compiled portfolio document." />
            ) : (
              <div className="relative">
                <div
                  ref={trackRef}
                  className="-mx-2 flex snap-x snap-mandatory gap-6 overflow-x-auto px-2 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {activities.map((activity) => (
                    <article
                      key={activity.id}
                      className="card-sheen group w-[300px] flex-none snap-start overflow-hidden rounded-3xl border border-[rgba(41,45,53,0.08)] bg-white shadow-[0_16px_40px_-24px_rgba(41,45,53,0.4)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-24px_rgba(48,101,242,0.45)] sm:w-[340px]"
                    >
                      <div className="relative h-44 overflow-hidden bg-gradient-to-br from-[#12234d] to-[#050b19]">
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
                            className="topo-hero absolute inset-0 flex items-center justify-center"
                          >
                            <span className="text-4xl font-extrabold text-white/20">
                              {String(activity.number).padStart(2, "0")}
                            </span>
                          </span>
                        )}
                        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[var(--accent)]">
                          {activity.category || "Project"}
                        </span>
                      </div>
                      <div className="p-6">
                        <h3 className="line-clamp-2 text-lg font-bold leading-snug text-[#292d35]">
                          {activity.title}
                        </h3>
                        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#8a91a0]">
                          {activity.preview}
                        </p>
                        <div className="mt-5 flex items-center justify-between">
                          <span className="text-xs font-medium uppercase tracking-wide text-[#8a91a0]">
                            {activity.date || ""}
                          </span>
                          <Link
                            href={`/activities/${activity.id}`}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-bold text-white transition hover:bg-[var(--accent-soft)]"
                          >
                            Open
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M7 17 17 7m0 0H8m9 0v9" />
                            </svg>
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                {activities.length > 2 && (
                  <div className="mt-6 flex items-center justify-center gap-4">
                    <ArrowButton direction="left" onClick={() => scrollBy(-1)} disabled={!canLeft} />
                    <ArrowButton direction="right" onClick={() => scrollBy(1)} disabled={!canRight} />
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {tab === "certificates" && (
          <div>
            {certificates.length === 0 ? (
              <EmptyState note="Certificates will appear here once they are uploaded through the dashboard. The structure is ready." />
            ) : (
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {certificates.map((certificate) => (
                  <figure
                    key={certificate.id}
                    className="group overflow-hidden rounded-3xl border border-[rgba(41,45,53,0.08)] bg-white shadow-[0_16px_40px_-24px_rgba(41,45,53,0.4)] transition-all duration-300 hover:-translate-y-1.5"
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
                      className="block w-full cursor-zoom-in bg-[#f0f2f8] p-4"
                      aria-label={`Enlarge preview of ${certificate.title}`}
                    >
                      {certificate.image ? (
                        <img
                          src={`/api/media/${certificate.image}`}
                          alt={certificate.title}
                          loading="lazy"
                          className="mx-auto max-h-64 w-full object-contain"
                        />
                      ) : (
                        <span className="flex h-40 items-center justify-center text-sm text-[#8a91a0]">
                          No preview image
                        </span>
                      )}
                    </button>
                    <figcaption className="p-5">
                      <h3 className="font-bold text-[#292d35]">{certificate.title}</h3>
                      <p className="mt-1 text-sm text-[#8a91a0]">
                        {[certificate.issuer, certificate.date].filter(Boolean).join(" · ")}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "awards" && (
          <div>
            {awards.length === 0 ? (
              <EmptyState note="Awards and academic recognitions will appear here once they are added through the dashboard." />
            ) : (
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {awards.map((award) => (
                  <article
                    key={award.id}
                    className="group overflow-hidden rounded-3xl border border-[rgba(41,45,53,0.08)] bg-white shadow-[0_16px_40px_-24px_rgba(41,45,53,0.4)] transition-all duration-300 hover:-translate-y-1.5"
                  >
                    <div className="flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br from-[#12234d] to-[#050b19]">
                      {award.image ? (
                        <img
                          src={`/api/media/${award.image}`}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="m12 3 2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4L4.2 8.7l5.4-.8L12 3Z" />
                        </svg>
                      )}
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-[#292d35]">{award.title}</h3>
                      <p className="mt-1 text-sm font-semibold text-[var(--accent)]">
                        {[award.issuer, award.date].filter(Boolean).join(" · ")}
                      </p>
                      {award.description ? (
                        <p className="mt-3 text-sm leading-relaxed text-[#8a91a0]">
                          {award.description}
                        </p>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#050b19]/85 p-6 backdrop-blur-sm"
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.title}
          >
            <motion.figure
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="max-h-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="max-h-[80vh] w-full rounded-2xl bg-white object-contain"
              />
              <figcaption className="mt-4 text-center text-sm font-semibold text-white">
                {lightbox.title}
                <span className="mx-2 text-white/40">·</span>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  className="text-white/60 underline-offset-4 hover:text-white hover:underline"
                >
                  Close
                </button>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
