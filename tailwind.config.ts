import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  safelist: [
    "bg-cream",
    "bg-sand",
    "bg-marigold",
    "bg-cobalt",
    "bg-ink",
    "bg-electric",
    "text-ink",
    "text-cream",
    "text-marigold",
  ],
  theme: {
    extend: {
      colors: {
        marigold: { DEFAULT: "#F2A900", soft: "#FFC94A", deep: "#C98700" },
        cobalt: { DEFAULT: "#0B2A4A", deep: "#071B31", mid: "#123D69" },
        electric: { DEFAULT: "#1E5BD6", soft: "#5D8BF0" },
        ink: { DEFAULT: "#0B0B0B", soft: "#161616", line: "#262626" },
        cream: { DEFAULT: "#F4EEDF", soft: "#FBF8F0" },
        sand: "#EADFC6",
        ember: "#D9480F",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', "system-ui", "sans-serif"],
        sans: ['"Manrope Variable"', "system-ui", "sans-serif"],
        serif: ['"Instrument Serif"', "Georgia", "serif"],
      },
      fontSize: {
        "display-xl": ["clamp(3.2rem, 11vw, 10.5rem)", { lineHeight: "0.86", letterSpacing: "-0.035em" }],
        "display-lg": ["clamp(2.6rem, 6.4vw, 5.6rem)", { lineHeight: "0.95", letterSpacing: "-0.03em" }],
        "display-md": ["clamp(2.1rem, 4.4vw, 3.9rem)", { lineHeight: "1", letterSpacing: "-0.025em" }],
        "display-sm": ["clamp(1.5rem, 2.4vw, 2.1rem)", { lineHeight: "1.1", letterSpacing: "-0.015em" }],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.75rem",
      },
      boxShadow: {
        card: "0 1px 0 rgba(255,255,255,0.04) inset, 0 20px 50px -24px rgba(0,0,0,0.45)",
        lift: "0 30px 70px -30px rgba(0,0,0,0.55)",
        glow: "0 0 0 1px rgba(242,169,0,0.35), 0 18px 60px -18px rgba(242,169,0,0.55)",
        island: "0 18px 40px -18px rgba(0,0,0,0.55)",
      },
      maxWidth: {
        site: "80rem",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        sway: {
          "0%,100%": { transform: "rotate(-1.5deg)" },
          "50%": { transform: "rotate(1.5deg)" },
        },
        eq: {
          "0%,100%": { transform: "scaleY(0.35)" },
          "50%": { transform: "scaleY(1)" },
        },
      },
      animation: {
        sway: "sway 6s ease-in-out infinite",
        eq: "eq 1.1s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
