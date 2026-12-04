import type { Content } from "@/lib/types";
import FolderCards from "@/components/sections/FolderCards";
import PortraitFrame from "@/components/sections/PortraitFrame";
import Reveal from "@/components/Reveal";
import GlowOrb from "@/components/sections/GlowOrb";

function formatRange(start: string, endDate: string, status: string) {
  if (status) return status;
  if (start && endDate) return `${start} — ${endDate}`;
  return start || endDate || "";
}

function Timeline({
  title,
  entries,
  emptyNote,
}: {
  title: string;
  entries: {
    id: string;
    primary: string;
    secondary: string;
    range: string;
    description: string;
    logo: string | null;
    status: string;
  }[];
  emptyNote: string;
}) {
  return (
    <div>
      <h3 className="text-xl font-bold text-[var(--fg)]">{title}</h3>
      <div className="relative mt-7 space-y-9 pl-1">
        {entries.length === 0 ? (
          <p className="relative pl-10 text-sm leading-relaxed text-[var(--fg-soft)]">
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 flex h-6 w-6 items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--surface-strong)] text-[10px] font-bold text-[var(--fg-soft)]"
            >
              1
            </span>
            {emptyNote}
          </p>
        ) : (
          entries.map((entry, index) => {
            const current = index === 0;
            return (
              <article key={entry.id} className="relative">
                {index < entries.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute left-[11px] top-8 h-[calc(100%-0.5rem)] w-px bg-[var(--surface-border)]"
                  />
                )}
                <div className="flex items-start gap-4">
                  <span
                    aria-hidden="true"
                    className={`relative z-10 mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full text-[10px] font-bold ${
                      current
                        ? "bg-[var(--fg)] text-[var(--section-bg)]"
                        : "border border-[var(--surface-border)] bg-[var(--surface-strong)] text-[var(--fg-muted)]"
                    }`}
                  >
                    {index + 1}
                  </span>
                  {entry.logo ? (
                    <img
                      src={`/api/media/${entry.logo}`}
                      alt=""
                      className="h-10 w-10 flex-none rounded-lg border border-[var(--surface-border)] object-cover"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 flex-none items-center justify-center rounded-lg border border-[var(--surface-border)] bg-[var(--surface-bg)] text-xs font-bold text-[var(--accent-soft)]"
                    >
                      {entry.primary.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <h4 className="text-[15px] font-semibold leading-snug text-[var(--fg)]">
                        {entry.primary}
                      </h4>
                      <span className="flex-none text-[11px] font-medium text-[var(--fg-soft)]">
                        {entry.range}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[13px] font-medium text-[var(--accent-soft)]">
                      {entry.secondary}
                    </p>
                    {entry.description ? (
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--fg-soft)]">
                        {entry.description}
                      </p>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}

export default function AboutIntro({ content }: { content: Content }) {
  const { profile, education } = content;

  return (
    <div className="relative mx-auto max-w-[1100px] px-6 pb-24 pt-28">
      <GlowOrb className="left-[-180px] top-[-60px] h-[360px] w-[360px] opacity-50" />
      <Reveal>
        <p className="text-center font-label text-[11px] uppercase tracking-[0.35em] text-[var(--gold-soft)]">
          Tungkol sa Akin
        </p>
        <h2 className="title-shimmer mt-4 text-center font-serif text-[40px] font-bold leading-tight text-[var(--fg)] sm:text-[44px]">
          About Me
        </h2>
      </Reveal>

      <div className="mt-20 grid items-start gap-12 lg:grid-cols-[1fr_1.05fr_0.85fr] lg:gap-10">
        <Reveal className="order-2 lg:order-1" delay={0.05}>
          <div>
          <h3 className="font-serif text-[42px] font-bold leading-[1.1] tracking-tight sm:text-[48px]">
            <span className="text-[var(--accent-soft)]">Hi, I&rsquo;m</span>
            <span className="mt-1 block text-[var(--fg)]">{profile.fullName}</span>
          </h3>
          <a
            href={content.archive.pdf ? `/api/media/${content.archive.pdf}` : "#archive"}
            className="btn-accent mt-9"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
              <path d="M14 2v6h6M9 15h6M9 11h2" />
            </svg>
            View CV
          </a>
          </div>
        </Reveal>

        <Reveal className="order-1 flex justify-center lg:order-2" delay={0.15}>
          <div className="flex justify-center">
            <PortraitFrame
              src={profile.portrait ? `/api/media/${profile.portrait}` : "/portrait-default.jpeg"}
              alt={`Portrait of ${profile.fullName}`}
            />
          </div>
        </Reveal>

        <Reveal className="order-3" delay={0.25}>
          <div>
          <p className="text-[15px] leading-[1.85] text-[var(--fg-muted)]">{profile.aboutIntro}</p>
          <p className="mt-5 text-[15px] leading-[1.85] text-[var(--fg-muted)]">{profile.goals}</p>
          <ul className="mt-6 space-y-2.5">
            {profile.interests.map((interest) => (
              <li key={interest.title} className="flex items-center gap-3 text-[13px] font-medium text-[var(--fg-muted)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                {interest.title}
              </li>
            ))}
          </ul>
          <a href="#portfolio" className="btn-accent mt-9">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m8 6-6 6 6 6M16 6l6 6-6 6" />
            </svg>
            View Projects
          </a>
          </div>
        </Reveal>
      </div>

      <Reveal className="mx-auto mt-24 max-w-2xl">
        <Timeline
          title="Education"
          emptyNote="Education entries will appear here once added through the dashboard."
          entries={education.map((e) => ({
            id: e.id,
            primary: e.institution,
            secondary: e.field || e.qualification,
            range: formatRange(e.startDate, e.endDate, e.status),
            description: e.description,
            logo: e.logo,
            status: e.status,
          }))}
        />
      </Reveal>

      <FolderCards content={content} />
    </div>
  );
}
