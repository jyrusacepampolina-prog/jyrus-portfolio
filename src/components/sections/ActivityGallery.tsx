"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import type { Activity } from "@/lib/types";

function formatDate(date: string | null): string | null {
  if (!date) return null;
  const parsed = new Date(date);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toLocaleDateString("en-PH", { year: "numeric", month: "long", day: "numeric" });
  }
  return date;
}

export default function ActivityGallery({
  activities,
  limit,
}: {
  activities: Activity[];
  limit?: number;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(activities.map((a) => a.category).filter(Boolean)))],
    [activities]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return activities
      .filter((a) => (category === "All" ? true : a.category === category))
      .filter((a) =>
        q
          ? a.title.toLowerCase().includes(q) ||
            a.preview.toLowerCase().includes(q) ||
            (a.competency || "").toLowerCase().includes(q)
          : true
      )
      .slice(0, limit ?? activities.length);
  }, [activities, query, category, limit]);

  return (
    <div>
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Hanapin ang gawain…"
            aria-label="Search activities"
            className="w-full rounded-full border border-[var(--border-soft)] bg-[var(--background-elevated)] px-5 py-3 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)] focus:border-[var(--gold-dim)] focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={`rounded-full border px-4 py-2 text-[11px] font-medium tracking-[0.15em] uppercase transition-colors ${
                category === c
                  ? "border-[var(--gold)] bg-[var(--glow)] text-[var(--gold)]"
                  : "border-[var(--border-soft)] text-[var(--muted)] hover:border-[var(--gold-dim)] hover:text-[var(--foreground)]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="py-12 text-center font-serif text-lg italic text-[var(--muted)]">
          Walang nahanap na gawain.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((activity, i) => (
            <motion.a
              key={activity.id}
              href={`/activities/${activity.id}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: Math.min(i * 0.06, 0.4), ease: [0.22, 1, 0.36, 1] }}
              className="card-sheen glass-card group flex flex-col rounded-3xl p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--gold-dim)]"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="font-display text-3xl text-[var(--gold-dim)] transition-colors group-hover:text-[var(--gold)]">
                  {String(activity.number).padStart(2, "0")}
                </span>
                <span className="rounded-full border border-[var(--border-soft)] px-3 py-1 text-[10px] tracking-[0.2em] text-[var(--muted)] uppercase">
                  {activity.category || "Activity"}
                </span>
              </div>
              {activity.images[0] ? (
                <img
                  src={`/api/media/${activity.images[0]}`}
                  alt=""
                  loading="lazy"
                  className="mb-5 h-36 w-full rounded-xl object-cover"
                />
              ) : null}
              <h3 className="font-serif text-xl leading-snug text-[var(--foreground)] transition-colors group-hover:text-[var(--gold-soft)]">
                {activity.title}
              </h3>
              {formatDate(activity.date) ? (
                <p className="mt-2 text-[11px] tracking-[0.2em] text-[var(--muted)] uppercase">
                  {formatDate(activity.date)}
                </p>
              ) : null}
              <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-[var(--muted)]">
                {activity.preview || activity.content.slice(0, 140)}
              </p>
              <span className="mt-5 text-[11px] font-medium tracking-[0.25em] text-[var(--gold)] uppercase">
                View Activity →
              </span>
            </motion.a>
          ))}
        </div>
      )}
    </div>
  );
}
