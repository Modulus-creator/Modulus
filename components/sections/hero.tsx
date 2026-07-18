"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll } from "motion/react";
import { ArrowRight } from "lucide-react";
import { HeroFallback } from "@/components/hero/hero-fallback";

const LayerObject = dynamic(() => import("@/components/hero/layer-object"), {
  ssr: false,
  loading: () => <HeroFallback />,
});

const stats = [
  { value: "100%", label: "Custom Made" },
  { value: "48h", label: "Avg. Turnaround" },
  { value: "10+", label: "Material Types" },
];

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [use3D, setUse3D] = useState(false);
  const [layer, setLayer] = useState(1);
  const [built, setBuilt] = useState(false);
  const [exploding, setExploding] = useState(false);

  // Scroll across the whole hero track (tall on desktop for the explode stage).
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const capable =
      window.innerWidth >= 768 && (navigator.hardwareConcurrency ?? 4) >= 4;
    setUse3D(!reduced && capable);

    if (reduced) {
      setLayer(128);
      setBuilt(true);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / 2600, 1);
      setLayer(Math.max(1, Math.round(p * 128)));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setBuilt(true);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Track explode state for the HUD readout.
  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      setExploding(v > 0.05);
    });
    return () => unsub();
  }, [scrollYProgress]);

  const hudPrimary = !built
    ? `Layer ${String(layer).padStart(3, "0")} / 128`
    : use3D && exploding
    ? "Exploded view · 6 sections"
    : "128 / 128 · Assembled";

  return (
    <section
      id="top"
      ref={ref}
      className="relative bg-paper lg:h-[190vh]"
    >
      {/* Sticky stage — pins the hero on desktop through the explode scroll.
          `safe center` keeps the content vertically centred on tall viewports
          but top-aligns it when too tall to fit, so it never overflows under
          the fixed nav on short laptop screens. */}
      <div className="flex min-h-[100svh] [align-items:safe_center] overflow-hidden pb-16 pt-24 sm:pt-28 lg:sticky lg:top-0 lg:h-screen lg:min-h-0">
        {/* Blueprint grid + corner ticks */}
        <div className="blueprint pointer-events-none absolute inset-0" />
        <div className="pointer-events-none absolute inset-0">
          <span className="absolute left-6 top-24 h-4 w-4 border-l border-t border-champagne-deep/60" />
          <span className="absolute right-6 top-24 h-4 w-4 border-r border-t border-champagne-deep/60" />
          <span className="absolute bottom-6 left-6 h-4 w-4 border-b border-l border-champagne-deep/60" />
          <span className="absolute bottom-6 right-6 h-4 w-4 border-b border-r border-champagne-deep/60" />
        </div>

        <div className="site-x relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Copy */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease }}
              className="callout"
            >
              Precision 3D · Design Studio
            </motion.p>

            <h1 className="mt-6 font-display text-[clamp(2.4rem,min(6.6vw,12vh),5.6rem)] font-light leading-[1.02] tracking-[-0.01em] text-ink">
              {["Engineered for", "those", "who demand more."].map((line, i) => (
                <span
                  key={i}
                  className="block overflow-hidden pb-[0.2em] -mb-[0.14em]"
                >
                  <motion.span
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 1, delay: 0.35 + i * 0.12, ease }}
                    className="block"
                  >
                    {line === "those" ? (
                      <span className="italic text-rose">those</span>
                    ) : (
                      line
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.8, ease }}
              className="mt-6 font-sans text-[1.05rem] text-graphite"
            >
              Precision parts and objects, built layer by layer.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.95, ease }}
              className="mt-9"
            >
              <a
                href="#services"
                className="group inline-flex items-center gap-3 bg-ink px-8 py-4 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-paper transition-colors duration-300 hover:bg-ink-deep"
              >
                Our Services
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </motion.div>

            {/* Quiet stat row */}
            <motion.dl
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.2, ease }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-graphite/80"
            >
              {stats.map((s, i) => (
                <div key={s.label} className="flex items-center gap-2">
                  {i > 0 && (
                    <span className="mr-4 hidden h-3 w-px bg-champagne-deep sm:inline-block" />
                  )}
                  <dt className="text-ink">{s.value}</dt>
                  <dd>{s.label}</dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Signature: the layered build → exploded assembly */}
          <div className="relative order-first h-[40vh] min-h-[300px] lg:order-last lg:col-span-5 lg:h-[80vh]">
            <div className="absolute inset-0">
              {use3D ? (
                <LayerObject scroll={scrollYProgress} />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <div className="h-full max-h-[540px] w-full max-w-[440px]">
                    <HeroFallback />
                  </div>
                </div>
              )}
            </div>

            {/* Instrument HUD */}
            <div className="pointer-events-none absolute bottom-2 left-2 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-ink/55">
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-rose" />
                {hudPrimary}
              </div>
              <div className="mt-1 text-ink/40">0.12mm · PLA+ · Bambu Lab</div>
            </div>
            <div className="pointer-events-none absolute right-2 top-2 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-champagne-deep">
              {use3D ? (exploding ? "scroll · exploded" : "drag to rotate") : "fig. 01"}
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex">
          <span className="font-mono text-[0.55rem] uppercase tracking-[0.3em] text-ink/40">
            Scroll
          </span>
          <span className="h-10 w-px bg-gradient-to-b from-ink/40 to-transparent" />
        </div>
      </div>
    </section>
  );
}
