import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/sections/SectionHeading";

export default function Archive() {
  return (
    <section id="archive" className="relative px-5 py-28 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Portfolio Archive"
          title="Orihinal na Dokumento"
          subtitle="Buong compiled portfolio, available para sa pagtingin at pag-download."
        />

        <Reveal delay={0.1}>
          <div className="card-sheen glass-card flex flex-col items-center gap-6 rounded-3xl p-10 text-center md:flex-row md:p-14 md:text-left">
            <span
              aria-hidden
              className="flex h-20 w-16 shrink-0 items-center justify-center rounded-lg border border-[var(--gold-dim)] text-[var(--gold)]"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <path d="M14 2v6h6" />
              </svg>
            </span>
            <div className="flex-1">
              <h3 className="font-serif text-2xl font-light text-[var(--foreground)]">
                Compiled Portfolio PDF
              </h3>
              <p className="mt-3 leading-relaxed text-[var(--muted)]">
                Ang buong orihinal na dokumento ay ilalagay dito — may built-in viewer at
                opsyon sa pag-download. Hindi mababago ang orihinal na teksto at pagsasaayos
                ng mga gawain.
              </p>
              <p className="mt-4 text-[11px] tracking-[0.25em] text-[var(--muted)] uppercase">
                Viewer at download — available pagkatapos ma-upload ang PDF
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
