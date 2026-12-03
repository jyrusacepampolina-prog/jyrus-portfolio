import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/sections/SectionHeading";

export default function Activities() {
  return (
    <section id="activities" className="relative px-5 py-28 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="My Activities"
          title="Mga Gawain at Outputs"
          subtitle="Ang puso ng portfolio — koleksiyon ng mga gawaing pang-akademiko."
        />

        <Reveal delay={0.1}>
          <div className="card-sheen glass-card rounded-3xl border border-[var(--border-soft)] p-10 text-center md:p-16">
            <span
              aria-hidden
              className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[var(--gold-dim)] text-[var(--gold)]"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
              </svg>
            </span>
            <h3 className="font-serif text-2xl font-light text-[var(--foreground)]">
              Inaantay ang Compiled PDF
            </h3>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-[var(--muted)]">
              Ang aktibong galeriya ng mga gawain ay ilalagay mula sa orihinal na compiled
              portfolio document. Walang iimbentang gawain, petsa, o nilalaman — ang bawat
              activity ay kukunin nang direkta sa orihinal na PDF at maaaring suriin bago
              ilathala.
            </p>
            <p className="mt-6 text-[11px] tracking-[0.25em] text-[var(--muted)] uppercase">
              Awaiting the compiled portfolio PDF
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
