"use client";

import { useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

/**
 * Page-wide scroll atmosphere (gold → burgundy → forest).
 * Each tint layer is only mounted while its opacity is actually above
 * zero — three full-screen alpha layers compositing on every scroll frame
 * is a major cost on phones, and each layer is only ever active for a
 * fraction of the page.
 */
function TintLayer({
  opacity,
  background,
}: {
  opacity: MotionValue<number>;
  background: string;
}) {
  const [mounted, setMounted] = useState(false);

  useMotionValueEvent(opacity, "change", (v) => {
    const should = v > 0.004;
    setMounted((prev) => (prev === should ? prev : should));
  });

  if (!mounted) return null;

  return (
    <motion.div
      className="absolute inset-0 will-change-[opacity]"
      style={{ opacity, background }}
    />
  );
}

export default function ScrollAtmosphere() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const goldOpacity = useTransform(scrollYProgress, [0, 0.2, 0.45], [0.07, 0.05, 0]);
  const burgundyOpacity = useTransform(scrollYProgress, [0.3, 0.55, 0.8], [0, 0.06, 0]);
  const forestOpacity = useTransform(scrollYProgress, [0.6, 0.85, 1], [0, 0.05, 0.08]);

  if (reduce) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[35]">
      <TintLayer
        opacity={goldOpacity}
        background="radial-gradient(ellipse 120% 90% at 50% 110%, rgba(212, 184, 126, 0.9), transparent 60%)"
      />
      <TintLayer
        opacity={burgundyOpacity}
        background="radial-gradient(ellipse 130% 100% at 50% -10%, rgba(112, 45, 58, 0.9), transparent 60%)"
      />
      <TintLayer
        opacity={forestOpacity}
        background="radial-gradient(ellipse 120% 90% at 50% 110%, rgba(52, 76, 61, 0.95), transparent 62%)"
      />
    </div>
  );
}
