"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ARCHIVE_CATEGORIES,
  ARCHIVE_DOCS,
  categoryLabel,
  type ArchiveCategoryId,
  type ArchiveDoc,
} from "@/lib/archive";
import PdfViewer from "@/components/archive/PdfViewer";

export default function ArchiveCollection() {
  const [category, setCategory] = useState<ArchiveCategoryId | "all">("all");
  const [query, setQuery] = useState("");
  const [openDoc, setOpenDoc] = useState<ArchiveDoc | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARCHIVE_DOCS.filter((doc) => {
      const inCategory = category === "all" || doc.category === category;
      const inQuery =
        !q ||
        doc.title.toLowerCase().includes(q) ||
        doc.type.toLowerCase().includes(q) ||
        categoryLabel(doc.category).toLowerCase().includes(q);
      return inCategory && inQuery;
    });
  }, [category, query]);

  // Card entrances run as compositor-driven CSS animations instead of
  // 18 simultaneous framer-motion JS animations — visually identical
  // (same keyframes, easing, and stagger), but with zero main-thread
  // animation work while the visitor scrolls through the grid.
  useEffect(() => {
    const root = gridRef.current;
    if (!root) return;
    const els = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof IntersectionObserver === "undefined") {
      for (const el of els) {
        el.classList.add("archive-card-in");
        el.removeAttribute("data-reveal");
      }
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.classList.add("archive-card-in");
          // Once the entrance finishes, drop the animation entirely so its
          // fill state can never override the framer-motion exit animation
          // used when the visitor switches category or search filters.
          el.addEventListener(
            "animationend",
            () => {
              el.classList.remove("archive-card-in");
              el.removeAttribute("data-reveal");
            },
            { once: true }
          );
          io.unobserve(el);
        }
      },
      // Shrink the bottom edge by 40px — same trigger point as before.
      { rootMargin: "0px 0px -40px 0px" }
    );
    for (const el of els) {
      if (!el.classList.contains("archive-card-in")) io.observe(el);
    }
    return () => io.disconnect();
  }, [filtered]);

  const openIndex = openDoc ? filtered.findIndex((d) => d.id === openDoc.id) : -1;

  const step = (dir: 1 | -1) => {
    if (!openDoc || filtered.length === 0) return;
    const next = (openIndex + dir + filtered.length) % filtered.length;
    setOpenDoc(filtered[next]);
  };

  const counts = useMemo(() => {
    const map = new Map<ArchiveCategoryId, number>();
    for (const doc of ARCHIVE_DOCS) {
      map.set(doc.category, (map.get(doc.category) ?? 0) + 1);
    }
    return map;
  }, []);

  // Reveal the parchment thumbnail (and its vintage veil) only once the
  // image has actually decoded — until then the frame stays a clean
  // placeholder instead of showing a half-rendered preview under the
  // darkening overlay. The ref callback also covers cached images that
  // finish before React attaches the onLoad handler.
  const markThumbLoaded = (img: HTMLImageElement | null) => {
    if (img && img.complete && img.naturalWidth > 0) {
      img.closest(".archive-thumb-frame")?.setAttribute("data-loaded", "");
    }
  };

  return (
    <div id="collection" className="scroll-mt-24">
      {/* Counter */}
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
        <span className="archive-counter">
          <strong>{String(ARCHIVE_DOCS.length).padStart(2, "0")}</strong> Documents
        </span>
        <span aria-hidden className="archive-counter-dot" />
        <span className="archive-counter">
          <strong>{String(ARCHIVE_CATEGORIES.length).padStart(2, "0")}</strong> Categories
        </span>
      </div>

      {/* Search */}
      <div className="mx-auto mt-8 max-w-md">
        <label className="archive-search group relative flex items-center gap-3">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="flex-none text-[#b69a62]">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Hanapin ang dokumento…"
            aria-label="Search the archive"
            className="w-full bg-transparent font-label text-xs tracking-wide text-[#f0e6d2] outline-none placeholder:text-[rgba(240,230,210,0.4)]"
          />
        </label>
      </div>

      {/* Category tabs */}
      <div className="mt-6 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Archive categories">
        {(["all", ...ARCHIVE_CATEGORIES.map((c) => c.id)] as const).map((id) => {
          const active = category === id;
          const label =
            id === "all"
              ? "All Works"
              : ARCHIVE_CATEGORIES.find((c) => c.id === id)?.label ?? id;
          const count =
            id === "all" ? ARCHIVE_DOCS.length : counts.get(id) ?? 0;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setCategory(id)}
              className={`archive-tab ${active ? "archive-tab-active" : ""}`}
            >
              {label}
              <span className="archive-tab-count">{String(count).padStart(2, "0")}</span>
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div ref={gridRef} className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {filtered.map((doc, index) => (
            <motion.article
              key={doc.id}
              initial={false}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.22 } }}
              data-reveal
              style={{ "--reveal-delay": `${Math.min(index * 50, 450)}ms` } as CSSProperties}
              className="archive-card group"
            >
              <button
                type="button"
                onClick={() => setOpenDoc(doc)}
                aria-label={`View document: ${doc.title}`}
                className="block w-full text-left"
              >
                <div className="archive-thumb-frame">
                  <img
                    src={doc.thumb}
                    alt={`First page of ${doc.title}`}
                    loading="lazy"
                    decoding="async"
                    ref={markThumbLoaded}
                    onLoad={(e) =>
                      e.currentTarget
                        .closest(".archive-thumb-frame")
                        ?.setAttribute("data-loaded", "")
                    }
                    className="archive-thumb"
                  />
                  <span className="archive-thumb-veil" aria-hidden="true" />
                  <span className="archive-view-hint font-label">
                    View Document
                  </span>
                  <span className="archive-num">{doc.num}</span>
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="archive-cat">{categoryLabel(doc.category)}</span>
                    <span className="archive-type">{doc.type}</span>
                  </div>
                  <h3 className="mt-2.5 font-serif text-lg leading-snug text-[#2b1d10] transition-colors duration-300 group-hover:text-[#702d3a]">
                    {doc.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-[rgba(43,29,16,0.66)]">
                    {doc.description}
                  </p>
                  <p className="archive-meta">
                    {doc.pages} {doc.pages === 1 ? "page" : "pages"} &middot; PDF
                  </p>
                </div>
              </button>
              <div className="flex gap-2 border-t border-[rgba(112,45,58,0.14)] px-5 py-3.5">
                <button
                  type="button"
                  onClick={() => setOpenDoc(doc)}
                  className="archive-action archive-action-primary"
                >
                  View Document
                </button>
                <a
                  href={doc.file}
                  download
                  className="archive-action"
                  aria-label={`Download ${doc.title} as PDF`}
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <path d="m7 10 5 5 5-5" />
                    <path d="M12 15V3" />
                  </svg>
                  Download PDF
                </a>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-14 text-center font-serif text-lg italic text-[rgba(240,230,210,0.6)]">
          Walang nahanap na dokumento.
        </p>
      ) : null}

      <PdfViewer
        doc={openDoc}
        onClose={() => setOpenDoc(null)}
        onPrev={() => step(-1)}
        onNext={() => step(1)}
      />
    </div>
  );
}
