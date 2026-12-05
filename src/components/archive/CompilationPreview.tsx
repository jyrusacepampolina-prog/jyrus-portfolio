"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * The Complete Compilation preview.
 *
 * The compiled PDF is ~44MB — loading it automatically inside an iframe as
 * soon as the visitor scrolls into the archive caused sustained scroll jank
 * (network transfer + PDF rendering + memory) on both desktop and phones.
 *
 * The preview is now click-to-load: an in-design parchment poster occupies
 * the exact same space (no layout shift), and tapping it mounts the identical
 * embedded viewer. Nothing is removed — the load simply waits until the
 * visitor actually asks for it.
 */
export default function CompilationPreview({ href }: { href: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative h-[70vh] w-full">
      <AnimatePresence mode="wait">
        {loaded ? (
          <motion.div
            key="iframe"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0"
          >
            <iframe
              src={`${href}#view=FitH`}
              title="Compiled portfolio PDF viewer"
              className="h-full w-full bg-[#3a2c1e]"
            />
          </motion.div>
        ) : (
          <motion.button
            key="poster"
            type="button"
            onClick={() => setLoaded(true)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.18 } }}
            aria-label="I-load ang preview ng kumpletong kompilasyon"
            className="group absolute inset-0 flex w-full cursor-pointer flex-col items-center justify-center gap-5 rounded-xl border border-[rgba(182,154,98,0.2)] bg-[#33261a] text-center transition-colors duration-300 hover:border-[rgba(212,184,126,0.45)]"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-xl opacity-40"
              style={{
                background:
                  "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(182,154,98,0.16), transparent 60%), radial-gradient(ellipse 70% 55% at 50% 100%, rgba(112,45,58,0.14), transparent 60%)",
              }}
            />
            <span
              aria-hidden
              className="relative flex h-16 w-14 items-center justify-center rounded-lg border border-[rgba(182,154,98,0.45)] text-[#b69a62] transition-transform duration-300 group-hover:scale-105"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <path d="M14 2v6h6" />
              </svg>
            </span>
            <span className="relative px-6">
              <span className="block font-label text-[10px] font-semibold uppercase tracking-[0.3em] text-[#b69a62]">
                Live Preview
              </span>
              <span className="mt-2 block font-serif text-lg text-[#f0e6d2]">
                I-click upang i-load ang preview
              </span>
              <span className="mt-1.5 block text-xs text-[rgba(240,230,210,0.5)]">
                Kumpletong 44MB na dokumento — puwede ring i-download sa itaas
              </span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
