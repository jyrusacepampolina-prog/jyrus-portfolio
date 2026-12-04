import Reveal from "@/components/Reveal";
import WordFlow from "@/components/WordFlow";
import SectionHeading from "@/components/sections/SectionHeading";
import type { Content } from "@/lib/types";

export default function Acknowledgments({ content }: { content: Content }) {
  return (
    <section id="acknowledgments" className="relative px-5 py-28 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Acknowledgments"
            numeral="06"
          title="Pasasalamat at Paglalaan"
          subtitle="Saludo sa mga taong naging bahagi ng paglalakbay na ito."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal delay={0.1}>
            <div className="card-sheen glass-card h-full rounded-3xl p-10">
              <p className="mb-2 text-[11px] font-medium tracking-[0.3em] text-[var(--gold)] uppercase">
                Guro
              </p>
              <h3 className="font-serif text-3xl font-light text-[var(--foreground)]">
                {content.teacher.name}
              </h3>
              <p className="mt-2 text-sm text-[var(--muted)]">
                {content.teacher.role}
                <br />
                {content.teacher.school}
              </p>
              <div className="hairline my-8 w-full max-w-[140px]" />
              <p className="font-serif text-lg leading-relaxed italic text-[var(--foreground)]">
                &ldquo;
                <WordFlow text={content.acknowledgments.teacherMessage} delay={0.15} stagger={0.012} />
                &rdquo;
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="card-sheen glass-card flex h-full flex-col rounded-3xl p-10">
              <p className="mb-2 text-[11px] font-medium tracking-[0.3em] text-[var(--gold)] uppercase">
                Dedication
              </p>
              <h3 className="font-serif text-3xl font-light text-[var(--foreground)]">Paglalaan</h3>
              <div className="hairline my-8 w-full max-w-[140px]" />
              <p className="flex-1 font-serif text-lg leading-relaxed italic text-[var(--foreground)]">
                &ldquo;
                <WordFlow text={content.acknowledgments.dedication} delay={0.25} stagger={0.012} />
                &rdquo;
              </p>
              <p className="mt-8 text-[11px] tracking-[0.25em] text-[var(--muted)] uppercase">
                Editable via Admin Dashboard
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
