"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "motion/react";
import { Reveal } from "@/components/ui/reveal";

const statement =
  "We are a small studio with a single obsession — making things precisely, and making them to last.";

const disciplines = [
  { label: "3D Printing", note: "Core discipline" },
  { label: "3D Modelling & CAD", note: "Core discipline" },
  { label: "Prototyping", note: "CNC-ready · Electronics" },
];

export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "start 0.25"],
  });

  const words = statement.split(" ");

  return (
    <section className="relative bg-offwhite py-32 sm:py-48">
      <div className="site-x">
        <Reveal>
          <div className="eyebrow mx-auto w-fit text-rose-deep">The Studio</div>
        </Reveal>

        <p
          ref={ref}
          className="mx-auto mt-12 max-w-4xl text-center font-serif text-[clamp(1.9rem,4.4vw,3.4rem)] font-light leading-[1.25] tracking-tight text-navy"
        >
          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + 1 / words.length;
            return (
              <Word key={i} progress={scrollYProgress} range={[start, end]}>
                {word}
              </Word>
            );
          })}
        </p>

        {/* disciplines — static, spaced, hairline dividers (no motion) */}
        <Reveal delay={0.1}>
          <div className="mx-auto mt-20 grid max-w-3xl grid-cols-1 divide-y divide-navy/10 border-y border-navy/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {disciplines.map((d) => (
              <div
                key={d.label}
                className="flex flex-col items-center gap-2 px-6 py-8 text-center"
              >
                <span className="font-serif text-xl font-normal text-navy sm:text-2xl">
                  {d.label}
                </span>
                <span className="font-mono text-[0.55rem] uppercase tracking-[0.22em] text-pewter">
                  {d.note}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  return (
    <>
      <motion.span style={{ opacity }} className="inline-block">
        {children}
      </motion.span>{" "}
    </>
  );
}
