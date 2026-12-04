"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useState } from "react";
import { site } from "@/lib/site";
import { useTheme } from "@/components/ThemeProvider";

export default function Navbar() {
  const pathname = usePathname();
  const { toggle, theme } = useTheme();
  const [hovered, setHovered] = useState<string | null>(null);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const activeLabel =
    site.nav.find((item) => isActive(item.href))?.label ?? null;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-5 z-50 flex justify-center px-4">
      <div className="pointer-events-auto relative flex flex-col items-center">
        <div
          className="relative z-10 mb-[-14px] flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#0b1426] shadow-lg shadow-black/40"
          aria-hidden="true"
        >
          <span className="text-sm font-bold tracking-tight text-white">
            {site.initials}
          </span>
          <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-[#0b1426] bg-[var(--accent)]" />
        </div>

        <nav
          aria-label="Main navigation"
          className="glass-card flex items-center gap-1 rounded-full border-white/10 bg-[#080f20]/85 p-1.5 shadow-[0_18px_40px_-16px_rgba(2,8,23,0.8)]"
        >
          {site.nav.map((item) => {
            const active = isActive(item.href);
            const showPill = active || hovered === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onMouseEnter={() => setHovered(item.href)}
                onMouseLeave={() => setHovered(null)}
                className="relative rounded-full px-4 py-2 text-sm font-semibold text-white/70 transition-colors hover:text-white focus-visible:text-white sm:px-5"
              >
                {showPill && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-[var(--accent)] shadow-[0_8px_20px_-8px_rgba(48,101,242,0.8)]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span
                  className={`relative z-10 ${active ? "text-white" : ""}`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={toggle}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="ml-1 flex h-9 w-9 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            {theme === "dark" ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
              </svg>
            )}
          </button>
        </nav>
      </div>
      <span className="sr-only">{activeLabel ? `Current page: ${activeLabel}` : null}</span>
    </header>
  );
}
