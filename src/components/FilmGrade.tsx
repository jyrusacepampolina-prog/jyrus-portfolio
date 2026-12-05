"use client";

import {
  motion,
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
 */
export default function FilmGrade() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const speed = useSpring(useTransform(velocity, (v) => Math.min(Math.abs(v) / 2400, 1)), {
    stiffness: 110,
    damping: 28,
  });

  const barScale = useTransform(speed, [0, 1], [0.55, 1]);
  const barOpacity = useTransform(speed, [0, 1], [0, 0.85]);
  const vignetteOpacity = useTransform(speed, [0, 1], [0, 0.6]);

  if (reduce) return <div aria-hidden="true" className="film-grade" />;

  return (
    <>
      <div aria-hidden="true" className="film-grade" />
      {/* Speed-reactive letterbox bars */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[236] h-[5vh] origin-top bg-[linear-gradient(180deg,rgba(13,9,8,0.92),rgba(13,9,8,0.55)_70%,transparent)]"
        style={{ scaleY: barScale, opacity: barOpacity }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-[236] h-[5vh] origin-bottom bg-[linear-gradient(0deg,rgba(13,9,8,0.92),rgba(13,9,8,0.55)_70%,transparent)]"
        style={{ scaleY: barScale, opacity: barOpacity }}
      />
      {/* Speed-reactive vignette deepening */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[236]"
        style={{
          opacity: vignetteOpacity,
          background:
            "radial-gradient(ellipse 120% 95% at 50% 50%, transparent 52%, rgba(13, 9, 8, 0.5) 100%)",
        }}
      />
    </>
  );
}
