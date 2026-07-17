"use client";

import { ArrowRight } from "lucide-react";
import { Reveal, RevealStagger, RevealItem } from "@/components/ui/reveal";

const industries = [
  "Luxury Automotive",
  "Restaurants & Hospitality",
  "Product Design & Startups",
  "Architecture & Interior Design",
  "Art, Cosplay & Creative",
  "Home & Personal Projects",
];

export function Industries() {
  return (
    <section className="relative bg-white py-32 sm:py-44">
      <div className="site-x">
        <Reveal>
          <div className="eyebrow text-rose-deep">Who We Serve</div>
          <h2 className="mt-4 font-serif text-[clamp(2.6rem,5.2vw,4.5rem)] font-light leading-[1.0] tracking-[-0.01em] text-navy">
            Every industry.{" "}
            <span className="italic text-rose-deep">Every</span> vision.
          </h2>
        </Reveal>

        <RevealStagger stagger={0.06} className="mt-14 border-t border-navy/10">
          {industries.map((name, i) => (
            <RevealItem key={name}>
              <a
                href="#contact"
                className="group relative flex items-center justify-between overflow-hidden border-b border-navy/10 py-7 sm:py-8"
              >
                {/* fill sweep */}
                <span className="absolute inset-0 origin-left -translate-x-full bg-navy transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0" />
                <div className="relative flex items-baseline gap-5 sm:gap-8">
                  <span className="font-mono text-[0.62rem] text-rose-deep transition-colors group-hover:text-champagne">
                    0{i + 1}
                  </span>
                  <span className="font-serif text-[clamp(1.6rem,3.5vw,2.6rem)] font-light text-navy transition-colors duration-700 group-hover:text-offwhite">
                    {name}
                  </span>
                </div>
                <ArrowRight className="relative h-6 w-6 flex-shrink-0 text-navy/40 transition-all duration-700 group-hover:translate-x-1.5 group-hover:text-rose" />
              </a>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
