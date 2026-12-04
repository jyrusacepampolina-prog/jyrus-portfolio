import { Suspense } from "react";
import { connection } from "next/server";
import IntroSequence from "@/components/IntroSequence";
import Hero from "@/components/sections/Hero";
import AboutIntro from "@/components/sections/AboutIntro";
import PortfolioClient from "@/components/sections/PortfolioClient";
import ContactSection from "@/components/sections/ContactSection";
import JourneyReflections from "@/components/sections/JourneyReflections";
import Archive from "@/components/sections/Archive";
import Acknowledgments from "@/components/sections/Acknowledgments";
import Snapshots from "@/components/sections/Snapshots";
import { readContent } from "@/lib/db";
import type { Content } from "@/lib/types";

async function HomeSections() {
  await connection();
  const content: Content = readContent();
  const published = content.activities
    .filter((a) => a.published)
    .sort((a, b) => a.number - b.number)
    .map((a) => ({
      id: a.id,
      number: a.number,
      title: a.title,
      category: a.category,
      date: a.date,
      preview: a.preview,
      images: a.images,
    }));

  return (
    <>
      <Hero content={content} />

      <div id="about" className="topo-dark">
        <AboutIntro content={content} />
        <div className="mx-auto max-w-[1100px] px-6 pb-24">
          <JourneyReflections content={content} />
        </div>
        <div id="archive" className="mx-auto max-w-[1100px] px-6 pb-24">
          <Archive content={content} />
        </div>
        <div className="mx-auto max-w-[1100px] px-6 pb-4">
          <Acknowledgments content={content} />
        </div>

        <Snapshots content={content} />
      </div>

      <div id="portfolio" className="topo-light theme-light">
        <PortfolioClient
          activities={published}
          certificates={content.certificates}
          awards={content.awards}
        />
      </div>

      <div id="contact" className="topo-light theme-light">
        <ContactSection content={content} />
      </div>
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
