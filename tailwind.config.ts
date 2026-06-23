import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "medical-blue": "#0F4C81",
        "medical-blue-light": "#1a6bb5",
        "medical-blue-dark": "#0a3560",
        "soft-blue": "#EAF4FF",
        "dark-gray": "#222222",
        "light-gray": "#F7F9FC",
        "mid-gray": "#6B7280",
        "border-gray": "#E5E7EB",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-playfair)", "Georgia", "serif"],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
      },
      maxWidth: {
        "8xl": "88rem",
      },
      boxShadow: {
        "card": "0 4px 24px rgba(15, 76, 129, 0.08)",
        "card-hover": "0 8px 40px rgba(15, 76, 129, 0.16)",
        "blue-glow": "0 0 0 6px rgba(15, 76, 129, 0.12)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "hero-gradient": "linear-gradient(135deg, #EAF4FF 0%, #FFFFFF 60%)",
        "section-gradient": "linear-gradient(180deg, #F7F9FC 0%, #FFFFFF 100%)",
      },
      animation: {
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-up": "slideUp 0.6s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
