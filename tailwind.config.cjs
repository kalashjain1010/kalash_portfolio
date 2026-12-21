/** @type {import('tailwindcss').Config} */
const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', "system-ui", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        body: ["Inter", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      colors: {
        bg: {
          DEFAULT: v("bg"),
          elevated: v("bg-elevated"),
          card: v("card"),
        },
        line: v("line"),
        accent: {
          DEFAULT: v("accent"),
          ink: v("accent-ink"),
        },
        text: {
          primary: v("ink"),
          secondary: v("ink-2"),
          muted: v("ink-3"),
        },
      },
      boxShadow: {
        card: "0 1px 0 rgb(var(--line) / 0.6), 0 12px 32px -18px rgb(0 0 0 / 0.25)",
        lift: "0 30px 60px -30px rgb(0 0 0 / 0.35)",
        glow: "0 0 0 4px rgb(var(--accent) / 0.15)",
      },
      screens: { xs: "480px" },
      animation: {
        marquee: "marquee 40s linear infinite",
        blink: "blink 1.2s steps(2) infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        blink: { "0%": { opacity: "1" }, "100%": { opacity: "0" } },
      },
    },
  },
  plugins: [],
};
