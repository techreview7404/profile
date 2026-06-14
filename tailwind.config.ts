import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/data/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        base: "var(--bg-base)",
        surface: "var(--bg-surface)",
        card: "var(--bg-card)",
        accent: "var(--accent)",
        "accent-alt": "var(--accent-alt)",
        "text-1": "var(--text-1)",
        "text-2": "var(--text-2)",
        "text-3": "var(--text-3)",
        border: "var(--border)",
      },
      boxShadow: {
        soft: "0 20px 80px rgba(0, 0, 0, 0.35)",
        glow: "0 0 0 1px rgba(0, 210, 255, 0.22), 0 16px 48px rgba(0, 210, 255, 0.08)",
      },
      backgroundImage: {
        "premium-radial": "var(--grad-bg)",
        "premium-text": "var(--grad-text)",
      },
      animation: {
        "spin-slow": "spin 16s linear infinite",
        marquee: "marquee 24s linear infinite",
        pulseDot: "pulseDot 2.2s ease-in-out infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseDot: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.65", transform: "scale(0.92)" },
        },
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.5rem",
        "3xl": "1.75rem",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
