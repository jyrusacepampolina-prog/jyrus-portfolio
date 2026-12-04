import type { Content } from "@/lib/types";
import Reveal from "@/components/Reveal";

export default function Closing({ content }: { content: Content }) {
  const { profile, contact } = content;

  return (
    <section id="closing" className="relative bg-[var(--forest)] text-[#f7f3e9]" aria-label="Closing">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: "var(--topo-image)",
          backgroundSize: "900px 900px",
        }}
      />
      <div className="relative mx-auto max-w-3xl px-6 py-24 text-center md:py-28">
        <Reveal>
          <p className="font-label text-[11px] font-semibold uppercase tracking-[0.4em] text-[var(--gold-soft)]">
            Payapang Pagtatapos
          </p>
          <blockquote className="mt-8 font-quote text-3xl italic leading-snug md:text-4xl">
            &ldquo;Ang hindi marunong magmahal sa sariling wika, ay masahol pa sa malansang isda.&rdquo;
          </blockquote>
          <p className="mt-5 font-label text-xs font-semibold uppercase tracking-[0.3em] text-[#f7f3e9]/70">
            — Gat Jose Rizal
          </p>
          <div className="hairline mx-auto mt-10 w-full max-w-[160px]" />
          <p className="mt-10 font-quote text-xl italic text-[#f7f3e9]/85">
            {profile.tagline}
          </p>
        </Reveal>
      </div>

      <div className="relative border-t border-[#f7f3e9]/15">
        <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-2 px-6 py-8 text-center">
          <p className="font-label text-[11px] font-medium uppercase tracking-[0.25em] text-[#f7f3e9]/70">
            {profile.subject} &middot; {profile.gradeSection} &middot; S.Y. {profile.schoolYear}
          </p>
          <p className="font-label text-[11px] text-[#f7f3e9]/50">
            {contact.footerText ||
              `© ${new Date().getFullYear()} ${profile.fullName}. All Rights Reserved.`}
          </p>
        </div>
      </div>
    </section>
  );
}
