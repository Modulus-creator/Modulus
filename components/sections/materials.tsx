"use client";

import { motion, useReducedMotion } from "motion/react";

type Material = {
  name: string;
  desc: string;
  tags: string[];
  surface: string; // rotating disc gradient
  spin: string; // animation shorthand
};

const materials: Material[] = [
  {
    name: "PLA / PLA+",
    desc: "Rigid and accurate. Silks, metallics, and matte finishes.",
    tags: ["Display", "Signage", "Décor"],
    surface:
      "conic-gradient(from 0deg, #ece6da, #cfc7b6, #efe9dd, #d7cfbe, #ece6da)",
    spin: "spin 17s linear infinite",
  },
  {
    name: "PETG",
    desc: "Heat- and chemical-resistant. Built for real-world use.",
    tags: ["Functional", "Durable"],
    surface:
      "conic-gradient(from 0deg, #dbe6e7, #b4c6ca, #eef4f4, #c3d1d4, #dbe6e7)",
    spin: "spin 19s linear infinite reverse",
  },
  {
    name: "ABS / ASA",
    desc: "Impact-resistant and UV-stable. Automotive and outdoor grade.",
    tags: ["Automotive", "Outdoor"],
    surface:
      "conic-gradient(from 0deg, #3b4356, #232a3a, #454f66, #28303f, #3b4356)",
    spin: "spin 21s linear infinite",
  },
  {
    name: "TPU / Flexible",
    desc: "Rubberized and tough. Flex that won't break.",
    tags: ["Flexible", "Grip"],
    surface:
      "conic-gradient(from 0deg, #4b4b52, #2c2c31, #55555c, #333338, #4b4b52)",
    spin: "spin 18s linear infinite reverse",
  },
  {
    name: "Carbon Fiber",
    desc: "Lightweight, stiff, engineering-grade, with a premium finish.",
    tags: ["Lightweight", "High Strength"],
    surface:
      "conic-gradient(from 0deg, #33373d, #17191d, #3b4046, #1d2024, #33373d)",
    spin: "spin 20s linear infinite",
  },
  {
    name: "Specialty & Exotic",
    desc: "Wood, marble, copper, glow. If we can source it, we can print it.",
    tags: ["Ask Us"],
    surface:
      "conic-gradient(from 0deg, #c9a86c, #a9764a, #dcc6a2, #8fae97, #c78a63, #c9a86c)",
    spin: "spin 16s linear infinite",
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

function Swatch({ m }: { m: Material }) {
  return (
    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-champagne-deep/60">
      {/* rotating material surface */}
      <div
        className="absolute inset-0 motion-reduce:!animate-none"
        style={{ background: m.surface, animation: m.spin }}
      />
      {/* static specular highlight → reads as a 3D sample puck */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 32% 26%, rgba(255,255,255,0.55), rgba(255,255,255,0) 46%)",
        }}
      />
      {/* centre datum */}
      <div className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-paper/70" />
    </div>
  );
}

export function Materials() {
  const reduced = useReducedMotion();

  return (
    <section id="materials" className="relative bg-paper-dim py-24 sm:py-32">
      <div className="blueprint pointer-events-none absolute inset-0 opacity-50" />
      <div className="site-x relative">
        {/* header */}
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 22 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="callout">Materials · Library</p>
            <h2 className="mt-6 max-w-2xl font-display text-[clamp(2.1rem,4.5vw,3.6rem)] font-light leading-[1.05] text-ink">
              The material
              <br />
              makes the <span className="italic text-rose">part</span>.
            </h2>
          </div>
          <p className="max-w-xs font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.12em] text-graphite/80">
            Six material families, matched to what each part actually has to
            do.
          </p>
        </motion.div>

        {/* card grid */}
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden border border-champagne bg-champagne sm:mt-20 sm:grid-cols-2 lg:grid-cols-3">
          {materials.map((m, i) => (
            <motion.article
              key={m.name}
              initial={reduced ? undefined : { opacity: 0, y: 24 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, delay: (i % 3) * 0.08, ease }}
              className="group relative flex flex-col bg-paper p-7 transition-colors duration-500 hover:bg-paper-dim sm:p-8"
            >
              {/* corner drawing tick */}
              <span className="pointer-events-none absolute right-4 top-4 h-3 w-3 border-r border-t border-champagne-deep/50" />

              <Swatch m={m} />

              <h3 className="mt-6 font-display text-xl font-normal text-ink sm:text-2xl">
                {m.name}
              </h3>
              <p className="mt-2.5 flex-1 font-sans text-[0.9rem] leading-relaxed text-graphite">
                {m.desc}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {m.tags.map((t) => (
                  <span
                    key={t}
                    className="border border-champagne-deep/70 px-2.5 py-1 font-mono text-[0.58rem] uppercase tracking-[0.08em] text-graphite"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
