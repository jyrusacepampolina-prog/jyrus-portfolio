"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export default function WordFlow({
  text,
  className = "",
  delay = 0,
  stagger = 0.01,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });

  if (reduce) return <span className={className}>{text}</span>;

  const tokens = text.split(/(\s+)/).filter(Boolean);
  return (
    <span ref={ref} className={className} aria-label={text}>
      {tokens.map((token, i) => {
        if (/^\s+$/.test(token)) return <span key={i}> </span>;
        const wordIndex = tokens
          .slice(0, i)
          .filter((t) => !/^\s+$/.test(t)).length;
        return (
          <motion.span
            key={i}
            aria-hidden="true"
            className="inline-block will-change-transform"
            initial={{ y: "0.7em", opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : { y: "0.7em", opacity: 0 }}
            transition={{
              delay: delay + wordIndex * stagger,
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {token}
          </motion.span>
        );
      })}
    </span>
  );
}
