import type { Config } from "tailwindcss";

// Palette and type follow the Behance reference: a retro editorial serif over cream paper,
// deep forest bands, mustard and tomato as the two warm accents. Every colour is a CSS variable
// (src/app/globals.css) so a client's brand can be swapped in one place.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "rgb(var(--paper) / <alpha-value>)",
        "paper-2": "rgb(var(--paper-2) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        "ink-2": "rgb(var(--ink-2) / <alpha-value>)",
        forest: "rgb(var(--forest) / <alpha-value>)",
        "forest-2": "rgb(var(--forest-2) / <alpha-value>)",
        mustard: "rgb(var(--mustard) / <alpha-value>)",
        tomato: "rgb(var(--tomato) / <alpha-value>)",
        "tomato-ink": "rgb(var(--tomato-ink) / <alpha-value>)",
        "tomato-deep": "rgb(var(--tomato-deep) / <alpha-value>)",
        clay: "rgb(var(--clay) / <alpha-value>)",
        sand: "rgb(var(--sand) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: { page: "76rem" },
      transitionTimingFunction: { out: "cubic-bezier(0.22, 1, 0.36, 1)" },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        spin: { to: { transform: "rotate(360deg)" } },
        twinkle: {
          "0%, 100%": { transform: "scale(1) rotate(0deg)", opacity: "1" },
          "50%": { transform: "scale(0.78) rotate(18deg)", opacity: "0.85" },
        },
      },
      animation: {
        marquee: "marquee var(--marquee-duration, 38s) linear infinite",
        "spin-slow": "spin 16s linear infinite",
        twinkle: "twinkle 3.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
