"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { site } from "@/lib/site";
import GoldDust from "@/components/GoldDust";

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
          initial={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ opacity: 0.4, clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[300] flex items-center justify-center bg-[#1b1512]"
          role="dialog"
          aria-label="Introduction"
        >
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 60% 40% at 50% 55%, rgba(182, 154, 98, 0.12), transparent 70%)",
            }}
          />
          <GoldDust density={34} />

          <div className="relative flex flex-col items-center px-6 text-center">
            <span className="flex overflow-hidden">
              {site.initials.split("").map((letter, i) => (
                <motion.span
                  key={`${letter}-${i}`}
                  initial={{ y: "115%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    delay: 0.25 + i * 0.18,
                    duration: 1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-display text-6xl text-[#d4b87e] md:text-8xl"
                >
                  {letter}
                </motion.span>
              ))}
            </span>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1.05, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 h-px w-48 bg-gradient-to-r from-transparent via-[#b69a62] to-transparent shadow-[0_0_14px_rgba(182,154,98,0.5)] md:w-72"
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
              className="mt-3 font-quote text-lg italic text-[#b8ad9e]"
            >
              {site.filipinoTagline}
            </motion.p>
          </div>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            onClick={finish}
            className="absolute bottom-10 right-8 rounded-full border border-[rgba(247,243,233,0.18)] px-5 py-2 font-label text-xs tracking-[0.2em] text-[#b8ad9e] uppercase transition-colors hover:border-[#d4b87e] hover:text-[#d4b87e]"
          >
            Skip Intro
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
