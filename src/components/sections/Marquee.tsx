export default function Marquee({ text }: { text: string }) {
  const phrase = `${text} \u00b7 `;
  const row = phrase.repeat(6);

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-[var(--surface-border)] bg-[var(--surface)]/60 py-3.5"
    >
      <div className="marquee-track flex w-max items-center whitespace-nowrap">
        {[0, 1].map((copy) => (
          <span
            key={copy}
            className="marquee-run font-label text-[11px] font-semibold uppercase tracking-[0.5em] text-[var(--gold)]"
          >
            {row}
          </span>
        ))}
      </div>
    </div>
  );
}
