import { Suspense } from "react";
import { connection } from "next/server";
import IntroSequence from "@/components/IntroSequence";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Activities from "@/components/sections/Activities";
import JourneyReflections from "@/components/sections/JourneyReflections";
import Archive from "@/components/sections/Archive";
import Acknowledgments from "@/components/sections/Acknowledgments";
import Closing from "@/components/sections/Closing";
import { readContent } from "@/lib/db";

async function HomeSections() {
  await connection();
  const content = readContent();
  return (
    <>
      <Hero content={content} />
      <div className="hairline mx-auto max-w-6xl" />
      <About content={content} />
      <div className="hairline mx-auto max-w-6xl" />
      <Activities content={content} />
      <div className="hairline mx-auto max-w-6xl" />
      <JourneyReflections content={content} />
      <div className="hairline mx-auto max-w-6xl" />
      <Archive content={content} />
      <div className="hairline mx-auto max-w-6xl" />
      <Acknowledgments content={content} />
      <Closing />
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
