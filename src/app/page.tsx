import { Suspense } from "react";
import { connection } from "next/server";
import IntroSequence from "@/components/IntroSequence";
import Hero from "@/components/sections/Hero";
import { readContent } from "@/lib/db";

async function HomeSections() {
  await connection();
  const content = readContent();
  return (
    <>
      <Hero content={content} />
      <div className="hairline mx-auto max-w-4xl" />
      <section className="mx-auto max-w-4xl px-6 py-16 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-[var(--muted)]">
          {content.profile.schoolYear}
        </p>
        <h2 className="mt-4 text-2xl font-bold text-[var(--foreground)]">
          {content.profile.subject}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[var(--muted)]">
          A compilation of school activities, written outputs, and performance
          tasks — organized in the portfolio.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm">
          <span className="rounded-full border border-[var(--border-soft)] bg-[var(--surface)] px-4 py-1.5 text-[var(--muted)]">
            {content.teacher.name} · {content.teacher.role}
          </span>
        </div>
      </section>
    </>
  );
}

export default function Home() {
  return (
    <>
      <IntroSequence />
      <Suspense fallback={<div className="min-h-screen" />}>
        <HomeSections />
      </Suspense>
    </>
  );
}
