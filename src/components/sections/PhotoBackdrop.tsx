"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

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
  const [index, setIndex] = useState(0);
  const current = srcs.length > 0 ? index % srcs.length : 0;

  useEffect(() => {
    if (reduce || srcs.length <= 1) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % srcs.length),
      9000
    );
    return () => clearInterval(id);
  }, [reduce, srcs.length]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {srcs.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          aria-hidden="true"
          loading={i === 0 ? "eager" : "lazy"}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[1600ms] ease-in-out ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-[var(--backdrop-overlay)]" />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          backgroundImage: "var(--topo-image)",
          backgroundSize: "900px 900px",
          opacity: 0.5,
        }}
      />
      <div className="relative">{children}</div>
    </div>
  );
}
