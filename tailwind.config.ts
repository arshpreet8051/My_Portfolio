import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#07070a",
        surface: "#0d0e12",
        "surface-2": "#131419",
        line: "rgba(255,255,255,0.08)",
        "line-soft": "rgba(255,255,255,0.045)",
        ink: "#f3f3f5",
        muted: "#8b8d98",
        "muted-2": "#5b5d68",
        accent: "#6e6bf4",
        "accent-2": "#a06bf7",
        "accent-3": "#e96bd8"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"]
      },
      borderRadius: {
        "2xl": "1.25rem",
        "3xl": "1.75rem"
      },
      backgroundImage: {
        "accent-gradient": "linear-gradient(135deg, #6e6bf4 0%, #a06bf7 50%, #e96bd8 100%)",
        "glass-gradient": "linear-gradient(160deg, rgba(255,255,255,0.06), rgba(255,255,255,0.01))"
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
        eq: {
          "0%, 100%": { transform: "scaleY(0.3)" },
          "50%": { transform: "scaleY(1)" }
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" }
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        }
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        eq: "eq 1s ease-in-out infinite",
        "float-slow": "float-slow 6s ease-in-out infinite",
        "fade-up": "fade-up .7s ease forwards"
      }
    }
  },
  plugins: [require("tailwindcss-animate")]
};

export default config;
