"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { site } from "@/lib/site";
import { useTheme } from "@/components/ThemeProvider";

const ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
];

const MENU_LINKS = [
  { id: "home", num: "01", label: "Home", fil: "Simula" },
  { id: "about", num: "02", label: "About Me", fil: "Tungkol sa Akin" },
  { id: "portfolio", num: "03", label: "Academic Outputs", fil: "Mga Gawain" },
  { id: "journey", num: "04", label: "Learning Journey", fil: "Lakbay ng Pagkatuto" },
  { id: "reflections", num: "05", label: "Reflection", fil: "Repleksyon" },
  { id: "archive", num: "06", label: "Portfolio Archive", fil: "Arkibo" },
  { id: "contact", num: "07", label: "Contact", fil: "Makipag-ugnayan" },
];

function SunIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
    </svg>
  );
}

export default function Navbar() {
  const [active, setActive] = useState<string>("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (window.location.pathname !== "/") {
      const raf = requestAnimationFrame(() => setActive(""));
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
          className="relative z-10 mb-[-12px] flex h-10 w-10 items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--surface-strong)] shadow-lg shadow-black/30 transition-colors duration-300"
          aria-hidden="true"
        >
          <span className="text-[11px] font-bold tracking-tight text-[var(--fg)]">
            {site.initials}
          </span>
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--section-bg)] bg-[var(--accent)]" />
        </div>

        <nav
          aria-label="Main navigation"
          className="flex h-10 w-[316px] max-w-[calc(100vw-6rem)] items-center rounded-full border border-[var(--nav-border)] bg-[var(--nav-bg)] p-1 shadow-md backdrop-blur-md transition-colors duration-300"
        >
          {ITEMS.map((item) => {
            const isActive = active === item.id;
            return (
              <a
                key={item.id}
                href={hrefFor(item.id)}
                aria-current={isActive ? "true" : undefined}
                className="relative flex h-full flex-1 items-center justify-center rounded-full font-label text-[11px] font-semibold tracking-wide transition-colors duration-200"
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-[var(--accent)] shadow-[0_8px_22px_-6px_rgba(112,45,58,0.65)]"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span
                  className={`relative z-10 transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : "text-[var(--nav-fg)] hover:text-[var(--fg)]"
                  }`}
                >
                  {item.label}
                </span>
              </a>
            );
          })}
        </nav>
      </div>

      <motion.button
        type="button"
        onClick={toggle}
        whileTap={{ scale: 0.85, rotate: -12 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
        aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
        className="pointer-events-auto absolute right-4 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--nav-border)] bg-[var(--nav-bg)] text-[var(--fg)] shadow-md backdrop-blur-md transition-colors duration-300"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={theme}
            initial={{ rotate: -70, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 70, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.22 }}
            className="flex items-center justify-center"
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </motion.span>
        </AnimatePresence>
      </motion.button>

      <motion.button
        type="button"
        onClick={() => setMenuOpen(true)}
        whileTap={{ scale: 0.85 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
        aria-label="Open menu"
        aria-expanded={menuOpen}
        className="pointer-events-auto absolute left-4 top-0 flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full border border-[var(--nav-border)] bg-[var(--nav-bg)] shadow-md backdrop-blur-md transition-colors duration-300"
      >
        <span className="h-[1.5px] w-4 rounded-full bg-[var(--fg)]" />
        <span className="h-[1.5px] w-4 rounded-full bg-[var(--fg)]" />
      </motion.button>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="menu-overlay"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
            className="topo-section fixed inset-0 z-[200] flex flex-col bg-[var(--section-bg)]"
            role="dialog"
            aria-modal="true"
            aria-label="Full menu"
          >
            <div className="flex items-center justify-between px-6 pt-7 md:px-10">
              <span className="font-label text-[11px] font-semibold uppercase tracking-[0.4em] text-[var(--gold)]">
                Piling Larang sa Filipino
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--surface-border)] bg-[var(--surface-bg)] text-[var(--fg)] transition-colors hover:border-[var(--gold)] hover:text-[var(--accent)]"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav aria-label="Full menu" className="flex flex-1 flex-col justify-center px-6 md:px-10">
              <ul className="mx-auto w-full max-w-[880px]">
                {MENU_LINKS.map((item, index) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ delay: 0.18 + index * 0.055, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="border-b border-[var(--surface-border)] last:border-b-0"
                  >
                    <a
                      href={hrefFor(item.id)}
                      onClick={() => setMenuOpen(false)}
                      className="hover-sweep group relative flex items-baseline gap-5 py-3.5 md:py-4"
                    >
                      <span className="font-label text-[11px] font-semibold tracking-[0.25em] text-[var(--gold)]">
                        {item.num}
                      </span>
                      <span className="font-serif text-2xl font-medium text-[var(--fg)] transition-all duration-300 group-hover:translate-x-2 group-hover:text-[var(--accent)] sm:text-3xl md:text-4xl">
                        {item.label}
                      </span>
                      <span className="ml-auto hidden font-label text-[10px] font-medium uppercase tracking-[0.3em] text-[var(--fg-soft)] sm:inline">
                        {item.fil}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="px-6 pb-8 text-center md:px-10">
              <div className="hairline mx-auto mb-5 w-full max-w-[220px]" />
              <p className="font-label text-[10px] font-medium uppercase tracking-[0.3em] text-[var(--fg-soft)]">
                {site.fullName} · Grade 12 — Patient
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
