"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal, RevealStagger, RevealItem } from "@/components/ui/reveal";

const projects = [
  {
    cat: "3D Printing",
    title: "Precision Automotive Housings",
    img: "/images/white-parts-blueprint.jpg",
    span: "sm:col-span-2 sm:row-span-2",
    ratio: "aspect-[4/3] sm:aspect-auto",
  },
  {
    cat: "3D Printing",
    title: "Load-Bearing Components",
    img: "/images/dark-parts.jpg",
    span: "",
    ratio: "aspect-square",
  },
  {
    cat: "Prototyping",
    title: "Custom Electronics Enclosures",
    img: "/images/pcb-blue.jpg",
    span: "",
    ratio: "aspect-square",
  },
  {
    cat: "3D Printing",
    title: "Carbon-Fiber Drivetrain",
    img: "/images/carbon-parts.jpg",
    span: "sm:col-span-2",
    ratio: "aspect-[16/9]",
  },
  {
    cat: "Prototyping",
    title: "CNC-Ready Tooling",
    img: "/images/cnc-drill.jpg",
    span: "",
    ratio: "aspect-square",
  },
];

export function Work() {
  return (
    <section id="work" className="relative bg-offwhite py-32 sm:py-44">
      <div className="site-x">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <div className="eyebrow text-rose-deep">Our Work</div>
            <h2 className="mt-4 font-serif text-[clamp(2.6rem,5.2vw,4.5rem)] font-light leading-[1.0] tracking-[-0.01em] text-navy">
              Built with{" "}
              <span className="italic text-rose-deep">purpose.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 border-b border-navy/30 pb-1 font-mono text-[0.68rem] uppercase tracking-[0.15em] text-navy transition-colors hover:border-rose-deep hover:text-rose-deep"
            >
              Start a Project
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>

        <RevealStagger
          stagger={0.1}
          className="mt-14 grid auto-rows-[minmax(0,1fr)] grid-cols-1 gap-4 sm:grid-cols-3"
        >
          {projects.map((p) => (
            <RevealItem key={p.title} className={p.span}>
              <a
                href="#contact"
                className={`group relative block h-full w-full overflow-hidden bg-ink ${p.ratio}`}
              >
                <Image
                  src={p.img}
                  alt={p.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="img-grade object-cover transition-transform duration-[2s] ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-90 transition-opacity duration-700 group-hover:opacity-100" />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/[0.08]" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6 sm:p-7">
                  <div className="translate-y-1 transition-transform duration-500 group-hover:translate-y-0">
                    <div className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-champagne">
                      {p.cat}
                    </div>
                    <div className="mt-1.5 font-serif text-xl font-normal text-offwhite sm:text-2xl">
                      {p.title}
                    </div>
                  </div>
                  <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-white/30 text-offwhite opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:bg-rose group-hover:text-ink">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </a>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
