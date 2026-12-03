import IntroSequence from "@/components/IntroSequence";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Activities from "@/components/sections/Activities";
import JourneyReflections from "@/components/sections/JourneyReflections";
import Archive from "@/components/sections/Archive";
import Acknowledgments from "@/components/sections/Acknowledgments";
import Closing from "@/components/sections/Closing";

export default function Home() {
  return (
    <>
      <IntroSequence />
      <Hero />
      <div className="hairline mx-auto max-w-6xl" />
      <About />
      <div className="hairline mx-auto max-w-6xl" />
      <Activities />
      <div className="hairline mx-auto max-w-6xl" />
      <JourneyReflections />
      <div className="hairline mx-auto max-w-6xl" />
      <Archive />
      <div className="hairline mx-auto max-w-6xl" />
      <Acknowledgments />
      <Closing />
    </>
  );
}
