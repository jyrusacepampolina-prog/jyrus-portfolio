"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { site } from "@/lib/site";

export default function IntroSequence() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const skipStored = window.sessionStorage.getItem("jp-intro-seen");
      const userDisabled = window.localStorage.getItem("jp-intro") === "off";
      if (reduce || skipStored || userDisabled) return;
      setVisible(true);
      window.sessionStorage.setItem("jp-intro-seen", "1");
      document.body.style.overflow = "hidden";
    });
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
    };
  }, [reduce]);

  const finish = useCallback(() => {
    setVisible(false);
    document.body.style.overflow = "";
  }, []);

  useEffect(() => {
    if (!visible) return;
    const t = window.setTimeout(finish, 4200);
    return () => window.clearTimeout(t);
  }, [visible, finish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
          className="fixed inset-0 z-[300] flex items-center justify-center bg-[#050b19]"
          role="dialog"
          aria-label="Introduction"
        >
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 60% 40% at 50% 55%, rgba(198, 166, 106, 0.10), transparent 70%)",
            }}
          />

          <div className="relative flex flex-col items-center px-6 text-center">
            <motion.span
              initial={{ opacity: 0, scale: 0.85, letterSpacing: "0.2em" }}
              animate={{ opacity: 1, scale: 1, letterSpacing: "0.5em" }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-6xl text-[#5B85F5] md:text-8xl"
            >
              {site.initials}
            </motion.span>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.9, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 h-px w-48 bg-gradient-to-r from-transparent via-[#5B85F5] to-transparent md:w-72"
            />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 font-serif text-lg font-light tracking-[0.25em] text-[#F5F2EC] uppercase md:text-xl"
            >
              {site.fullName}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.3, duration: 0.9 }}
              className="mt-3 font-serif text-sm italic text-[#8a91a0]"
            >
              {site.filipinoTagline}
            </motion.p>
          </div>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            onClick={finish}
            className="absolute bottom-10 right-8 rounded-full border border-[rgba(255,255,255,0.15)] px-5 py-2 text-xs tracking-[0.2em] text-[#8a91a0] uppercase transition-colors hover:border-[#5B85F5] hover:text-[#5B85F5]"
          >
            Skip Intro
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
