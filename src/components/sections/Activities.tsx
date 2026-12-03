import Link from "next/link";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/sections/SectionHeading";
import ActivityGallery from "@/components/sections/ActivityGallery";
import { publishedActivities } from "@/lib/db";
import type { Content } from "@/lib/types";

function formatDate(date: string | null): string | null {
  if (!date) return null;
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime())
    ? date
    : parsed.toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric" });
}

export default function Activities({ content }: { content: Content }) {
  const activities = publishedActivities(content);
  const categories = new Set(activities.map((a) => a.category).filter(Boolean));
  const featured = activities.find((a) => a.featured) || null;
  const outputs = activities.filter((a) => a.attachment || a.images.length > 0).length;

  const stats = [
    { label: "Activities", value: activities.length },
    { label: "Categories", value: categories.size },
    { label: "Documented Outputs", value: outputs },
  ];

  return (
    <section id="activities" className="relative px-5 py-28 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="My Activities"
          title="Mga Gawain at Outputs"
          subtitle="Ang puso ng portfolio — koleksiyon ng mga gawaing pang-akademiko."
        />

        {activities.length === 0 ? (
          <Reveal delay={0.1}>
            <div className="card-sheen glass-card rounded-3xl border border-[var(--border-soft)] p-10 text-center md:p-16">
              <span
                aria-hidden
                className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-[var(--gold-dim)] text-[var(--gold)]"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
                </svg>
              </span>
              <h3 className="font-serif text-2xl font-light text-[var(--foreground)]">
                Inaantay ang Compiled PDF
              </h3>
              <p className="mx-auto mt-4 max-w-xl leading-relaxed text-[var(--muted)]">
                Ang aktibong galeriya ng mga gawain ay ilalagay mula sa orihinal na compiled
                portfolio document. Walang iimbentang gawain, petsa, o nilalaman — ang bawat
                activity ay kukunin nang direkta sa orihinal na PDF at maaaring suriin bago
                ilathala.
              </p>
              <p className="mt-6 text-[11px] tracking-[0.25em] text-[var(--muted)] uppercase">
                Awaiting the compiled portfolio PDF
              </p>
            </div>
          </Reveal>
        ) : (
          <>
            <Reveal delay={0.05}>
              <div className="mb-16 grid grid-cols-3 gap-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="glass-card rounded-2xl p-6 text-center md:p-8"
                  >
                    <p className="font-display text-4xl text-[var(--gold)] md:text-5xl">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-[10px] font-medium tracking-[0.25em] text-[var(--muted)] uppercase md:text-[11px]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            {featured ? (
              <Reveal delay={0.1}>
                <Link
                  href={`/activities/${featured.id}`}
                  className="card-sheen glass-card group mb-16 block overflow-hidden rounded-3xl transition-colors hover:border-[var(--gold-dim)]"
                >
                  <div className="grid md:grid-cols-[0.9fr_1.1fr]">
                    {featured.images[0] ? (
                      <img
                        src={`/api/media/${featured.images[0]}`}
                        alt=""
                        loading="lazy"
                        className="h-56 w-full object-cover md:h-full"
                      />
                    ) : (
                      <div
                        className="flex h-56 items-center justify-center md:h-full"
                        style={{
                          background:
                            "linear-gradient(160deg, var(--surface) 0%, var(--background-elevated) 100%)",
                        }}
                      >
                        <span className="font-display text-7xl text-[var(--gold-dim)]">
                          {String(featured.number).padStart(2, "0")}
                        </span>
                      </div>
                    )}
                    <div className="flex flex-col justify-center p-8 md:p-12">
                      <p className="mb-3 text-[10px] font-medium tracking-[0.3em] text-[var(--gold)] uppercase">
                        Featured Activity · {featured.category || "Activity"}
                      </p>
                      <h3 className="font-serif text-3xl font-light leading-tight text-[var(--foreground)] transition-colors group-hover:text-[var(--gold-soft)] md:text-4xl">
                        {featured.title}
                      </h3>
                      {formatDate(featured.date) ? (
                        <p className="mt-3 text-[11px] tracking-[0.2em] text-[var(--muted)] uppercase">
                          {formatDate(featured.date)}
                        </p>
                      ) : null}
                      <p className="mt-4 line-clamp-3 leading-relaxed text-[var(--muted)]">
                        {featured.preview || featured.content.slice(0, 180)}
                      </p>
                      <span className="mt-6 text-[11px] font-medium tracking-[0.25em] text-[var(--gold)] uppercase">
                        Read the full activity →
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ) : null}

            <ActivityGallery activities={activities} limit={6} />

            {activities.length > 6 ? (
              <Reveal delay={0.1}>
                <div className="mt-12 text-center">
                  <Link
                    href="/activities"
                    className="inline-block rounded-full border border-[var(--gold-dim)] px-8 py-3 text-xs font-medium tracking-[0.2em] text-[var(--gold)] uppercase transition-colors hover:bg-[var(--glow)]"
                  >
                    View the complete gallery
                  </Link>
                </div>
              </Reveal>
            ) : null}
          </>
        )}
      </div>
    </section>
  );
}
