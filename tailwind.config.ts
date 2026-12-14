import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#090a0b",
        surface: "#101112",
        "surface-2": "#171819",
        line: "rgba(243,238,229,0.13)",
        "line-soft": "rgba(243,238,229,0.22)",
        ink: "#f3eee5",
        muted: "#aaa69f",
        "muted-2": "#827e78",
        accent: "#c9a76d",
        "accent-2": "#d9bc86",
        "accent-3": "#9f7f4c"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"]
      },
      borderRadius: {
        "2xl": "1.25rem",
        "3xl": "1.75rem"
      },
      backgroundImage: {
        "accent-gradient": "linear-gradient(135deg, #f3eee5 0%, #d9bc86 50%, #c9a76d 100%)",
        "glass-gradient": "linear-gradient(160deg, rgba(243,238,229,0.05), rgba(243,238,229,0.01))"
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
