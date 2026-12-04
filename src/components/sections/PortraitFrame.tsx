"use client";

import { motion, useReducedMotion } from "framer-motion";
import ClipReveal from "@/components/ClipReveal";

export default function PortraitFrame({ src, alt }: { src: string; alt: string }) {
  const reduce = useReducedMotion();

  return (
    <div className={reduce ? "" : "animate-float-slow"}>
      <motion.div
        whileHover={
          reduce
            ? undefined
            : { scale: 1.03, rotate: [0, -2.4, 2.4, -1.2, 0], transition: { duration: 0.7 } }
        }
        className="group relative"
      >
        <span
          aria-hidden="true"
          className="absolute -inset-5 rounded-[36px] bg-[radial-gradient(circle_at_50%_40%,rgba(182,154,98,0.35),transparent_70%)] opacity-60 blur-xl transition-opacity duration-500 group-hover:opacity-100"
        />
        <ClipReveal className="relative rounded-[24px]">
          <div className="card-sheen portrait-ring relative overflow-hidden">
            <img
              src={src}
              alt={alt}
              className={`block w-[270px] sm:w-[290px] ${reduce ? "" : "animate-wiggle"}`}
            />
          </div>
        </ClipReveal>
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-[24px] ${reduce ? "" : "glow-pulse"}`}
        />
      </motion.div>
    </div>
  );
}
