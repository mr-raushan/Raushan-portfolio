/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "-apple-system", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
        hand: ['"Caveat"', "cursive"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        rabbitFloat: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-3px)" },
        },
        zzz: {
          "0%": { opacity: "0", transform: "translate(0px, 2px) scale(0.75)" },
          "40%": { opacity: "1" },
          "100%": { opacity: "0", transform: "translate(8px, -14px) scale(1.1)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "marquee-slow": "marquee 40s linear infinite",
        "rabbit-float": "rabbitFloat 1.6s ease-in-out infinite",
        zzz: "zzz 2.2s ease-out infinite",
      },
    },
  },
  plugins: [],
};
