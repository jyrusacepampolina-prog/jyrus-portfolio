import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/sections/SectionHeading";
import type { Content } from "@/lib/types";

export default function About({ content }: { content: Content }) {
  const { profile } = content;
  return (
    <section id="about" className="relative px-5 py-28 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About Me"
          title="Kilalanin ang May-akda"
          subtitle="Tungkol sa mag-aaral sa likod ng portfolio na ito."
        />

        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal delay={0.1}>
            <p className="font-serif text-xl leading-relaxed font-light text-[var(--foreground)] md:text-2xl">
              {profile.aboutIntro}
            </p>
            <div className="hairline my-10 w-full max-w-sm" />
            <h3 className="mb-4 text-[11px] font-medium tracking-[0.3em] text-[var(--gold)] uppercase">
              Mga Layunin
            </h3>
            <p className="max-w-2xl leading-relaxed text-[var(--muted)]">{profile.goals}</p>
          </Reveal>

          <div className="space-y-4">
            {profile.interests.map((interest, i) => (
              <Reveal key={interest.title} delay={0.15 + i * 0.1}>
                <div className="card-sheen glass-card group rounded-2xl p-6 transition-colors duration-500 hover:border-[var(--gold-dim)]">
                  <div className="flex items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--gold-dim)] text-[11px] font-medium tracking-widest text-[var(--gold)]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="font-serif text-lg text-[var(--foreground)]">{interest.title}</p>
                      <p className="text-xs text-[var(--muted)]">{interest.filipino}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
