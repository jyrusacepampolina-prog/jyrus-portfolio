import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/sections/SectionHeading";

function PendingPanel({
  title,
  message,
}: {
  title: string;
  message: string;
}) {
  return (
    <div className="card-sheen glass-card rounded-3xl p-8 md:p-12">
      <h3 className="font-serif text-2xl font-light text-[var(--foreground)]">{title}</h3>
      <div className="hairline my-6 w-full max-w-[120px]" />
      <p className="leading-relaxed text-[var(--muted)]">{message}</p>
      <div className="mt-6 space-y-3" aria-hidden>
        <div className="h-3 w-full rounded-full bg-[var(--border-soft)]" />
        <div className="h-3 w-5/6 rounded-full bg-[var(--border-soft)]" />
        <div className="h-3 w-2/3 rounded-full bg-[var(--border-soft)]" />
      </div>
      <p className="mt-8 text-[11px] tracking-[0.25em] text-[var(--muted)] uppercase">
        Editable via Admin Dashboard
      </p>
    </div>
  );
}

export default function JourneyReflections() {
  return (
    <>
      <section id="journey" className="relative px-5 py-28 md:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Learning Journey"
            title="Lakbay ng Pagkatuto"
            subtitle="Ang dokumentado na paglalakbay sa loob ng Piling Larang sa Filipino."
          />
          <Reveal delay={0.1}>
            <PendingPanel
              title="Isasalaysay mula sa mga dokumentadong gawain"
              message="Ang bahaging ito ay ibabatay lamang sa mga aktwal na gawain at impormasyong makikita sa compiled PDF. Walang gagawing personal na salaysay na wala sa orihinal na dokumento."
            />
          </Reveal>
        </div>
      </section>

      <section id="reflections" className="relative px-5 py-28 md:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Reflections"
            title="Mga Repleksyon"
            subtitle="Mga personal na realisasyon at pananaw mula sa pag-aaral."
          />
          <Reveal delay={0.1}>
            <PendingPanel
              title="Mga personal na repleksyon ng may-akda"
              message="Ang mga repleksyon ay isusulat mismo ng mag-aaral at maia-edit sa pamamagitan ng Admin Dashboard. Hindi ito awtomatikong bubuoin o gagawaan ng nilalaman."
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
