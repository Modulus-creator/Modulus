"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

export function Preloader() {
  const [done, setDone] = useState(false);
  const [count, setCount] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) {
      setCount(100);
      const t = setTimeout(() => setDone(true), 300);
      return () => clearTimeout(t);
    }
    let raf = 0;
    const start = performance.now();
    const duration = 2300;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3); // ease-out
      setCount(Math.round(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setDone(true), 350);
      }
    };
    raf = requestAnimationFrame(tick);

    // Safety net: never let the loader get stuck (e.g. if rAF is throttled
    // in a background tab) — force it to clear after a hard maximum.
    const safety = setTimeout(() => {
      setCount(100);
      setDone(true);
    }, 4000);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(safety);
    };
  }, [reduce]);

  // Lock scroll while loading.
  useEffect(() => {
    document.body.style.overflow = done ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-ink-deep"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
        >
          <div className="blueprint-dark absolute inset-0 opacity-50" />
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative z-10 flex flex-col items-center gap-6"
          >
            <div className="font-display text-3xl font-light tracking-[0.4em] text-paper sm:text-4xl">
              MODUL<span className="text-rose">U</span>S
            </div>
            <div className="h-px w-40 overflow-hidden bg-white/10">
              <motion.div
                className="h-full bg-gradient-to-r from-rose to-champagne"
                initial={{ width: "0%" }}
                animate={{ width: `${count}%` }}
                transition={{ ease: "linear", duration: 0.1 }}
              />
            </div>
            <div className="flex w-40 items-center justify-between font-mono text-[0.55rem] uppercase tracking-[0.3em] text-white/40">
              <span>Calibrating</span>
              <span>{count}%</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
