"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const PATHS = [
  "M421,306 Q392,362 336,395 Q280,428 215,407 Q150,386 113,327 Q76,268 105,206 Q134,144 199,116 Q264,88 330,113 Q396,138 423,199 Q450,260 421,306 Z",
  "M429,282 Q404,340 344,377 Q284,414 219,391 Q154,368 120,310 Q86,252 116,194 Q146,136 209,110 Q272,84 333,116 Q394,148 424,200 Q454,252 429,282 Z",
  "M415,320 Q380,375 318,401 Q256,427 196,398 Q136,369 110,308 Q84,247 117,191 Q150,135 214,113 Q278,91 337,120 Q396,149 422,203 Q448,257 415,320 Z",
];

export default function MorphBlob({
  className = "",
  color = "rgba(182, 154, 98, 0.1)",
}: {
  className?: string;
  color?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  // Only interpolate paths while the blob is actually on screen —
  // the SVG morph runs on the main thread, so offscreen instances
  // fall back to a static path (visually identical: it's offscreen).
  const inView = useInView(ref, { margin: "120px" });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
    >
      <svg viewBox="0 0 512 512" className="h-full w-full">
        {reduce || !inView ? (
          <path d={PATHS[0]} fill={color} />
        ) : (
          <motion.path
            d={PATHS[0]}
            fill={color}
            animate={{ d: PATHS }}
            transition={{ duration: 18, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
          />
        )}
      </svg>
    </div>
  );
}
