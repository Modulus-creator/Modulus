"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { Reveal } from "@/components/ui/reveal";

const steps = [
  {
    n: "01",
    title: "Consult & Design",
    body: "We start with your goal — a file, a sketch, or just a conversation. Our team scopes tolerances, materials and finish before a single layer is laid.",
    img: "/images/engine-blueprints.jpg",
    alt: "Engineering blueprints beside a precision-built engine",
    meta: "The Brief",
  },
  {
    n: "02",
    title: "Model & Prepare",
    body: "Precise CAD modelling and print preparation. Every wall thickness, support and orientation is engineered for strength and surface quality.",
    img: "/images/printer-workshop.jpg",
    alt: "3D printing workshop with printer and tablet slicing software",
    meta: "The Model",
  },
  {
    n: "03",
    title: "Print & Refine",
    body: "High-precision FDM on Bambu Lab hardware. We monitor, verify and iterate until dimensional accuracy and finish meet our standard.",
    img: "/images/lattice-print.jpg",
    alt: "Intricate lattice structure being 3D printed on a build plate",
    meta: "The Build",
  },
  {
    n: "04",
    title: "Finish & Deliver",
    body: "Post-processing, quality checks and the right finish for the job — engineering-grade or display-ready. Then it ships, fast.",
    img: "/images/carbon-parts.jpg",
    alt: "Carbon fiber 3D printed gears and mechanical parts",
    meta: "The Delivery",
  },
];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });
  const line = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 30,
    mass: 0.4,
  });

  return (
    <section
      id="process"
      className="grain relative overflow-hidden bg-ink py-32 text-offwhite sm:py-44"
    >
      <div className="grid-lines-dark absolute inset-0 opacity-30" />
      <div className="absolute right-0 top-1/3 h-[420px] w-[420px] rounded-full bg-champagne/10 blur-[130px]" />

      <div className="site-x relative">
        <div className="max-w-2xl">
          <Reveal>
            <div className="eyebrow text-champagne">How It Works</div>
            <h2 className="mt-4 font-serif text-[clamp(2.4rem,5.5vw,4.4rem)] font-light leading-[0.98]">
              From idea to
              <br />
              <span className="italic text-rose">object.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-md font-sans text-base font-light leading-relaxed text-white/55">
              A precise, hands-on process. No factory lines, no impersonal
              service — just four deliberate steps from your first message to a
              finished part in your hands.
            </p>
          </Reveal>
        </div>

        {/* timeline */}
        <div ref={ref} className="relative mt-20">
          {/* center track (desktop) / left track (mobile) */}
          <div className="absolute left-[26px] top-0 h-full w-px bg-white/10 md:left-1/2 md:-translate-x-1/2">
            <motion.div
              style={{ scaleY: line }}
              className="h-full w-full origin-top bg-gradient-to-b from-rose via-champagne to-rose-deep"
            />
          </div>

          <div className="flex flex-col gap-16 md:gap-24">
            {steps.map((s, i) => (
              <Step key={s.n} step={s} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Step({
  step,
  index,
}: {
  step: (typeof steps)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const right = index % 2 === 1;

  return (
    <div
      ref={ref}
      className="relative grid grid-cols-1 items-center gap-6 pl-16 md:grid-cols-2 md:gap-16 md:pl-0"
    >
      {/* node — a quiet, precise marker */}
      <div className="absolute left-[26px] top-2 z-10 flex -translate-x-1/2 items-center justify-center md:left-1/2">
        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-ink ring-1 ring-white/25">
          <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
        </span>
      </div>

      {/* text */}
      <div
        className={
          right ? "md:order-2 md:pl-16" : "md:order-1 md:pr-16 md:text-right"
        }
      >
        <div className="font-mono text-[0.55rem] uppercase tracking-[0.35em] text-champagne/70">
          {step.meta}
        </div>
        <div className="mt-4 flex items-baseline gap-4 md:justify-start">
          <span
            className={`font-serif text-6xl font-light text-white/[0.12] ${right ? "" : "md:order-2"}`}
          >
            {step.n}
          </span>
          <h3 className="font-serif text-[2.1rem] font-light tracking-tight">
            {step.title}
          </h3>
        </div>
        <p
          className={`mt-5 max-w-sm font-sans text-[0.95rem] font-light leading-[1.8] text-white/55 ${right ? "" : "md:ml-auto"}`}
        >
          {step.body}
        </p>
      </div>

      {/* image */}
      <motion.div
        style={{ y }}
        className={`group relative aspect-[4/3] overflow-hidden ${right ? "md:order-1" : "md:order-2"}`}
      >
        <Reveal direction={right ? "left" : "right"} amount={0.3} className="h-full">
          <div className="relative h-full w-full overflow-hidden">
            <Image
              src={step.img}
              alt={step.alt}
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              className="img-grade object-cover transition-transform duration-[1.8s] ease-out group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/[0.08]" />
          </div>
        </Reveal>
      </motion.div>
    </div>
  );
}
