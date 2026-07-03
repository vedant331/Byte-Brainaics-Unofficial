import type { Config } from "tailwindcss";

/**
 * ByteBraniacs design system — modern technical SaaS.
 * Identity: near-black ink + paper white + electric "blurple" accent + signal green.
 * Deliberately NOT the cream/orange DevHack look.
 */
const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1200px" },
    },
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B0B0F",
          900: "#111114",
          800: "#1A1A1F",
          700: "#26262C",
        },
        paper: {
          DEFAULT: "#FFFFFF",
          50: "#FAFAFB",
          100: "#F4F4F6",
        },
        line: "#E6E6EB",
        muted: {
          DEFAULT: "#6B6B76",
          fg: "#9A9AA5",
        },
        brand: {
          DEFAULT: "#635BFF",
          50: "#EEEDFF",
          100: "#DEDCFF",
          400: "#7C75FF",
          500: "#635BFF",
          600: "#4F46E5",
          700: "#3E36C9",
        },
        signal: {
          DEFAULT: "#10B981",
          50: "#E7FBF3",
          500: "#10B981",
          600: "#059669",
        },
        amber: { DEFAULT: "#F59E0B" },
        danger: { DEFAULT: "#EF4444" },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      borderRadius: {
        lg: "0.75rem",
        xl: "1rem",
        "2xl": "1.25rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,11,15,0.04), 0 8px 24px -12px rgba(11,11,15,0.12)",
        pop: "0 12px 40px -12px rgba(99,91,255,0.45)",
        ring: "0 0 0 1px #E6E6EB",
      },
      backgroundImage: {
        "grid-light":
          "linear-gradient(to right, #00000008 1px, transparent 1px), linear-gradient(to bottom, #00000008 1px, transparent 1px)",
        "grid-dark":
          "linear-gradient(to right, #ffffff0a 1px, transparent 1px), linear-gradient(to bottom, #ffffff0a 1px, transparent 1px)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.16,1,0.3,1) both",
        marquee: "marquee 32s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
