"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export default function SplitWords({
  text,
  className = "",
  delay = 0,
  stagger = 0.055,
  depth = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  depth?: boolean;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const words = text.split(" ");

  if (reduce) return <span className={className}>{text}</span>;

  return (
    <span ref={ref} className={className} aria-label={text}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden="true"
          className="inline-block overflow-hidden pb-[0.08em] align-bottom"
        >
          <motion.span
            className="inline-block will-change-transform"
            style={depth ? { transformPerspective: 700 } : undefined}
            initial={depth ? { y: "115%", rotate: 3, rotateX: 55 } : { y: "115%", rotate: 3 }}
            animate={
              inView
                ? { y: "0%", rotate: 0, rotateX: 0 }
                : { y: "115%", rotate: 3, rotateX: depth ? 55 : 0 }
            }
            transition={{
              duration: 0.75,
              delay: delay + i * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00a0" : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
