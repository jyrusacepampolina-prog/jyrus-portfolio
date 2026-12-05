"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import type { Content } from "@/lib/types";
import MorphBlob from "@/components/MorphBlob";
import GlowOrb from "@/components/sections/GlowOrb";
import GoldDust from "@/components/GoldDust";
import SplitChars from "@/components/SplitChars";
import Magnetic from "@/components/Magnetic";

export default function Hero({ content }: { content: Content }) {
  const reduce = useReducedMotion();
  const { profile } = content;
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 700], [0, 130]);
  const bgScale = useTransform(scrollY, [0, 500, 1000], [1.06, 1, 1.22]);
  const bgBlurFade = useTransform(scrollY, [450, 950], [0, 1]);
  const textY = useTransform(scrollY, [0, 600], [0, -60]);
  const textOpacity = useTransform(scrollY, [0, 450], [1, 0]);
  const recede = useTransform(scrollY, [0, 520], [1, 0.9]);
  const recedeRadius = useTransform(scrollY, [0, 520], [0, 44]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 55, damping: 18 });
  const smy = useSpring(my, { stiffness: 55, damping: 18 });
  const bgMX = useTransform(smx, [-1, 1], [16, -16]);
  const bgMY = useTransform(smy, [-1, 1], [10, -10]);
  const fgMX = useTransform(smx, [-1, 1], [-9, 9]);
  const fgMY = useTransform(smy, [-1, 1], [-6, 6]);

  const onOrient = (event: React.PointerEvent<HTMLElement>) => {
    if (reduce || event.pointerType === "touch") return;
    mx.set((event.clientX / window.innerWidth) * 2 - 1);
    my.set((event.clientY / window.innerHeight) * 2 - 1);
  };

  return (
    <section
      id="home"
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden"
      aria-label="Home"
      onPointerMove={onOrient}
    >
      <motion.div
        className="absolute inset-0 overflow-hidden"
        style={reduce ? undefined : { scale: recede, borderRadius: recedeRadius }}
      >
      <div className="absolute inset-0">
        <motion.div
          className="h-full w-full"
          style={reduce ? undefined : { y: bgY, x: bgMX, scale: bgScale }}
          initial={reduce ? undefined : { clipPath: "inset(14% 10% 14% 10%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 1.7, ease: [0.76, 0, 0.24, 1] }}
        >
          <img
            src={profile.heroImage ? `/api/media/${profile.heroImage}` : "/hero-default.jpeg"}
            alt=""
            className="animate-hero-zoom h-full w-full object-cover object-center sepia-[0.24] saturate-[1.1] contrast-[1.05]"
          />
          {/* Pre-blurred duplicate crossfades in on scroll — avoids animating
              a blur filter over a full-viewport image (expensive repaint). */}
          <motion.img
            src={profile.heroImage ? `/api/media/${profile.heroImage}` : "/hero-default.jpeg"}
            alt=""
            aria-hidden="true"
            className="animate-hero-zoom absolute inset-0 h-full w-full scale-[1.04] object-cover object-center blur-[9px] sepia-[0.24] saturate-[1.1] contrast-[1.05]"
            style={reduce ? { opacity: 0 } : { opacity: bgBlurFade }}
          />
        </motion.div>
        <div className="absolute inset-0 bg-[#17110d]/45" />
        <span aria-hidden="true" className="beam beam-a" />
        <span aria-hidden="true" className="beam beam-b" />
        <span
          aria-hidden="true"
          className="halo halo-hi left-[calc(50%-290px)] top-[6%] hidden h-[580px] w-[580px] sm:block"
        />
        <MorphBlob className="bottom-[-130px] right-[-150px] h-[460px] w-[460px]" />
        <GoldDust density={46} />
        <GlowOrb className="bottom-[-140px] left-1/2 h-[420px] w-[420px] -translate-x-1/2" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[var(--section-bg)]" />
      </div>

      <motion.div
        style={reduce ? undefined : { x: fgMX, y: fgMY }}
        className="relative z-10 h-full"
      >
      <motion.div
        style={reduce ? undefined : { y: textY, opacity: textOpacity }}
        className="mx-auto flex h-full max-w-[1100px] flex-col justify-end px-6 pb-24 md:pb-28"
      >
        <motion.p
          initial={reduce ? undefined : { opacity: 0, letterSpacing: "0.9em" }}
          animate={{ opacity: 1, letterSpacing: "0.45em" }}
          transition={{ delay: 0.3, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-label text-[11px] font-semibold uppercase text-[var(--gold-soft)]"
        >
          Akademikong Portfolio &middot; S.Y. {profile.schoolYear}
        </motion.p>

        <h1 className="relative mt-4">
          <SplitChars
            text="PILING LARANG"
            delay={0.5}
            stagger={0.05}
            className="title-glow chroma block font-serif text-[13vw] font-bold leading-[0.95] tracking-tight text-[#f7f3e9] sm:text-7xl md:text-[92px]"
          />
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-[#f7f3e9]/15 to-transparent"
            initial={reduce ? undefined : { x: "-180%", opacity: 0 }}
            animate={{ x: "440%", opacity: [0, 1, 1, 0] }}
            transition={{
              delay: 2,
              duration: 1.35,
              ease: "easeInOut",
              repeat: Infinity,
              repeatDelay: 8,
            }}
          />
        </h1>

        <motion.p
          initial={reduce ? undefined : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-3 font-quote text-2xl italic text-[#f7f3e9]/90 md:text-3xl"
        >
          <SplitChars text={profile.filipinoTagline} delay={1} stagger={0.012} />
        </motion.p>

        <motion.div
          initial={reduce ? undefined : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 font-label text-[11px] font-semibold uppercase tracking-[0.3em] text-[#f7f3e9]/80"
        >
          {[profile.fullName, profile.gradeSection, profile.school].map((label, i) => (
            <span key={label} className="flex items-center gap-x-3">
              {i > 0 ? (
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[var(--gold)]" />
              ) : null}
              <span>{label}</span>
            </span>
          ))}
        </motion.div>

        <motion.div
          initial={reduce ? undefined : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="mt-9"
        >
          <Magnetic>
            <a href="#toc" className="btn-accent">
              Explore My Portfolio
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </a>
          </Magnetic>
        </motion.div>
      </motion.div>
      </motion.div>

      <motion.a
        href="#toc"
        aria-label="Scroll to table of contents"
        initial={reduce ? undefined : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2"
      >
        <span className="flex h-9 w-6 items-start justify-center rounded-full border border-[#f7f3e9]/40 p-1.5">
          <span className="h-2 w-1 animate-bounce rounded-full bg-[#f7f3e9]/80" />
        </span>
      </motion.a>
      </motion.div>
    </section>
  );
}
