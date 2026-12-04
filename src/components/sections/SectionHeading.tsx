import Reveal from "@/components/Reveal";
import DrawLine from "@/components/DrawLine";
import SplitChars from "@/components/SplitChars";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  numeral,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  numeral?: string;
}) {
  return (
    <Reveal className="relative mb-12 md:mb-16">
      {numeral ? (
        <span
          aria-hidden="true"
          className="section-numeral pointer-events-auto absolute -top-14 right-0 hidden font-serif text-[150px] font-bold leading-none opacity-70 md:block"
        >
          {numeral}
        </span>
      ) : null}
      <p className="mb-3 font-label text-[11px] font-semibold tracking-[0.35em] text-[var(--gold)] uppercase">
        <SplitChars text={eyebrow} />
      </p>
      <h2 className="title-shimmer font-serif text-4xl font-light md:text-5xl">
        <SplitChars text={title} delay={0.1} stagger={0.022} />
      </h2>
      {subtitle ? (
        <p className="mt-4 max-w-2xl font-serif text-lg italic text-[var(--muted)]">{subtitle}</p>
      ) : null}
      <DrawLine className="hairline mt-8 w-full max-w-xs" delay={0.15} />
    </Reveal>
  );
}
