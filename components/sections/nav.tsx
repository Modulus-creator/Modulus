"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "motion/react";
import { Menu, X, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-[200] transition-colors duration-500",
          scrolled
            ? "border-b border-ink/10 bg-paper/85 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <nav className="site-x flex h-16 items-center justify-between sm:h-[76px]">
          <a
            href="#top"
            aria-label="Modulus home"
            className="font-display text-xl font-normal tracking-[0.2em] text-ink sm:text-2xl"
          >
            MODUL<span className="text-rose">U</span>S
          </a>

          <ul className="hidden items-center gap-9 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="group relative font-mono text-[0.68rem] uppercase tracking-[0.15em] text-ink/60 transition-colors hover:text-ink"
                >
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-rose transition-all duration-300 ease-precision group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href="tel:+16477171387"
              className="hidden items-center gap-2 border border-ink/20 px-4 py-2 font-mono text-[0.66rem] tracking-[0.05em] text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-paper sm:flex"
            >
              <Phone className="h-3 w-3" />
              +1 (647) 717-1387
            </a>
            <button
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="flex h-10 w-10 items-center justify-center border border-ink/20 text-ink md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>

        {/* scroll progress — thin measure line */}
        <motion.div
          style={{ scaleX: progress }}
          className="h-px origin-left bg-rose"
        />
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[300] flex flex-col bg-ink-deep text-paper md:hidden"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
          >
            <div className="blueprint-dark absolute inset-0 opacity-50" />
            <div className="site-x relative flex h-16 items-center justify-between">
              <span className="font-display text-xl tracking-[0.2em]">
                MODUL<span className="text-rose">U</span>S
              </span>
              <button
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="flex h-10 w-10 items-center justify-center border border-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="site-x relative flex flex-1 flex-col justify-center gap-1">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 + i * 0.06 }}
                  className="border-b border-white/10 py-4 font-display text-4xl font-light"
                >
                  {l.label}
                </motion.a>
              ))}
              <a
                href="tel:+16477171387"
                className="mt-8 flex items-center gap-2 font-mono text-sm tracking-[0.1em] text-rose-soft"
              >
                <Phone className="h-4 w-4" />
                +1 (647) 717-1387
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
