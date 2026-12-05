"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import type { ReactNode } from "react";

const MAX_ZOOM = 2.1;

export default function PhotoBackdrop({
  srcs,
  children,
  className = "",
}: {
  srcs: string[];
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const parY = useTransform(scrollYProgress, [0, 1], ["-3.5%", "3.5%"]);
  const driftScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.16]);
  const [index, setIndex] = useState(0);
  const [capped, setCapped] = useState(false);
  const current = srcs.length > 0 ? index % srcs.length : 0;

  useEffect(() => {
    if (reduce || srcs.length <= 1) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % srcs.length),
      9000
    );
    return () => clearInterval(id);
  }, [reduce, srcs.length]);

  const measure = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    const img = el.querySelector<HTMLImageElement>("img[data-backdrop='active']");
    if (!img || !img.naturalWidth || !img.naturalHeight) return;
    const zoom = Math.max(
      el.clientWidth / img.naturalWidth,
      el.clientHeight / img.naturalHeight
    );
    setCapped(zoom > MAX_ZOOM);
  }, []);

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure, current, srcs.length]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      {capped && srcs[current] ? (
        <img
          src={srcs[current]}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 h-full w-full scale-110 object-cover opacity-80 blur-2xl"
        />
      ) : null}
      <motion.div
        className="absolute inset-0"
        style={reduce ? { scale: 1.09 } : { y: parY, scale: driftScale }}
      >
      {srcs.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          aria-hidden="true"
          loading={i === 0 ? "eager" : "lazy"}
          data-backdrop={i === current ? "active" : undefined}
          onLoad={i === current ? measure : undefined}
          className={`sepia-[0.18] saturate-[1.1] contrast-[1.05] transition-opacity duration-[1600ms] ease-in-out ${
            capped
              ? "absolute left-0 top-1/2 w-full -translate-y-1/2"
              : `absolute inset-0 h-full w-full object-cover object-center ${
                  i === current ? "animate-breathe" : ""
                }`
          } ${i === current ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      </motion.div>
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ backgroundImage: "var(--backdrop-veil)" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage: "var(--topo-image)",
          backgroundSize: "900px 900px",
          opacity: 0.3,
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
