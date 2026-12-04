import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import AboutIntro from "@/components/sections/AboutIntro";
import JourneyReflections from "@/components/sections/JourneyReflections";
import Archive from "@/components/sections/Archive";
import Acknowledgments from "@/components/sections/Acknowledgments";
import { readContent } from "@/lib/db";

export const metadata: Metadata = {
  title: "About",
};

export const instant = false;

async function AboutSections() {
  await connection();
  const content = readContent();
  return (
    <>
      <AboutIntro content={content} />
      <div className="hairline mx-auto max-w-4xl" />
      <JourneyReflections content={content} />
      <div className="hairline mx-auto max-w-4xl" />
      <div id="archive">
        <Archive content={content} />
      </div>
      <div className="hairline mx-auto max-w-4xl" />
      <Acknowledgments content={content} />
    </>
  );
}

export default function AboutPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <AboutSections />
    </Suspense>
  );
}
