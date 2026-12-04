import Reveal from "@/components/Reveal";
import DrawLine from "@/components/DrawLine";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <p className="mb-3 font-label text-[11px] font-semibold tracking-[0.35em] text-[var(--gold)] uppercase">
        {eyebrow}
      </p>
      <h2 className="title-shimmer font-serif text-4xl font-light md:text-5xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 max-w-2xl font-serif text-lg italic text-[var(--muted)]">{subtitle}</p>
      ) : null}
      <DrawLine className="hairline mt-8 w-full max-w-xs" delay={0.15} />
    </Reveal>
  );
}
