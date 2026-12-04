import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import PortfolioClient from "@/components/sections/PortfolioClient";
import { publishedActivities, readContent } from "@/lib/db";

export const metadata: Metadata = {
  title: "Academic Portfolio",
};

export const instant = false;

async function PortfolioSections() {
  await connection();
  const content = readContent();
  const activities = publishedActivities(content).map((a) => ({
    id: a.id,
    number: a.number,
    title: a.title,
    category: a.category,
    date: a.date,
    preview: a.preview,
    images: a.images,
  }));
  return (
    <div className="topo-light min-h-screen bg-[#f8f9fc]">
      <PortfolioClient
        activities={activities}
        certificates={content.certificates}
        awards={content.awards}
      />
    </div>
  );
}

export default function PortfolioPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <PortfolioSections />
    </Suspense>
  );
}
