import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import SectionHeading from "@/components/sections/SectionHeading";
import ActivityGallery from "@/components/sections/ActivityGallery";
import Reveal from "@/components/Reveal";
import { readContent } from "@/lib/db";

export const metadata: Metadata = {
  title: "Activities",
};

async function AllActivities() {
  await connection();
  const content = readContent();
  const activities = content.activities
    .filter((a) => a.published)
    .sort((a, b) => a.number - b.number);

  return (
    <section className="relative px-5 pt-36 pb-28 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="My Activities"
          title="Kumpletong Galeriya"
          subtitle="Lahat ng naitalang gawain, outputs, at performance tasks."
        />
        {activities.length === 0 ? (
          <Reveal delay={0.1}>
            <p className="py-16 text-center font-serif text-xl italic text-[var(--muted)]">
              Wala pang naitalang gawain. Ang galeriya ay pupunan mula sa compiled portfolio PDF.
            </p>
          </Reveal>
        ) : (
          <ActivityGallery activities={activities} />
        )}
      </div>
    </section>
  );
}

export default function ActivitiesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <AllActivities />
    </Suspense>
  );
}
