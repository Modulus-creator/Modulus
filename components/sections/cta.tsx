"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion, useInView } from "motion/react";
import { Phone, Mail, ArrowRight } from "lucide-react";

const PrintHead = dynamic(() => import("@/components/three/print-head"), {
  ssr: false,
  loading: () => <PrintHeadFallback />,
});

/** Static nozzle-over-puck plate for reduced-motion, mobile, and while loading. */
function PrintHeadFallback() {
  return (
    <svg
      viewBox="0 0 200 200"
      className="h-full w-full"
      role="img"
      aria-label="A print nozzle above a finished printed puck"
    >
      {/* nozzle */}
      <rect x="90" y="34" width="20" height="34" fill="none" stroke="#9FA6B2" strokeWidth="1.4" />
      <path d="M90 68 L100 86 L110 68 Z" fill="none" stroke="#9FA6B2" strokeWidth="1.4" />
      <circle cx="100" cy="90" r="3.5" fill="#C8878F" />
      {/* printed puck, stacked layers */}
      {Array.from({ length: 9 }, (_, i) => (
        <ellipse
          key={i}
          cx="100"
          cy={150 - i * 6}
          rx={54 - i * 1.5}
          ry={13 - i * 0.6}
          fill="none"
          stroke="#C4CBD8"
          strokeWidth="1"
          opacity={0.3 + i * 0.05}
        />
      ))}
      <line x1="46" y1="150" x2="154" y2="150" stroke="#DBCDBA" strokeWidth="1" opacity="0.4" />
    </svg>
  );
}

export function CTA() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const [use3D, setUse3D] = useState(false);
  const [printed, setPrinted] = useState(false);

  useEffect(() => {
    const capable =
      window.innerWidth >= 768 && (navigator.hardwareConcurrency ?? 4) >= 4;
    setUse3D(!reduced && capable);
    if (reduced || !capable) setPrinted(true);
  }, [reduced]);

  // Start the "printing → ready" HUD only when the section scrolls into view,
  // so it stays in sync with the 3D build (which starts on the same trigger).
  useEffect(() => {
    if (printed || !inView) return;
    const t = setTimeout(() => setPrinted(true), 2500);
    return () => clearTimeout(t);
  }, [inView, printed]);

  const ease = [0.16, 1, 0.3, 1] as const;

  return (
    <section
      id="contact"
      ref={ref}
      className="relative overflow-hidden bg-ink-deep py-28 text-paper sm:py-36"
    >
      <div className="blueprint-dark pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute inset-6">
        <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-champagne/30" />
        <span className="absolute right-0 top-0 h-4 w-4 border-r border-t border-champagne/30" />
        <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-champagne/30" />
        <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-champagne/30" />
      </div>

      <div className="site-x relative grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
        {/* copy + contact */}
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 24 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease }}
          className="lg:col-span-7"
        >
          <p className="callout">Start a project</p>
          <h2 className="mt-6 font-display text-[clamp(2.4rem,5.5vw,4.4rem)] font-light leading-[1.0]">
            Your idea.
            <br />
            Our <span className="italic text-rose">precision</span>.
          </h2>
          <p className="mt-7 max-w-lg font-sans text-[1rem] leading-relaxed text-mist">
            Tell us what you need: a file ready to print, or just a rough idea.
            We'll handle the rest. Call or email and we'll get back to you fast.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:gap-10">
            <a
              href="tel:+16477688151"
              className="group flex items-center gap-3 border-b border-white/15 pb-2 transition-colors hover:border-rose"
            >
              <Phone className="h-4 w-4 text-rose" strokeWidth={1.6} />
              <span className="font-mono text-sm tracking-[0.04em] text-paper">
                +1 (647) 768-8151
              </span>
            </a>
            <a
              href="mailto:modulus.print3d@gmail.com"
              className="group flex items-center gap-3 border-b border-white/15 pb-2 transition-colors hover:border-rose"
            >
              <Mail className="h-4 w-4 text-rose" strokeWidth={1.6} />
              <span className="font-mono text-sm tracking-[0.04em] text-paper">
                modulus.print3d@gmail.com
              </span>
            </a>
          </div>

          <a
            href="mailto:modulus.print3d@gmail.com"
            className="group mt-12 inline-flex items-center gap-3 bg-rose px-8 py-4 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink-deep transition-colors duration-300 hover:bg-rose-soft"
          >
            Get in touch
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </motion.div>

        {/* print-head moment */}
        <div className="relative lg:col-span-5">
          <div className="relative mx-auto h-[300px] w-full max-w-[380px] sm:h-[340px]">
            {use3D ? (
              <PrintHead />
            ) : (
              <div className="mx-auto h-full max-w-[240px]">
                <PrintHeadFallback />
              </div>
            )}
          </div>
          {/* HUD callback */}
          <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 text-center font-mono uppercase">
            <div className="flex items-center justify-center gap-2 text-[0.7rem] tracking-[0.18em] text-paper">
              <span
                className={`h-1.5 w-1.5 rounded-full bg-rose ${
                  printed ? "" : "animate-pulse"
                }`}
              />
              {printed ? "Ready to print" : "Printing…"}
            </div>
            <div className="mt-1 text-[0.58rem] tracking-[0.14em] text-mist/70">
              0.12mm · Nozzle 0.4 · Bambu Lab
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
