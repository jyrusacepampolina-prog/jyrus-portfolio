import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-[var(--border-soft)] px-5 py-12 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 text-center">
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--gold-dim)] font-display text-base tracking-widest text-[var(--gold)]">
          {site.initials}
        </span>
        <div>
          <p className="font-serif text-xl text-[var(--foreground)]">{site.fullName}</p>
          <p className="mt-1 text-xs tracking-[0.2em] text-[var(--muted)] uppercase">
            {site.gradeSection} · {site.school}
          </p>
        </div>
        <div className="hairline w-40" />
        <p className="max-w-md font-serif text-sm italic text-[var(--muted)]">
          {site.filipinoTagline}
        </p>
        <p className="text-[11px] tracking-[0.2em] text-[var(--muted)] uppercase">
          {site.subject} · S.Y. {site.schoolYear}
        </p>
      </div>
    </footer>
  );
}
