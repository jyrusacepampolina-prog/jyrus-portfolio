"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { site } from "@/lib/site";

const ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
];

const LIGHT_SECTIONS = new Set(["portfolio", "contact"]);

export default function Navbar() {
  const [active, setActive] = useState<string>("home");
  const [overLight, setOverLight] = useState(false);

  useEffect(() => {
    if (window.location.pathname !== "/") {
      const raf = requestAnimationFrame(() => {
        setActive("");
        setOverLight(window.location.pathname.startsWith("/activities"));
      });
      return () => cancelAnimationFrame(raf);
    }
    const sections = ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
            setOverLight(LIGHT_SECTIONS.has(entry.target.id));
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const hrefFor = (id: string) =>
    typeof window !== "undefined" && window.location.pathname !== "/"
      ? `/#${id}`
      : `#${id}`;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-7 z-50 flex justify-center px-4">
      <div className="pointer-events-auto relative flex flex-col items-center">
        <div
          className={`relative z-10 mb-[-12px] flex h-10 w-10 items-center justify-center rounded-full border shadow-lg ${
            overLight
              ? "border-black/10 bg-white shadow-black/15"
              : "border-white/15 bg-[#080f20] shadow-black/40"
          }`}
          aria-hidden="true"
        >
          <span
            className={`text-[11px] font-bold tracking-tight ${
              overLight ? "text-[#292929]" : "text-white"
            }`}
          >
            {site.initials}
          </span>
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[var(--accent)]" />
        </div>

        <nav
          aria-label="Main navigation"
          className={`flex h-10 w-[316px] max-w-[calc(100vw-2rem)] items-center rounded-full border p-1 shadow-md transition-colors duration-300 ${
            overLight
              ? "border-black/5 bg-white/90 backdrop-blur-md"
              : "border-white/10 bg-[#050b19]/70 backdrop-blur-md"
          }`}
        >
          {ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={hrefFor(item.id)}
                aria-current={isActive ? "true" : undefined}
                className="relative flex h-full flex-1 items-center justify-center rounded-full text-[12px] font-semibold transition-colors duration-200"
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-[var(--accent)]"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span
                  className={`relative z-10 transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : overLight
                        ? "text-[#292929] hover:text-[var(--accent)]"
                        : "text-white/75 hover:text-white"
                  }`}
                >
                  {item.label}
                </span>
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
