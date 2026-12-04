import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/sections/SectionHeading";
import type { Content } from "@/lib/types";

export default function Archive({ content }: { content: Content }) {
  return (
    <section id="archive" className="relative px-5 py-28 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Portfolio Archive"
            numeral="05"
          title="Orihinal na Dokumento"
          subtitle="Buong compiled portfolio, available para sa pagtingin at pag-download."
        />

        <Reveal delay={0.1}>
          <div className="card-sheen glass-card rounded-3xl p-8 md:p-12">
            <div className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
              <div className="flex items-center gap-4">
                <span
                  aria-hidden
                  className="flex h-14 w-12 shrink-0 items-center justify-center rounded-lg border border-[var(--gold-dim)] text-[var(--gold)]"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6" />
                  </svg>
                </span>
                <div>
                  <h3 className="font-serif text-2xl font-light text-[var(--foreground)]">
                    Compiled Portfolio PDF
                  </h3>
                  <p className="text-xs text-[var(--muted)]">{content.archive.note}</p>
                </div>
              </div>
              {content.archive.pdf ? (
                <a
                  href={`/api/media/${content.archive.pdf}`}
                  download
                  className="rounded-full border border-[var(--gold-dim)] px-6 py-2.5 text-xs font-medium tracking-[0.2em] text-[var(--gold)] uppercase transition-colors hover:bg-[var(--glow)]"
                >
                  Download PDF
                </a>
              ) : null}
            </div>

            {content.archive.pdf ? (
              <div className="overflow-hidden rounded-2xl border border-[var(--border-soft)]">
                <iframe
                  src={`/api/media/${content.archive.pdf}#view=FitH`}
                  title="Compiled Portfolio PDF viewer"
                  className="h-[70vh] w-full bg-[var(--background-elevated)]"
                />
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-[var(--border-soft)] p-10 text-center">
                <p className="font-serif text-lg italic text-[var(--muted)]">
                  Ang PDF viewer at download ay magiging available pagkatapos ma-upload ang
                  compiled portfolio sa Admin Dashboard.
                </p>
                <p className="mt-4 text-[11px] tracking-[0.25em] text-[var(--muted)] uppercase">
                  Awaiting the compiled portfolio PDF
                </p>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
