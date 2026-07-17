"use client";

import { motion, useReducedMotion } from "motion/react";

const pillars = [
  {
    title: "Precision First",
    desc: "Every print tuned, tested, and verified. Dimensional accuracy, surface quality, structural integrity, checked on every piece, no exceptions.",
  },
  {
    title: "Functional & Beautiful",
    desc: "The right material for the right job. Parts that need strength get engineering-grade filaments. Parts that need to impress get the finish they deserve.",
  },
  {
    title: "No Minimum. No Barriers.",
    desc: "One piece or a hundred. We take on any scale. You bring the idea; we'll figure out the best way to make it happen.",
  },
  {
    title: "Engineering Mindset",
    desc: "We think through tolerance, fit, material behavior, and longevity, because a great-looking part that fails is not a great part.",
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

// vertical + horizontal grid line positions (percent of the viewBox)
const V_LINES = [8, 20, 32, 44, 56, 68, 80, 92];
const H_LINES = [14, 30, 46, 62, 78, 94];
const dist = (p: number) => Math.abs(p - 50) / 50; // 0 at centre → 1 at edge

function CadGrid({ reduced }: { reduced: boolean | null }) {
  const lineStyle = { transformBox: "fill-box", transformOrigin: "center" } as const;
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden
    >
      <g stroke="#DBCDBA" strokeWidth={0.6}>
        {V_LINES.map((x) => (
          <motion.line
            key={`v${x}`}
            x1={x}
            y1={0}
            x2={x}
            y2={100}
            vectorEffect="non-scaling-stroke"
            style={lineStyle}
            initial={reduced ? { opacity: 0.24 } : { scaleY: 0, opacity: 0 }}
            whileInView={reduced ? undefined : { scaleY: 1, opacity: 0.24 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, delay: dist(x) * 0.7, ease }}
          />
        ))}
        {H_LINES.map((y) => (
          <motion.line
            key={`h${y}`}
            x1={0}
            y1={y}
            x2={100}
            y2={y}
            vectorEffect="non-scaling-stroke"
            style={lineStyle}
            initial={reduced ? { opacity: 0.24 } : { scaleX: 0, opacity: 0 }}
            whileInView={reduced ? undefined : { scaleX: 1, opacity: 0.24 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, delay: dist(y) * 0.7, ease }}
          />
        ))}
      </g>
    </svg>
  );
}

export function About() {
  const reduced = useReducedMotion();

  // CAD-style annotations that fade in after the grid draws
  const annotations = [
    { cls: "left-[6%] top-[16%]", text: "DATUM · A", delay: 0.7 },
    { cls: "right-[7%] top-[28%] text-right", text: "TOL ±0.1mm", delay: 0.85 },
    { cls: "left-[8%] bottom-[12%]", text: "GRID · 10mm", delay: 1.0 },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-ink-deep py-28 text-paper sm:py-36"
    >
      <CadGrid reduced={reduced} />

      {/* corner registration marks */}
      <div className="pointer-events-none absolute inset-6">
        <span className="absolute left-0 top-0 h-4 w-4 border-l border-t border-champagne/40" />
        <span className="absolute right-0 top-0 h-4 w-4 border-r border-t border-champagne/40" />
        <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-champagne/40" />
        <span className="absolute bottom-0 right-0 h-4 w-4 border-b border-r border-champagne/40" />
      </div>

      {annotations.map((a) => (
        <motion.span
          key={a.text}
          initial={reduced ? undefined : { opacity: 0 }}
          whileInView={reduced ? undefined : { opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: a.delay, ease }}
          className={`pointer-events-none absolute hidden font-mono text-[0.58rem] uppercase tracking-[0.16em] text-champagne/70 lg:block ${a.cls}`}
        >
          {a.text}
        </motion.span>
      ))}

      <div className="site-x relative grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
        {/* headline + copy */}
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 24 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease }}
          className="lg:col-span-5"
        >
          <p className="callout">About Modulus</p>
          <h2 className="mt-6 font-display text-[clamp(2.2rem,5vw,3.8rem)] font-light leading-[1.02]">
            Small team.
            <br />
            <span className="italic text-rose">Serious</span> precision.
          </h2>
          <p className="mt-8 max-w-md font-sans text-[0.98rem] leading-relaxed text-mist">
            We run on Bambu Lab hardware, the same technology used by
            professional engineering studios. Every order gets hands-on
            attention from people who genuinely care about the result. No
            factory lines. No impersonal service. Just exceptional parts,
            delivered.
          </p>
        </motion.div>

        {/* pillars */}
        <div className="lg:col-span-6 lg:col-start-7">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={reduced ? undefined : { opacity: 0, y: 22 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1, ease }}
              className="relative border-t border-white/12 py-7"
            >
              <div className="flex items-start gap-4">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-rose" />
                <div>
                  <h3 className="font-display text-xl font-normal sm:text-2xl">
                    {p.title}
                  </h3>
                  <p className="mt-2.5 max-w-lg font-sans text-[0.92rem] leading-relaxed text-mist">
                    {p.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
