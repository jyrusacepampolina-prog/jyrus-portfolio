"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function PortraitFrame({ src, alt }: { src: string; alt: string }) {
  const reduce = useReducedMotion();

  return (
    <div className={reduce ? "" : "animate-float-slow"}>
      <motion.div
        whileHover={reduce ? undefined : { y: -8, rotate: 1.2, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="group relative"
      >
        <span
          aria-hidden="true"
          className="absolute -inset-5 rounded-[36px] bg-[radial-gradient(circle_at_50%_40%,rgba(53,101,240,0.28),transparent_70%)] opacity-60 blur-xl transition-opacity duration-500 group-hover:opacity-100"
        />
        <div className="portrait-ring relative overflow-hidden">
          <img src={src} alt={alt} className="block w-[270px] sm:w-[290px]" />
        </div>
      </motion.div>
    </div>
  );
}
