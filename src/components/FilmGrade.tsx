"use client";

import { useState } from "react";
import {
  motion,
  type MotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

/**
 * Cinematic film grade overlay.
 * The letterbox bars and vignette breathe with scroll velocity —
 * scroll fast and the frame tightens like a speed ramp; stop and
 * it relaxes back to the resting grade.
 *
 * The speed-reactive layers only exist while the visitor is actually
 * scrolling; at rest (the 99% case) they are unmounted so they cost nothing.
 */
export default function FilmGrade() {
  const reduce = useReducedMotion();
  // Mount the speed layers once, on the first fast scroll — after that they
  // stay mounted and simply fade to opacity 0 at rest. Mounting/unmounting
  // full-screen layers mid-scroll causes visible freezes on weaker GPUs.
  const [engaged, setEngaged] = useState(false);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const speed = useSpring(useTransform(velocity, (v) => Math.min(Math.abs(v) / 2400, 1)), {
    stiffness: 110,
    damping: 28,
  });

  useMotionValueEvent(speed, "change", (v) => {
    if (!engaged && v > 0.035) setEngaged(true);
  });

  if (reduce) return <div aria-hidden="true" className="film-grade" />;

  return (
    <>
      <div aria-hidden="true" className="film-grade" />
      {engaged ? <SpeedLayers speed={speed} /> : null}
    </>
  );
}

function SpeedLayers({ speed }: { speed: MotionValue<number> }) {
  const barScale = useTransform(speed, [0, 1], [0.55, 1]);
  const barOpacity = useTransform(speed, [0, 1], [0, 0.85]);
  const vignetteOpacity = useTransform(speed, [0, 1], [0, 0.6]);

  return (
    <>
      {/* Speed-reactive letterbox bars */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[236] h-[5vh] origin-top will-change-[transform,opacity]"
        style={{ scaleY: barScale, opacity: barOpacity }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-[236] h-[5vh] origin-bottom will-change-[transform,opacity]"
        style={{ scaleY: barScale, opacity: barOpacity }}
      />
      {/* Speed-reactive vignette deepening */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[236] will-change-[opacity]"
        style={{
          opacity: vignetteOpacity,
          background:
            "radial-gradient(ellipse 120% 95% at 50% 50%, transparent 52%, rgba(13, 9, 8, 0.5) 100%)",
        }}
      />
    </>
  );
}
