import Link from "next/link";
import type { Content } from "@/lib/types";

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
      <h3 className="text-lg font-bold text-[var(--foreground)]">{title}</h3>
      <div className="mt-6 space-y-8 border-l border-[var(--border-soft)] pl-6">
        {entries.length === 0 ? (
          <p className="relative text-sm text-[var(--muted)]">
            <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--accent-dim)] bg-[var(--background)]" />
            {emptyNote}
          </p>
        ) : (
          entries.map((entry) => (
            <article key={entry.id} className="relative">
              <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--accent)] bg-[var(--background)]" />
              <div className="flex items-start gap-4">
                {entry.logo ? (
                  <img
                    src={`/api/media/${entry.logo}`}
                    alt=""
                    className="h-10 w-10 flex-none rounded-full object-cover ring-1 ring-[var(--border-soft)]"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-[var(--glow)] text-xs font-bold text-[var(--accent-soft)]"
                  >
                    {entry.primary.slice(0, 2).toUpperCase()}
                  </span>
                )}
                <div className="min-w-0">
                  <h4 className="font-bold text-[var(--foreground)]">{entry.primary}</h4>
                  <p className="text-sm text-[var(--accent-soft)]">{entry.secondary}</p>
                  <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-[var(--muted)]">
                    {entry.range}
                  </p>
                  {entry.description ? (
                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                      {entry.description}
                    </p>
                  ) : null}
                </div>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}

function SummaryCard({
  label,
  count,
  href,
}: {
  label: string;
  count: number;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group relative block rounded-3xl border border-[var(--border-soft)] bg-[var(--surface)] p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--accent)]"
    >
      <div aria-hidden="true" className="relative mb-6 h-16 w-20">
        <span className="absolute left-1 top-2 h-14 w-16 -rotate-6 rounded-xl border border-[var(--border-soft)] bg-[var(--background-elevated)]" />
        <span className="absolute left-3 top-1 h-14 w-16 rotate-3 rounded-xl border border-[var(--border-soft)] bg-[var(--background)]" />
        <span className="absolute left-2 top-0 flex h-14 w-16 items-center justify-center rounded-xl border border-[var(--accent-dim)] bg-gradient-to-br from-[var(--accent)] to-[#1d3f99] text-xl font-extrabold text-white shadow-lg shadow-[var(--glow)]">
          {count}
        </span>
      </div>
      <p className="text-lg font-bold text-[var(--foreground)]">{label}</p>
      <p className="mt-1 text-sm text-[var(--muted)]">
        {count === 0 ? "Ready for your entries" : `${count} documented`}
      </p>
      <span
        aria-hidden="true"
        className="mt-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--glow)] text-[var(--accent)] transition-transform duration-300 group-hover:translate-x-1"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14m-6-6 6 6-6 6" />
        </svg>
      </span>
    </Link>
  );
}

export default function AboutIntro({ content }: { content: Content }) {
  const { profile, education, experience, activities, certificates, awards } = content;
  const published = activities.filter((a) => a.published).length;

  const projectCount = published;
  const certificateCount = certificates.length;
  const awardCount = awards.length;

  return (
    <section className="topo-dark relative overflow-hidden bg-[#050b19]">
      <div className="relative mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-center text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          About Me
        </h2>
        <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[var(--accent)]" />

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-3">
          <div className="order-2 lg:order-1">
            <p className="text-2xl font-bold leading-snug text-white">
              <span className="text-[var(--accent-soft)]">Ako si</span>{" "}
              {profile.fullName}
            </p>
            <p className="mt-5 leading-relaxed text-white/70">{profile.aboutIntro}</p>
            <a
              href={content.archive.pdf ? `/api/media/${content.archive.pdf}` : "#archive"}
              className="btn-accent mt-8"
            >
              View CV
            </a>
          </div>

          <div className="order-1 flex justify-center lg:order-2">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_center,rgba(48,101,242,0.25)_0%,transparent_70%)] blur-2xl"
              />
              {profile.portrait ? (
                <img
                  src={`/api/media/${profile.portrait}`}
                  alt={`Portrait of ${profile.fullName}`}
                  className="relative w-64 rounded-[2rem] object-cover shadow-2xl shadow-black/50 ring-1 ring-white/10 sm:w-72"
                />
              ) : (
                <div
                  aria-label="Portrait placeholder"
                  role="img"
                  className="relative flex w-64 items-center justify-center rounded-[2rem] border border-white/10 bg-gradient-to-b from-[#0b1426] to-[#12234d] shadow-2xl shadow-black/50 sm:w-72"
                  style={{ minHeight: "21rem" }}
                >
                  <span className="text-6xl font-extrabold tracking-tight text-white/15">
                    {profile.fullName
                      .split(" ")
                      .map((w) => w[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                  <span className="absolute bottom-5 text-xs uppercase tracking-[0.25em] text-white/35">
                    Portrait coming soon
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="order-3">
            <p className="text-lg font-bold text-white">Personal Introduction</p>
            <p className="mt-4 leading-relaxed text-white/70">{profile.goals}</p>
            <ul className="mt-6 space-y-2.5">
              {profile.interests.map((interest) => (
                <li
                  key={interest.title}
                  className="flex items-center gap-3 text-sm text-white/80"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                  {interest.title}
                </li>
              ))}
            </ul>
            <Link href="/portfolio" className="btn-outline mt-8 border-white/15 text-white">
              View Projects
            </Link>
          </div>
        </div>

        <div className="mt-24 grid gap-14 lg:grid-cols-2">
          <Timeline
            title="Education"
            emptyNote="Education entries will appear here once added in the dashboard."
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
          <Timeline
            title="Experience"
            emptyNote="Experience entries will appear here once added in the dashboard."
            entries={experience.map((e) => ({
              id: e.id,
              primary: e.organization,
              secondary: e.role,
              range: formatRange(e.startDate, e.endDate, e.status),
              description: e.description,
              logo: e.logo,
              status: e.status,
            }))}
          />
        </div>

        <div className="mt-24 grid gap-6 sm:grid-cols-3">
          <SummaryCard
            label="Academic Projects"
            count={projectCount}
            href="/portfolio?tab=projects"
          />
          <SummaryCard
            label="Certificates"
            count={certificateCount}
            href="/portfolio?tab=certificates"
          />
          <SummaryCard
            label="Awards & Achievements"
            count={awardCount}
            href="/portfolio?tab=awards"
          />
        </div>
      </div>
    </section>
  );
}
