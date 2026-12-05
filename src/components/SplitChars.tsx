"use client";

import { Fragment, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

/**
 * Letter-by-letter write-on reveal.
 * Characters are grouped into unbreakable word wrappers so line
 * wrapping only happens between words (never mid-word).
 */
export default function SplitChars({
  text,
  className = "",
  delay = 0,
  stagger = 0.03,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });

  if (reduce) return <span className={className}>{text}</span>;

  const tokens = text.split(/(\s+)/);

  return (
    <span ref={ref} className={className} aria-label={text}>
      {tokens.map((token, w) => {
        if (/^\s+$/.test(token)) {
          // Real breakable space between words
          return <Fragment key={`ws-${w}`}> </Fragment>;
        }
        // Characters already consumed by previous tokens (incl. spaces)
        const start = tokens.slice(0, w).join("").length;
        return (
          <span
            key={`w-${w}`}
            aria-hidden="true"
            className="inline-block whitespace-nowrap"
          >
            {Array.from(token).map((ch, i) => (
              <span
                key={`${ch}-${i}`}
                className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-bottom"
              >
                <motion.span
                  className="inline-block"
                  animate={inView ? { y: "0%" } : { y: "115%" }}
                  transition={{
                    delay: delay + (start + i) * stagger,
                    duration: 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {ch}
                </motion.span>
              </span>
            ))}
          </span>
        );
      })}
    </span>
  );
}
