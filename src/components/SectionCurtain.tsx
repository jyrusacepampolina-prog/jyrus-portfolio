"use client";

import { motion, useReducedMotion } from "framer-motion";

type Variant = "wipe" | "diagonal" | "circle" | "layered";

const EASE = [0.76, 0, 0.24, 1] as const;
const VIEWPORT = { once: true, margin: "-12%" } as const;

const CLIPS: Record<Exclude<Variant, "layered">, [string, string]> = {
  wipe: ["inset(0% 0% 0% 0%)", "inset(0% 0% 100% 0%)"],
  diagonal: [
    "polygon(0 0, 100% 0, 100% 100%, 0 78%)",
    "polygon(0 0, 100% 0, 100% 0%, 0 0%)",
  ],
  circle: ["circle(145% at 50% 0%)", "circle(0% at 50% 0%)"],
};

export default function SectionCurtain({
  color,
  accent = "rgba(182, 154, 98, 0.75)",
  variant = "wipe",
}: {
  color: string;
  accent?: string;
  variant?: Variant;
}) {
  const reduce = useReducedMotion();
  if (reduce) return null;

  const letterbox = (
    <>
      <motion.div
        className="pointer-events-none fixed inset-x-0 top-0 z-[45] bg-[#0d0908]"
        variants={{
          hidden: { height: 0 },
          show: {
            height: [0, "6vh", "6vh", 0],
            transition: { duration: 1.7, times: [0, 0.22, 0.65, 1], ease: "easeInOut" },
          },
        }}
      />
      <motion.div
        className="pointer-events-none fixed inset-x-0 bottom-0 z-[45] bg-[#0d0908]"
        variants={{
          hidden: { height: 0 },
          show: {
            height: [0, "6vh", "6vh", 0],
            transition: { duration: 1.7, times: [0, 0.22, 0.65, 1], ease: "easeInOut" },
          },
        }}
      />
    </>
  );

  const flash = (
    <motion.div
      className="pointer-events-none absolute inset-x-0 top-0 z-[21] h-[38vh]"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 50% 30%, rgba(255, 240, 214, 0.85), transparent 70%)",
      }}
      variants={{
        hidden: { opacity: 0 },
        show: {
          opacity: [0, 0.3, 0],
          transition: { duration: 1.1, delay: 0.5, times: [0, 0.25, 1], ease: "easeOut" },
        },
      }}
    />
  );

  // Golden light streak whipping across the full viewport as the cut happens
  const streak = (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-y-0 left-0 z-[46] w-[46vw] -skew-x-12"
      style={{
        background:
          "linear-gradient(90deg, transparent, rgba(212,184,126,0.1) 32%, rgba(255,240,214,0.24) 50%, rgba(212,184,126,0.1) 68%, transparent)",
      }}
      variants={{
        hidden: { x: "-170%", opacity: 0 },
        show: {
          x: "330%",
          opacity: [0, 1, 1, 0],
          transition: {
            x: { duration: 1.15, delay: 0.08, ease: [0.65, 0, 0.35, 1] },
            opacity: { duration: 1.15, delay: 0.08, times: [0, 0.2, 0.75, 1] },
          },
        },
      }}
    />
  );

  if (variant === "layered") {
    return (
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[38vh]"
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
      >
        {letterbox}
        <motion.div
          className="absolute inset-0"
          style={{ background: accent }}
          variants={{
            hidden: { clipPath: "inset(0% 0% 0% 0%)" },
            show: {
              clipPath: "inset(0% 0% 100% 0%)",
              transition: { duration: 0.9, ease: EASE },
            },
          }}
        />
        <motion.div
          className="absolute inset-0"
          style={{ background: color }}
          variants={{
            hidden: { clipPath: "inset(0% 0% 0% 0%)" },
            show: {
              clipPath: "inset(0% 0% 100% 0%)",
              transition: { duration: 0.9, delay: 0.18, ease: EASE },
            },
          }}
        />
        <motion.span
          className="curtain-edge"
          variants={{
            hidden: { top: "100%" },
            show: { top: "0%", transition: { duration: 0.9, delay: 0.18, ease: EASE } },
          }}
        />
        {flash}
        {streak}
      </motion.div>
    );
  }

  const [from, to] = CLIPS[variant];

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[38vh]"
      style={{ background: color }}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={{
        hidden: { clipPath: from },
        show: { clipPath: to, transition: { duration: 1, ease: EASE } },
      }}
    >
      {letterbox}
      {variant === "wipe" ? (
        <motion.span
          className="curtain-edge"
          variants={{
            hidden: { top: "100%" },
            show: { top: "0%", transition: { duration: 1, ease: EASE } },
          }}
        />
      ) : null}
      {flash}
      {streak}
    </motion.div>
  );
}
