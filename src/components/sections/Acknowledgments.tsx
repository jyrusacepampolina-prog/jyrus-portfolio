import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/sections/SectionHeading";
import { site } from "@/lib/site";

export default function Acknowledgments() {
  return (
    <section id="acknowledgments" className="relative px-5 py-28 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Acknowledgments"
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
                {site.teacher.name}
              </h3>
              <p className="mt-2 text-sm text-[var(--muted)]">
                {site.teacher.role}
                <br />
                {site.teacher.school}
              </p>
              <div className="hairline my-8 w-full max-w-[140px]" />
              <p className="font-serif text-lg leading-relaxed italic text-[var(--foreground)]">
                &ldquo;Nagpapasalamat ako nang taos-puso kay G. Jose Martin P. Bongao, ang aming
                guro sa Piling Larang, sa kanyang gabay, pasensya, at inspirasyon. Ang kanyang
                pagtuturo ay hindi lamang nagturo sa akin ng mga aralin sa asignatura, kundi
                pati na rin ng disiplina at pagpapahalaga sa bawat gawain.&rdquo;
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="card-sheen glass-card flex h-full flex-col rounded-3xl p-10">
              <p className="mb-2 text-[11px] font-medium tracking-[0.3em] text-[var(--gold)] uppercase">
                Dedication
              </p>
              <h3 className="font-serif text-3xl font-light text-[var(--foreground)]">
                Paglalaan
              </h3>
              <div className="hairline my-8 w-full max-w-[140px]" />
              <p className="flex-1 font-serif text-lg leading-relaxed italic text-[var(--foreground)]">
                &ldquo;Iniaalay ko ang portfolio na ito sa aking pamilya na laging sumusuporta sa
                aking pag-aaral, at sa lahat ng nagtulungan upang maisakatuparan ang mga
                gawaing nakalimbag sa pahinang ito.&rdquo;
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
