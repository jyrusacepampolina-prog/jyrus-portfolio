import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/sections/SectionHeading";
import type { Content } from "@/lib/types";

function formatDate(date: string | null): string | null {
  if (!date) return null;
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime())
    ? date
    : parsed.toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric" });
}

function splitQuote(body: string): { quote: string | null; paragraphs: string[] } {
  const parts = body
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
  const first = parts[0] ?? "";
  if (/^["\u201c\u201d]/.test(first) && parts.length > 1) {
    return {
      quote: first.replace(/^["\u201c\u201d]+|["\u201c\u201d]+$/g, ""),
      paragraphs: parts.slice(1),
    };
  }
  return { quote: null, paragraphs: parts };
}

export default function JourneyReflections({ content }: { content: Content }) {
  const hasJourney = content.journey.entries.length > 0;
  const hasReflections = content.reflections.entries.length > 0;

  return (
    <>
      <section id="journey" className="relative px-5 py-28 md:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Learning Journey"
            title="Lakbay ng Pagkatuto"
            subtitle={content.journey.intro}
          />
          {hasJourney ? (
            <div className="relative space-y-10 border-l border-[var(--border)] pl-8 md:pl-12">
              {content.journey.entries.map((entry, i) => (
                <Reveal key={entry.id} delay={i * 0.08}>
                  <div className="relative">
                    <span
                      aria-hidden
                      className="absolute -left-[38px] top-2 h-3 w-3 rounded-full border border-[var(--gold)] bg-[var(--background)] md:-left-[54px]"
                    />
                    {formatDate(entry.date) ? (
                      <p className="mb-1 text-[11px] tracking-[0.25em] text-[var(--gold)] uppercase">
                        {formatDate(entry.date)}
                      </p>
                    ) : null}
                    <h3 className="font-serif text-2xl font-light text-[var(--foreground)]">
                      {entry.title}
                    </h3>
                    <p className="mt-3 max-w-3xl leading-relaxed whitespace-pre-line text-[var(--muted)]">
                      {entry.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal delay={0.1}>
              <div className="card-sheen glass-card rounded-3xl p-8 md:p-12">
                <h3 className="font-serif text-2xl font-light text-[var(--foreground)]">
                  Isasalaysay mula sa mga dokumentadong gawain
                </h3>
                <div className="hairline my-6 w-full max-w-[120px]" />
                <p className="leading-relaxed text-[var(--muted)]">
                  Ang bahaging ito ay ibabatay lamang sa mga aktwal na gawain at impormasyong
                  makikita sa compiled PDF. Walang gagawing personal na salaysay na wala sa
                  orihinal na dokumento.
                </p>
                <p className="mt-8 text-[11px] tracking-[0.25em] text-[var(--muted)] uppercase">
                  Editable via Admin Dashboard
                </p>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section id="reflections" className="relative px-5 py-28 md:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Reflections"
            title="Mga Repleksyon"
            subtitle={content.reflections.intro}
          />
          {hasReflections ? (
            <div className="grid gap-6 md:grid-cols-2">
              {content.reflections.entries.map((entry, i) => {
                const { quote, paragraphs } = splitQuote(entry.body);
                return (
                  <Reveal key={entry.id} delay={i * 0.08}>
                    <div
                      className={`card-sheen glass-card relative h-full rounded-3xl p-8 md:p-12 ${
                        content.reflections.entries.length === 1 ? "md:col-span-2" : ""
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-6 top-0 select-none font-serif text-[130px] leading-none text-[var(--accent)] opacity-[0.08] md:text-[170px]"
                      >
                        &rdquo;
                      </span>
                      <h3 className="relative font-serif text-2xl font-light text-[var(--gold-soft)]">
                        {entry.title}
                      </h3>
                      <div className="hairline my-6 w-full max-w-[100px]" />
                      {quote ? (
                        <blockquote className="relative mb-9 border-l-2 border-[var(--accent)] pl-5 md:pl-6">
                          <p className="font-serif text-xl italic leading-relaxed text-[var(--accent-soft)] md:text-[22px]">
                            &ldquo;{quote}&rdquo;
                          </p>
                        </blockquote>
                      ) : null}
                      <div className="relative">
                        {paragraphs.map((paragraph, j) => (
                          <p
                            key={j}
                            className={`mb-6 text-[15px] leading-[1.95] tracking-[0.01em] text-[var(--foreground)] md:text-base ${
                              j === 0
                                ? "first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:text-[52px] first-letter:font-normal first-letter:leading-[0.85] first-letter:text-[var(--accent-soft)]"
                                : ""
                            }`}
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          ) : (
            <Reveal delay={0.1}>
              <div className="card-sheen glass-card rounded-3xl p-8 md:p-12">
                <h3 className="font-serif text-2xl font-light text-[var(--foreground)]">
                  Mga personal na repleksyon ng may-akda
                </h3>
                <div className="hairline my-6 w-full max-w-[120px]" />
                <p className="leading-relaxed text-[var(--muted)]">
                  Ang mga repleksyon ay isusulat mismo ng mag-aaral at maia-edit sa pamamagitan
                  ng Admin Dashboard. Hindi ito awtomatikong bubuoin o gagawaan ng nilalaman.
                </p>
                <p className="mt-8 text-[11px] tracking-[0.25em] text-[var(--muted)] uppercase">
                  Editable via Admin Dashboard
                </p>
              </div>
            </Reveal>
          )}
        </div>
      </section>
    </>
  );
}
