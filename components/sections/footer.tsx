const links = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink-deep text-paper">
      <div className="site-x relative py-16 sm:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* brand + tagline */}
          <div className="md:col-span-6">
            <a
              href="#top"
              className="font-display text-2xl tracking-[0.2em] text-paper"
            >
              MODUL<span className="text-rose">U</span>S
            </a>
            <p className="mt-6 max-w-md font-sans text-[0.92rem] leading-relaxed text-mist">
              Precision 3D printing and design for businesses and individuals
              who refuse to settle for ordinary. Built layer by layer.
            </p>
          </div>

          {/* nav */}
          <nav className="md:col-span-3">
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-champagne/70">
              Explore
            </p>
            <ul className="mt-5 space-y-3">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="font-sans text-sm text-mist transition-colors hover:text-paper"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* contact */}
          <div className="md:col-span-3">
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-champagne/70">
              Contact
            </p>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href="tel:+16477688151"
                  className="font-mono text-sm text-mist transition-colors hover:text-paper"
                >
                  +1 (647) 768-8151
                </a>
              </li>
              <li>
                <a
                  href="mailto:modulus.print3d@gmail.com"
                  className="font-mono text-sm text-mist transition-colors hover:text-paper"
                >
                  modulus.print3d@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* closing line */}
        <div className="mt-16 border-t border-white/10 pt-10">
          <p className="font-display text-[clamp(1.6rem,3.5vw,2.6rem)] font-light italic leading-tight text-paper/90">
            The future is built, layer by layer.
          </p>
          <div className="mt-8 flex flex-col justify-between gap-3 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-mist/60 sm:flex-row">
            <span>© 2026 Modulus. All rights reserved.</span>
            <span>Precision 3D · Design Studio</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
