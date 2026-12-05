import { Suspense } from "react";
import { connection } from "next/server";
import IntroSequence from "@/components/IntroSequence";
import Hero from "@/components/sections/Hero";
import TableOfContents from "@/components/sections/TableOfContents";
import Marquee from "@/components/sections/Marquee";
import AboutIntro from "@/components/sections/AboutIntro";
import PortfolioClient from "@/components/sections/PortfolioClient";
import ContactSection from "@/components/sections/ContactSection";
import JourneyReflections from "@/components/sections/JourneyReflections";
import CollectedWorks from "@/components/sections/CollectedWorks";
import Acknowledgments from "@/components/sections/Acknowledgments";
import Closing from "@/components/sections/Closing";
import SectionCurtain from "@/components/SectionCurtain";
import SectionDivider from "@/components/SectionDivider";
import KineticStrip from "@/components/KineticStrip";
import PhotoBackdrop from "@/components/sections/PhotoBackdrop";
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

  const galleryImages = content.gallery
    .filter((g) => g.src)
    .map((g) => g.src as string);
  const fallbackBackdrops = [
    "/gallery-2.jpeg",
    "/gallery-3.jpeg",
    "/gallery-4.jpeg",
  ];
  const perSection = Math.max(1, Math.ceil(galleryImages.length / 3));
  const backdrops = [0, 1, 2].map((i) => {
    const slice = galleryImages.slice(i * perSection, (i + 1) * perSection);
    return slice.length > 0
      ? slice
      : [galleryImages[i] ?? fallbackBackdrops[i]];
  });

  return (
    <>
      <Hero content={content} />

      <Marquee
        text={`${content.profile.subject} — Akademikong Portfolio — S.Y. ${content.profile.schoolYear}`}
      />

      <TableOfContents />

      <div id="about" className="topo-section relative overflow-hidden">
        <SectionCurtain color="var(--surface)" variant="wipe" />
        <AboutIntro content={content} />
        <PhotoBackdrop srcs={backdrops[0]}>
          <div className="mx-auto max-w-[1100px] px-6 pb-24">
            <JourneyReflections content={content} />
          </div>
        </PhotoBackdrop>
      </div>

      <div id="archive" className="topo-section relative overflow-hidden">
        <SectionCurtain color="#221810" variant="wipe" />
        <CollectedWorks content={content} />
      </div>

      <div id="about-tail" className="topo-section relative">
        <PhotoBackdrop srcs={backdrops[2]}>
          <div className="mx-auto max-w-[1100px] px-6 pb-24">
            <Acknowledgments content={content} />
          </div>
        </PhotoBackdrop>
      </div>

      <KineticStrip text="Mga Gawain Akademiko" className="topo-section" />

      <div id="portfolio" className="topo-section relative overflow-hidden">
        <SectionCurtain color="var(--surface)" variant="diagonal" />
        <PortfolioClient
          activities={published}
          certificates={content.certificates}
          awards={content.awards}
        />
      </div>

      <div id="contact" className="topo-section relative overflow-hidden">
        <SectionCurtain color="var(--surface)" variant="circle" />
        <SectionDivider className="pt-16" />
        <ContactSection content={content} />
      </div>

      <KineticStrip
        text="Hanggang sa Muli"
        reverse
        className="topo-section"
      />

      <Closing content={content} />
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
