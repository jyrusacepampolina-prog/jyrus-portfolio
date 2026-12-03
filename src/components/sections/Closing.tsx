import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export default function Closing() {
  return (
    <section className="relative overflow-hidden px-5 py-32 md:px-8">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 100%, var(--glow), transparent 70%)",
        }}
      />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
        <Reveal>
          <span className="mb-8 flex h-14 w-14 items-center justify-center rounded-full border border-[var(--gold-dim)] font-display text-lg tracking-[0.2em] text-[var(--gold)]">
            {site.initials}
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-serif text-4xl font-light text-[var(--foreground)] md:text-5xl">
            Maraming Salamat Po.
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mt-6 max-w-xl font-serif text-lg leading-relaxed italic text-[var(--muted)]">
            Salamat sa pagbisita sa aking academic portfolio. Sana ay naging makabuluhan ang
            inyong paglalakbay sa mga pahina ng aking mga gawa at pagkatuto.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="hairline my-10 w-48" />
          <p className="text-[11px] tracking-[0.3em] text-[var(--muted)] uppercase">
            {site.fullName} · {site.gradeSection}
          </p>
          <p className="mt-2 text-[11px] tracking-[0.3em] text-[var(--muted)] uppercase">
            {site.school} · {site.schoolYear}
          </p>
        </Reveal>
        <Reveal delay={0.4}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#home"
              className="rounded-full border border-[var(--gold-dim)] px-8 py-3 text-xs font-medium tracking-[0.2em] text-[var(--gold)] uppercase transition-colors hover:bg-[var(--glow)]"
            >
              Return to Top
            </a>
            <a
              href={`mailto:${site.contactEmail}?subject=${encodeURIComponent(
                "Piling Larang Academic Portfolio — Message"
              )}`}
              className="rounded-full border border-[var(--border-soft)] px-8 py-3 text-xs font-medium tracking-[0.2em] text-[var(--muted)] uppercase transition-colors hover:border-[var(--gold-dim)] hover:text-[var(--foreground)]"
            >
              Contact
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
