"use client";

import { useMemo, useState } from "react";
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
      <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {filtered.map((doc, index) => (
            <motion.article
              key={doc.id}
              initial={{ opacity: 0, y: 26, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.22 } }}
              transition={{
                duration: 0.5,
                delay: Math.min(index * 0.05, 0.45),
                ease: [0.22, 1, 0.36, 1],
              }}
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
