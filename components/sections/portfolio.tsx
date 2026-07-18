"use client";

import { forwardRef, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { X, ArrowUpRight, ArrowRight } from "lucide-react";

type Project = {
  id: number;
  title: string;
  category: string;
  blurb: string;
  // Photo path in /public. Drop a file named <this> into public/portfolio/ and
  // it appears automatically; until then the drawing-plate placeholder shows.
  src: string;
};

const categories = [
  "All",
  "Branding",
  "Automotive",
  "Functional",
  "Architecture",
];

const projects: Project[] = [
  {
    id: 1,
    title: "Ramona's Kitchen Sign",
    category: "Branding",
    blurb: "A custom dimensional sign, printed and finished for a neighbourhood restaurant.",
    src: "/portfolio/ramonas-kitchen-sign.jpg",
  },
  {
    id: 2,
    title: "Dealership Keychains",
    category: "Automotive",
    blurb: "Branded keychains produced at volume for a luxury automotive dealership.",
    src: "/portfolio/dealership-keychains.jpg",
  },
  {
    id: 3,
    title: "Custom Mechanical Parts",
    category: "Functional",
    blurb: "Functional components printed to spec in engineering-grade material.",
    src: "/portfolio/custom-mechanical-parts.jpg",
  },
  {
    id: 4,
    title: "Restaurant Table Numbers",
    category: "Branding",
    blurb: "A matched set of table markers, tuned to the venue's brand.",
    src: "/portfolio/restaurant-table-numbers.jpg",
  },
  {
    id: 6,
    title: "Replacement Gear Set",
    category: "Functional",
    blurb: "Out-of-production gears remodelled and reprinted to fit.",
    src: "/portfolio/replacement-gear-set.jpg",
  },
  {
    id: 7,
    title: "Architectural Scale Model",
    category: "Architecture",
    blurb: "A scale model built for an architecture and design studio.",
    src: "/portfolio/architectural-scale-model.jpg",
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

/** Drawing-plate placeholder shown until a real photo is dropped in. */
function Placeholder({ p, large }: { p: Project; large?: boolean }) {
  return (
    <div className="absolute inset-0 bg-ink-deep">
      <div className="blueprint-dark absolute inset-0 opacity-70" />
      <span className="absolute left-3 top-3 h-3 w-3 border-l border-t border-champagne/40" />
      <span className="absolute right-3 top-3 h-3 w-3 border-r border-t border-champagne/40" />
      <span className="absolute bottom-3 left-3 h-3 w-3 border-b border-l border-champagne/40" />
      <span className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-champagne/40" />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        <span className="text-rose">
          <svg
            width={large ? 34 : 26}
            height={large ? 34 : 26}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          >
            <path d="M12 2 22 8v8L12 22 2 16V8z" />
            <path d="M12 2v20M2 8l10 6 10-6" />
          </svg>
        </span>
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.24em] text-champagne/70">
          {p.category}
        </span>
      </div>
    </div>
  );
}

/**
 * Renders the placeholder, with the real photo fading in over it once it loads.
 * If the file does not exist yet, the <img> silently fails to load and the
 * placeholder remains, so there is never a broken-image icon.
 */
function ProjectImage({ p, large }: { p: Project; large?: boolean }) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // If the file exists and was already cached before React attached onLoad,
  // the event never fires — so check `complete` on mount and reveal it.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) setLoaded(true);
  }, []);

  return (
    <div className="relative h-full w-full">
      <Placeholder p={p} large={large} />
      <img
        ref={imgRef}
        src={p.src}
        alt={p.title}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(false)}
        className={`img-grade absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}

const Tile = forwardRef<
  HTMLElement,
  { p: Project; reduced: boolean | null; onOpen: (p: Project) => void }
>(function Tile({ p, reduced, onOpen }, ref) {
  return (
    <motion.article
      ref={ref}
      layout
      initial={reduced ? undefined : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, ease }}
      className="group"
    >
      <button
        onClick={() => onOpen(p)}
        aria-label={`View ${p.title}`}
        className="block w-full text-left"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          {/* layer-peel wipe reveal (prints up from the base) */}
          <motion.div
            initial={reduced ? undefined : { clipPath: "inset(100% 0 0 0)" }}
            whileInView={reduced ? undefined : { clipPath: "inset(0% 0 0 0)" }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.9, ease }}
            className="absolute inset-0"
          >
            <ProjectImage p={p} />
          </motion.div>

          {/* rose print-head scan line riding the reveal edge */}
          {!reduced && (
            <motion.span
              aria-hidden
              initial={{ top: "100%", opacity: 0 }}
              whileInView={{ top: ["100%", "0%"], opacity: [0, 1, 1, 0] }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.9, ease }}
              className="pointer-events-none absolute left-0 right-0 h-px bg-rose"
            />
          )}

          {/* hover affordance */}
          <div className="pointer-events-none absolute inset-0 flex items-end justify-between bg-ink-deep/0 p-4 opacity-0 transition-all duration-500 group-hover:bg-ink-deep/25 group-hover:opacity-100">
            <span className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-paper">
              View
            </span>
            <ArrowUpRight className="h-5 w-5 text-paper" strokeWidth={1.4} />
          </div>
        </div>
      </button>

      <div className="mt-3 flex items-baseline justify-between gap-3">
        <h3 className="font-display text-lg font-normal text-ink">{p.title}</h3>
        <span className="shrink-0 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-graphite/70">
          {p.category}
        </span>
      </div>
    </motion.article>
  );
});

function Lightbox({ p, onClose }: { p: Project; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[400] flex items-center justify-center p-4 sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      role="dialog"
      aria-modal="true"
      aria-label={p.title}
    >
      <div
        className="absolute inset-0 bg-ink-deep/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        initial={{ scale: 0.96, y: 12 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.97, y: 8 }}
        transition={{ duration: 0.35, ease }}
        className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden border border-champagne/30 bg-paper md:grid-cols-2"
      >
        <div className="relative aspect-[4/3] md:aspect-auto">
          <ProjectImage p={p} large />
        </div>
        <div className="flex flex-col justify-between p-7 sm:p-9">
          <div>
            <span className="callout">{p.category}</span>
            <h3 className="mt-5 font-display text-3xl font-light leading-tight text-ink">
              {p.title}
            </h3>
            <p className="mt-4 max-w-sm font-sans text-[0.95rem] leading-relaxed text-graphite">
              {p.blurb}
            </p>
          </div>
          <a
            href="#contact"
            onClick={onClose}
            className="group mt-8 inline-flex items-center gap-3 self-start bg-ink px-6 py-3.5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-paper transition-colors duration-300 hover:bg-ink-deep"
          >
            Start a project like this
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>

        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center border border-champagne/40 bg-paper/80 text-ink transition-colors hover:bg-ink hover:text-paper"
        >
          <X className="h-4 w-4" />
        </button>
      </motion.div>
    </motion.div>
  );
}

export function Portfolio() {
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const shown = projects.filter(
    (p) => filter === "All" || p.category === filter
  );

  return (
    <section id="portfolio" className="relative bg-paper py-24 sm:py-32">
      <div className="blueprint pointer-events-none absolute inset-0 opacity-60" />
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
            <p className="callout">Portfolio · Selected Work</p>
            <h2 className="mt-6 max-w-2xl font-display text-[clamp(2.1rem,4.5vw,3.6rem)] font-light leading-[1.05] text-ink">
              Work that makes an
              <br />
              <span className="italic text-rose">impression</span>.
            </h2>
          </div>
          <p className="max-w-xs font-mono text-[0.62rem] uppercase leading-relaxed tracking-[0.12em] text-graphite/80">
            Filter by category. Every piece designed and printed in-house.
          </p>
        </motion.div>

        {/* filter bar */}
        <div className="mt-10 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`border px-3.5 py-2 font-mono text-[0.6rem] uppercase tracking-[0.12em] transition-colors duration-300 ${
                filter === c
                  ? "border-ink bg-ink text-paper"
                  : "border-champagne-deep/60 text-graphite hover:border-ink hover:text-ink"
              }`}
              aria-pressed={filter === c}
            >
              {c}
            </button>
          ))}
        </div>

        {/* grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {shown.map((p) => (
              <Tile key={p.id} p={p} reduced={reduced} onOpen={setSelected} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <Lightbox p={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
