"use client";

import { useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ArchiveDoc } from "@/lib/archive";

export default function PdfViewer({
  doc,
  onClose,
  onPrev,
  onNext,
}: {
  doc: ArchiveDoc | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const shellRef = useRef<HTMLDivElement>(null);

  const onKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    },
    [onClose, onPrev, onNext]
  );

  useEffect(() => {
    if (!doc) return;
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // Flag the document while the viewer is open: decorative engines
    // (dust canvases, CSS grain/marquee/wiggle animations) check this and
    // pause themselves so the device spends its GPU budget on the PDF.
    document.documentElement.setAttribute("data-viewer-open", "");
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      document.documentElement.removeAttribute("data-viewer-open");
    };
  }, [doc, onKey]);

  const goFullscreen = () => {
    const el = shellRef.current;
    if (!el) return;
    try {
      if (document.fullscreenElement) void document.exitFullscreen();
      else void el.requestFullscreen();
    } catch {
      // fullscreen unavailable — viewer still works normally
    }
  };

  return (
    <AnimatePresence>
      {doc ? (
        // No backdrop-filter here — a fullscreen blur composites the entire
        // live page (canvases, particles, PDFs) every frame while a document
        // is open. The overlay is near-opaque, so the look is unchanged.
        <motion.div
          key="pdf-viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[150] flex items-center justify-center bg-[rgba(14,9,6,0.94)] p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Document viewer: ${doc.title}`}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 34, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-[rgba(182,154,98,0.35)] bg-[#f0e6d2] shadow-[0_40px_120px_rgba(0,0,0,0.6)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex flex-none flex-wrap items-center justify-between gap-2 border-b border-[rgba(112,45,58,0.18)] bg-[#241a12] px-4 py-2.5 sm:px-5">
              <div className="flex min-w-0 items-baseline gap-3">
                <span className="flex-none font-label text-[10px] font-semibold tracking-[0.25em] text-[#b69a62]">
                  {doc.num}
                </span>
                <h3 className="truncate font-serif text-sm text-[#f0e6d2] sm:text-base">
                  {doc.title}
                </h3>
                <span className="hidden flex-none font-label text-[10px] uppercase tracking-[0.2em] text-[rgba(240,230,210,0.5)] sm:inline">
                  {doc.pages} {doc.pages === 1 ? "page" : "pages"}
                </span>
              </div>
              <div className="flex flex-none items-center gap-1.5">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous document"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(182,154,98,0.3)] text-[#e9dcc0] transition-colors hover:bg-[rgba(182,154,98,0.15)]"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next document"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(182,154,98,0.3)] text-[#e9dcc0] transition-colors hover:bg-[rgba(182,154,98,0.15)]"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={goFullscreen}
                  aria-label="Toggle fullscreen"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(182,154,98,0.3)] text-[#e9dcc0] transition-colors hover:bg-[rgba(182,154,98,0.15)]"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
                  </svg>
                </button>
                <a
                  href={doc.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open original PDF in a new tab"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(182,154,98,0.3)] text-[#e9dcc0] transition-colors hover:bg-[rgba(182,154,98,0.15)]"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <path d="M15 3h6v6" />
                    <path d="M10 14 21 3" />
                  </svg>
                </a>
                <a
                  href={doc.file}
                  download
                  aria-label="Download PDF"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(182,154,98,0.3)] text-[#e9dcc0] transition-colors hover:bg-[rgba(182,154,98,0.15)]"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <path d="m7 10 5 5 5-5" />
                    <path d="M12 15V3" />
                  </svg>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close viewer"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(182,154,98,0.3)] text-[#e9dcc0] transition-colors hover:bg-[rgba(112,45,58,0.5)]"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Document */}
            <div ref={shellRef} className="viewer-shell min-h-0 flex-1 bg-[#3a2c1e]">
              <iframe
                key={doc.file}
                src={`${doc.file}#view=FitH`}
                title={`${doc.title} — PDF viewer`}
                className="h-full w-full"
              />
            </div>

            {/* Mobile note */}
            <div className="flex-none bg-[#241a12] px-4 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 text-center font-label text-[10px] uppercase tracking-[0.18em] text-[rgba(240,230,210,0.55)]">
              Kung hindi mag-load ang dokumento, pindutin ang ↗ upang buksan ang orihinal na PDF
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
