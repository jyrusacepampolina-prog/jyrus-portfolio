"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTheme } from "@/components/ThemeProvider";
import { site } from "@/lib/site";

function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className={`flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-soft)] text-[var(--muted)] transition-colors hover:border-[var(--gold-dim)] hover:text-[var(--gold)] ${className}`}
    >
      {theme === "dark" ? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      )}
    </button>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const close = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 md:px-8">
          <a
            href="#home"
            onClick={close}
            aria-label="Back to top"
            className={`group flex items-center gap-3 rounded-full px-4 py-2 transition-all duration-500 ${
              scrolled ? "glass-card" : ""
            }`}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--gold-dim)] font-display text-sm tracking-widest text-[var(--gold)]">
              {site.initials}
            </span>
            <span className="hidden font-serif text-lg tracking-wide text-[var(--foreground)] sm:block">
              {site.shortName}
            </span>
          </a>

          <nav
            aria-label="Primary"
            className={`hidden items-center gap-1 rounded-full px-3 py-1.5 lg:flex ${
              scrolled ? "glass-card" : ""
            }`}
          >
            {site.nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-[13px] font-medium tracking-wide text-[var(--muted)] transition-colors hover:text-[var(--gold)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open fullscreen menu"
              aria-expanded={menuOpen}
              className="flex h-10 items-center gap-2 rounded-full border border-[var(--border-soft)] px-4 text-[13px] font-medium tracking-wide text-[var(--foreground)] transition-colors hover:border-[var(--gold-dim)] hover:text-[var(--gold)]"
            >
              Menu
              <span aria-hidden className="flex flex-col gap-[3px]">
                <span className="block h-px w-4 bg-current" />
                <span className="block h-px w-4 bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[150] flex flex-col"
            style={{ background: "color-mix(in srgb, var(--background) 92%, transparent)", backdropFilter: "blur(24px)" }}
            role="dialog"
            aria-modal="true"
            aria-label="Fullscreen navigation"
          >
            <div className="flex items-center justify-between px-5 py-5 md:px-8">
              <span className="font-display text-lg tracking-[0.3em] text-[var(--gold)]">
                {site.initials}
              </span>
              <button
                onClick={close}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-soft)] text-[var(--foreground)] transition-colors hover:border-[var(--gold-dim)] hover:text-[var(--gold)]"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav aria-label="Fullscreen" className="flex flex-1 flex-col items-start justify-center px-8 md:px-24">
              {site.nav.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={close}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ delay: 0.06 * i + 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex items-baseline gap-4 py-2"
                >
                  <span className="font-sans text-[11px] tracking-[0.3em] text-[var(--gold-dim)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-serif text-4xl font-light text-[var(--foreground)] transition-colors group-hover:text-[var(--gold)] md:text-6xl">
                    {item.label}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="px-8 pb-10 md:px-24">
              <p className="font-serif text-sm italic text-[var(--muted)]">{site.filipinoTagline}</p>
              <p className="mt-2 text-[11px] tracking-[0.25em] text-[var(--muted)] uppercase">
                {site.school} · {site.schoolYear}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
