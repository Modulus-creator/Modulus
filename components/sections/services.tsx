"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  Printer,
  PenTool,
  Repeat,
  CircuitBoard,
  Building2,
  Gift,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    kicker: "FDM · Bambu Lab",
    title: "3D Printing",
    icon: Printer,
    desc: "High-precision FDM parts. Accuracy you can feel.",
    tags: ["FDM", "PLA+", "PETG", "ABS / ASA", "TPU", "Carbon Fiber"],
  },
  {
    kicker: "CAD · Parametric",
    title: "3D Modelling & CAD",
    icon: PenTool,
    desc: "No file? We design it from scratch. Print- or CNC-ready.",
    tags: ["STL", "STEP", "OBJ", "CNC Ready", "Parametric"],
  },
  {
    kicker: "Proto · Iterative",
    title: "Prototyping",
    icon: Repeat,
    desc: "Fast functional prototypes, iterated until form and fit are right.",
    tags: ["Rapid", "Iterations", "Form & Fit", "Functional"],
  },
  {
    kicker: "PCB · Embedded",
    title: "PCB Design & Schematics",
    icon: CircuitBoard,
    desc: "Custom circuit board design for embedded projects, schematic to finished layout.",
    tags: ["Schematic", "PCB Layout", "Routing", "Gerber"],
  },
  {
    kicker: "Brand · Prestige",
    title: "Business Branding Parts",
    icon: Building2,
    desc: "Dealership keychains to restaurant signage. Brand-grade craft.",
    tags: ["Branding", "Signage", "Automotive", "Hospitality"],
  },
  {
    kicker: "Personal · Bespoke",
    title: "Personal Projects",
    icon: Gift,
    desc: "Your personal project, built with commercial-grade care.",
    tags: ["Gifts", "Décor", "Props", "Parts"],
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

export function Services() {
  const reduced = useReducedMotion();

  return (
    <section id="services" className="relative bg-paper py-24 sm:py-32">
      <div className="blueprint pointer-events-none absolute inset-0 opacity-60" />
      <div className="site-x relative">
        {/* Sheet header */}
        <motion.div
          initial={reduced ? undefined : { opacity: 0, y: 22 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease }}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <p className="callout">Services · Capabilities</p>
            <h2 className="mt-6 max-w-2xl font-display text-[clamp(2.1rem,4.5vw,3.6rem)] font-light leading-[1.05] text-ink">
              Six disciplines.
              <br />
              <span className="italic text-rose">One standard</span> of
              precision.
            </h2>
          </div>
          <p className="max-w-xs font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.12em] text-graphite/80">
            Sheet 01: from raw file to finished part, every job runs through the
            same engineered process.
          </p>
        </motion.div>

        {/* Spec-sheet rows */}
        <div className="mt-14 border-t border-champagne sm:mt-20">
          {services.map((s, i) => (
            <motion.article
              key={s.title}
              initial={reduced ? undefined : { opacity: 0, y: 26 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.06, ease }}
              className="group relative grid grid-cols-1 gap-6 py-9 transition-colors duration-500 hover:bg-paper-dim md:grid-cols-12 md:gap-8 md:py-11"
            >
              {/* hover print-line sweep */}
              <span className="print-line pointer-events-none absolute left-0 right-0 top-0 h-px bg-rose opacity-0" />

              {/* designation + icon */}
              <div className="flex items-center gap-4 md:col-span-3 md:flex-col md:items-start md:gap-6">
                <span className="flex h-11 w-11 items-center justify-center border border-ink/20 text-ink transition-colors duration-500 group-hover:border-rose group-hover:text-rose">
                  <s.icon className="h-5 w-5" strokeWidth={1.4} />
                </span>
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-graphite/80">
                  {s.kicker}
                </span>
              </div>

              {/* title + description */}
              <div className="md:col-span-6">
                <h3 className="flex items-center gap-2 font-display text-2xl font-normal text-ink sm:text-3xl">
                  {s.title}
                  <ArrowUpRight
                    className="h-5 w-5 -translate-x-2 text-rose opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100"
                    strokeWidth={1.4}
                  />
                </h3>
                <p className="mt-3 max-w-md font-sans text-[0.95rem] leading-relaxed text-graphite">
                  {s.desc}
                </p>
              </div>

              {/* tags */}
              <div className="flex flex-wrap content-start gap-2 md:col-span-3 md:justify-end">
                {s.tags.map((t) => (
                  <span
                    key={t}
                    className="border border-champagne-deep/70 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-graphite"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* dimension-line divider that draws in on scroll */}
              <motion.span
                aria-hidden
                initial={reduced ? undefined : { scaleX: 0 }}
                whileInView={reduced ? undefined : { scaleX: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: 0.15 + (i % 3) * 0.08, ease }}
                className="absolute bottom-0 left-0 h-px w-full origin-left bg-champagne"
              />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
