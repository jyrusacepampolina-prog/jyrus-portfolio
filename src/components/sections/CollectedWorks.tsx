import Reveal from "@/components/Reveal";
import GoldDust from "@/components/GoldDust";
import SplitChars from "@/components/SplitChars";
import Magnetic from "@/components/Magnetic";
import ArchiveCollection from "@/components/archive/ArchiveCollection";
import type { Content } from "@/lib/types";

export default function CollectedWorks({ content }: { content: Content }) {
  return (
    <section
      id="archive"
      className="archive-section relative overflow-hidden"
      aria-label="Collected Works — The Academic Archive"
    >
      <GoldDust density={26} />

      {/* Atmospheric espresso glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="archive-glow archive-glow-a" />
        <div className="archive-glow archive-glow-b" />
      </div>

      {/* Cinematic introduction */}
      <div className="relative mx-auto max-w-3xl px-6 pb-16 pt-28 text-center md:pt-36">
        <Reveal y={14} blur={false}>
          <p className="font-label text-[11px] font-semibold uppercase tracking-[0.35em] text-[#b69a62]">
            The Academic Archive
          </p>
        </Reveal>

        <h2 className="mt-5">
          <SplitChars
            text="COLLECTED WORKS"
            delay={0.15}
            stagger={0.035}
            className="archive-title block font-serif text-[13vw] font-bold leading-[0.95] tracking-tight text-[#f0e6d2] sm:text-7xl md:text-[88px]"
          />
        </h2>

        <Reveal delay={0.5} y={16}>
          <p className="mt-6 font-quote text-xl italic text-[#e9dcc0]/90 md:text-2xl">
            &ldquo;A record of learning, creativity, research, and growth.&rdquo;
          </p>
        </Reveal>

        <Reveal delay={0.65} y={14}>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[rgba(240,230,210,0.62)]">
            An evolving collection of academic projects, written works,
            assessments, and creative explorations — preserved exactly as they
            were submitted, corrections, scores, and all.
          </p>
        </Reveal>

        <Reveal delay={0.8} y={12}>
          <div className="mt-9">
            <Magnetic>
              <a href="#collection" className="archive-cta">
                Enter the Collection
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 5v14m-7-7 7 7 7-7" />
                </svg>
              </a>
            </Magnetic>
          </div>
        </Reveal>
      </div>

      {/* The collection */}
      <div className="relative mx-auto max-w-6xl px-5 pb-28 md:px-8">
        <ArchiveCollection />
      </div>

      {/* The complete compilation (dashboard-editable) */}
      <div className="relative mx-auto max-w-4xl px-5 pb-24 md:px-8">
        <Reveal delay={0.1}>
          <div className="archive-compilation">
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
              <div className="flex items-center gap-4">
                <span
                  aria-hidden
                  className="flex h-14 w-12 shrink-0 items-center justify-center rounded-lg border border-[rgba(182,154,98,0.4)] text-[#b69a62]"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6" />
                  </svg>
                </span>
                <div>
                  <h3 className="font-serif text-2xl font-light text-[#f0e6d2]">
                    The Complete Compilation
                  </h3>
                  <p className="text-xs text-[rgba(240,230,210,0.55)]">
                    {content.archive.note}
                  </p>
                </div>
              </div>
              {content.archive.pdf ? (
                <a
                  href={`/api/media/${content.archive.pdf}`}
                  download
                  className="rounded-full border border-[rgba(182,154,98,0.45)] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.2em] text-[#d4b87e] transition-colors hover:bg-[rgba(182,154,98,0.15)]"
                >
                  Download PDF
                </a>
              ) : (
                <span className="font-label text-[10px] uppercase tracking-[0.25em] text-[rgba(240,230,210,0.4)]">
                  Awaiting the compiled portfolio PDF
                </span>
              )}
            </div>
            {content.archive.pdf ? (
              <div className="mt-7 overflow-hidden rounded-xl border border-[rgba(182,154,98,0.2)]">
                <iframe
                  src={`/api/media/${content.archive.pdf}#view=FitH`}
                  title="Compiled portfolio PDF viewer"
                  loading="lazy"
                  className="h-[70vh] w-full bg-[#3a2c1e]"
                />
              </div>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
