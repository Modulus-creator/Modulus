import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // — Approved Modulus palette, extracted from the current site —
        paper: {
          DEFAULT: "#F5F0EA", // warm off-white base
          dim: "#EDE6DC", // slightly recessed paper (cards on light)
        },
        ink: {
          DEFAULT: "#1B2A48", // primary navy — hero type, dark sections
          deep: "#141F38", // one step down for depth (About / CTA base)
          soft: "#26365A", // raised navy surface
        },
        rose: {
          DEFAULT: "#C8878F", // primary accent — restrained
          soft: "#E0B4B9", // hover / secondary on dark
        },
        champagne: {
          DEFAULT: "#DBCDBA", // hairlines, blueprint grid, dimension lines
          deep: "#C4B39B",
        },
        graphite: "#5A5750", // muted body text on paper
        mist: "#C4CBD8", // muted body text on navy (raised for contrast, incl. over grid)
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-plex-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        callout: "0.28em",
      },
      maxWidth: {
        site: "1320px",
      },
      keyframes: {
        "draw-line": {
          from: { transform: "scaleX(0)" },
          to: { transform: "scaleX(1)" },
        },
      },
      transitionTimingFunction: {
        precision: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
