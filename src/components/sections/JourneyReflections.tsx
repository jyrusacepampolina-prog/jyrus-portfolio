import Reveal from "@/components/Reveal";
import WordFlow from "@/components/WordFlow";
import SectionHeading from "@/components/sections/SectionHeading";
import DrawLine from "@/components/DrawLine";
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

type ReflectionPiece =
  | { kind: "text"; text: string }
  | { kind: "pull"; text: string; lead: string | null };

const INLINE_QUOTE_RE = /[\u201c"]([^\u201c\u201d"]{15,})[\u201d"]/;

function toPieces(paragraphs: string[]): ReflectionPiece[] {
  const pieces: ReflectionPiece[] = [];
  for (const paragraph of paragraphs) {
    const match = INLINE_QUOTE_RE.exec(paragraph);
    if (!match) {
      pieces.push({ kind: "text", text: paragraph });
      continue;
    }
    const before = paragraph.slice(0, match.index).trim();
    const after = paragraph.slice(match.index + match[0].length).trim();
    const quote = match[1].trim();
    if (before && before.length <= 90) {
      pieces.push({ kind: "pull", text: quote, lead: before.replace(/[\u2014:,\s]+$/, "") });
    } else {
      if (before) pieces.push({ kind: "text", text: before });
      pieces.push({ kind: "pull", text: quote, lead: null });
    }
    if (after) pieces.push({ kind: "text", text: after });
  }
  return pieces;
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
            numeral="03"
            title="Lakbay ng Pagkatuto"
            subtitle={content.journey.intro}
          />
          {hasJourney ? (
            <div className="relative space-y-10 pl-8 md:pl-12">
              <DrawLine
                orientation="vertical"
                className="absolute bottom-0 left-0 top-0 w-px bg-[var(--border)]"
              />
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
            numeral="04"
            title="Mga Repleksyon"
            subtitle={content.reflections.intro}
          />
          {hasReflections ? (
            <div className="grid gap-6 md:grid-cols-2">
              {content.reflections.entries.map((entry, i) => {
                const { quote, paragraphs } = splitQuote(entry.body);
                return (
                  <Reveal
                    key={entry.id}
                    delay={i * 0.08}
                    className={
                      content.reflections.entries.length === 1 ? "md:col-span-2" : "h-full"
                    }
                  >
                    <div className="card-sheen glass-card relative h-full rounded-3xl p-8 md:p-12">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-6 top-0 select-none font-serif text-[130px] leading-none text-[var(--accent)] opacity-[0.08] animate-float-slow md:text-[170px]"
                      >
                        &rdquo;
                      </span>
                      <h3 className="relative font-serif text-2xl font-light text-[var(--gold-soft)]">
                        {entry.title}
                      </h3>
                      <div className="hairline my-6 w-full max-w-[100px]" />
                      {quote ? (
                        <blockquote className="relative mb-10 text-center">
                          <p className="quote-shimmer mx-auto max-w-[680px] font-quote text-2xl italic leading-[1.4] md:text-[28px]">
                            &ldquo;{quote}&rdquo;
                          </p>
                          <div
                            aria-hidden="true"
                            className="mt-6 flex items-center justify-center gap-3"
                          >
                            <span className="h-px w-12 bg-[var(--gold)] opacity-60" />
                            <span className="h-1.5 w-1.5 rotate-45 bg-[var(--gold)]" />
                            <span className="h-px w-12 bg-[var(--gold)] opacity-60" />
                          </div>
                        </blockquote>
                      ) : null}
                      <div className="relative">
                        {(() => {
                          const pieces = toPieces(paragraphs);
                          let textIndex = 0;
                          return pieces.map((piece, k) => {
                            if (piece.kind === "pull") {
                              return (
                                <div
                                  key={k}
                                  className="my-12 flex flex-col items-center text-center"
                                >
                                  {piece.lead ? (
                                    <p className="mb-4 font-label text-[11px] uppercase tracking-[0.3em] text-[var(--gold-soft)]">
                                      {piece.lead}
                                    </p>
                                  ) : null}
                                  <p className="quote-shimmer max-w-[640px] font-quote text-[26px] italic leading-[1.35] md:text-[30px]">
                                    &ldquo;{piece.text}&rdquo;
                                  </p>
                                  <div
                                    aria-hidden="true"
                                    className="mt-7 flex items-center gap-3"
                                  >
                                    <span className="h-px w-12 bg-[var(--gold)] opacity-60" />
                                    <span className="h-1.5 w-1.5 rotate-45 bg-[var(--gold)]" />
                                    <span className="h-px w-12 bg-[var(--gold)] opacity-60" />
                                  </div>
                                </div>
                              );
                            }
                            const isFirstText = textIndex === 0;
                            textIndex += 1;
                            return (
                              <p
                                key={k}
                                className="mb-8 text-[15px] leading-[1.95] tracking-[0.01em] text-[var(--foreground)] md:text-[16.5px]"
                              >
                                {isFirstText ? (
                                  <>
                                    <span
                                      aria-hidden="true"
                                      className="float-left mr-3 font-serif text-[52px] font-normal leading-[0.85] text-[var(--accent-soft)]"
                                    >
                                      {Array.from(piece.text)[0]}
                                    </span>
                                    <WordFlow
                                      text={piece.text.slice(Array.from(piece.text)[0].length)}
                                      stagger={0.008}
                                    />
                                  </>
                                ) : (
                                  <WordFlow text={piece.text} stagger={0.008} />
                                )}
                              </p>
                            );
                          });
                        })()}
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
