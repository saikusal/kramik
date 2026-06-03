import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Sunset Coral palette — matches the app
        ink: "#1a0510",
        "ink-muted": "#4b3a3f",
        "ink-soft": "#8a6f73",
        cream: "#fff7f0",
        mist: "#fff1e6",
        peach: "#ffe0c2",
        sunrise: "#ea580c",
        "sunrise-soft": "#fed7aa",
        "sunrise-deep": "#c2410c",
        coral: "#f97316",
        mint: "#10b981",
        "deep-night": "#1a0510",
      },
      fontFamily: {
        sans: ['"Inter"', "ui-sans-serif", "system-ui", "-apple-system", "sans-serif"],
        serif: ['"Playfair Display"', "ui-serif", "Georgia", "serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        soft: "0 1px 3px rgba(26, 5, 16, 0.06), 0 4px 16px rgba(26, 5, 16, 0.05)",
        warm: "0 20px 40px -12px rgba(234, 88, 12, 0.35)",
        glow: "0 0 0 1px rgba(234, 88, 12, 0.15), 0 25px 50px -20px rgba(234, 88, 12, 0.45)",
        deep: "0 40px 80px -20px rgba(26, 5, 16, 0.4)",
      },
      backgroundImage: {
        "sunset-gradient": "linear-gradient(135deg, #ea580c 0%, #f97316 50%, #fb923c 100%)",
        "sunset-radial":
          "radial-gradient(ellipse at top, rgba(234,88,12,0.18), transparent 60%), linear-gradient(180deg, #fff7f0 0%, #ffffff 100%)",
        grain:
          "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'><filter id='n'><feTurbulence baseFrequency='0.85' numOctaves='2'/><feColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.06 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      animation: {
        "pulse-dot": "pulseDot 1.4s infinite ease-in-out",
        "marquee": "marquee 40s linear infinite",
      },
      keyframes: {
        pulseDot: {
          "0%,100%": { opacity: "1" },
          "50%": { opacity: "0.3" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
