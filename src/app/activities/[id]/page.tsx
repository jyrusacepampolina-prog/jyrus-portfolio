import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import Reveal from "@/components/Reveal";
import { readContent } from "@/lib/db";
import type { Activity } from "@/lib/types";

async function loadActivity(id: string): Promise<{
  activity: Activity;
  prev: Activity | null;
  next: Activity | null;
} | null> {
  await connection();
  const content = readContent();
  const activities = content.activities
    .filter((a) => a.published)
    .sort((a, b) => a.number - b.number);
  const index = activities.findIndex((a) => a.id === id);
  if (index === -1) return null;
  return {
    activity: activities[index],
    prev: index > 0 ? activities[index - 1] : null,
    next: index < activities.length - 1 ? activities[index + 1] : null,
  };
}

function formatDate(date: string | null): string | null {
  if (!date) return null;
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime())
    ? date
    : parsed.toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric" });
}

async function ActivityBody({ id }: { id: string }) {
  const data = await loadActivity(id);
  if (!data) notFound();
  const { activity, prev, next } = data;

  return (
    <article className="relative px-5 pt-36 pb-28 md:px-8">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <Link
            href="/activities"
            className="text-[11px] font-medium tracking-[0.25em] text-[var(--muted)] uppercase transition-colors hover:text-[var(--gold)]"
          >
            ← Back to Activities
          </Link>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="font-display text-5xl text-[var(--gold)] md:text-6xl">
              {String(activity.number).padStart(2, "0")}
            </span>
            <span className="rounded-full border border-[var(--border-soft)] px-4 py-1.5 text-[10px] tracking-[0.2em] text-[var(--muted)] uppercase">
              {activity.category || "Activity"}
            </span>
            {formatDate(activity.date) ? (
              <span className="text-[11px] tracking-[0.2em] text-[var(--muted)] uppercase">
                {formatDate(activity.date)}
              </span>
            ) : null}
          </div>
          <h1 className="mt-6 font-serif text-4xl font-light leading-tight text-[var(--foreground)] md:text-5xl">
            {activity.title}
          </h1>
          {activity.competency ? (
            <div className="glass-card mt-8 rounded-2xl p-6">
              <p className="mb-1 text-[10px] font-medium tracking-[0.3em] text-[var(--gold)] uppercase">
                Learning Competency
              </p>
              <p className="leading-relaxed text-[var(--foreground)]">{activity.competency}</p>
            </div>
          ) : null}
          {activity.contributors.length > 0 ? (
            <p className="mt-6 text-sm text-[var(--muted)]">
              <span className="tracking-[0.2em] uppercase">Group members: </span>
              {activity.contributors.join(", ")}
            </p>
          ) : null}
          <div className="hairline my-10 w-full" />
        </Reveal>

        <Reveal delay={0.1}>
          <div className="space-y-6 leading-[1.9] whitespace-pre-line text-[var(--foreground)]">
            {activity.content}
          </div>
        </Reveal>

        {activity.images.length > 0 ? (
          <Reveal delay={0.15}>
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {activity.images.map((img) => (
                <img
                  key={img}
                  src={`/api/media/${img}`}
                  alt=""
                  loading="lazy"
                  className="w-full rounded-2xl border border-[var(--border-soft)] object-cover"
                />
              ))}
            </div>
          </Reveal>
        ) : null}

        {activity.attachment ? (
          <Reveal delay={0.2}>
            <div className="mt-12 flex flex-wrap gap-4">
              <a
                href={`/api/media/${activity.attachment}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[var(--gold-dim)] px-7 py-3 text-xs font-medium tracking-[0.2em] text-[var(--gold)] uppercase transition-colors hover:bg-[var(--glow)]"
              >
                View original document
              </a>
              <a
                href={`/api/media/${activity.attachment}`}
                download
                className="rounded-full border border-[var(--border-soft)] px-7 py-3 text-xs font-medium tracking-[0.2em] text-[var(--muted)] uppercase transition-colors hover:border-[var(--gold-dim)] hover:text-[var(--foreground)]"
              >
                Download
              </a>
            </div>
          </Reveal>
        ) : null}

        <Reveal delay={0.25}>
          <div className="hairline my-14 w-full" />
          <nav aria-label="Activity navigation" className="grid gap-4 sm:grid-cols-2">
            {prev ? (
              <a
                href={`/activities/${prev.id}`}
                className="card-sheen glass-card group rounded-2xl p-6 transition-colors hover:border-[var(--gold-dim)]"
              >
                <p className="text-[10px] tracking-[0.25em] text-[var(--muted)] uppercase">
                  ← Previous
                </p>
                <p className="mt-2 font-serif text-lg text-[var(--foreground)] transition-colors group-hover:text-[var(--gold-soft)]">
                  {prev.title}
                </p>
              </a>
            ) : (
              <span />
            )}
            {next ? (
              <a
                href={`/activities/${next.id}`}
                className="card-sheen glass-card group rounded-2xl p-6 text-right transition-colors hover:border-[var(--gold-dim)]"
              >
                <p className="text-[10px] tracking-[0.25em] text-[var(--muted)] uppercase">Next →</p>
                <p className="mt-2 font-serif text-lg text-[var(--foreground)] transition-colors group-hover:text-[var(--gold-soft)]">
                  {next.title}
                </p>
              </a>
            ) : null}
          </nav>
        </Reveal>
      </div>
    </article>
  );
}

export const instant = false;

export default async function ActivityPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ActivityBody id={id} />;
}
