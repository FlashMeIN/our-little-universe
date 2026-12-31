import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx,css}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        blush: {
          50: "#FFF8FB",
          100: "#F8DDE5",
          200: "#F3C9D5",
          300: "#EBAFBF",
          400: "#E08AA3",
          500: "#D46B8A",
        },
        cream: {
          50: "#FFFCF8",
          100: "#FFF8EF",
          200: "#FFF0DC",
          300: "#F5E4CB",
        },
        burgundy: {
          DEFAULT: "#9F4056",
          light: "#C45D76",
          dark: "#7A2F42",
        },
        lavender: {
          50: "#F7F4FC",
          100: "#E9E1F5",
          200: "#D9CCED",
          300: "#C4B0E0",
        },
        "warm-gray": {
          100: "#F9F5F7",
          200: "#F0E8EC",
          300: "#DDD0D6",
          400: "#A8949E",
          500: "#7A6670",
          600: "#5C4A54",
          700: "#3D3038",
          800: "#2A2026",
          900: "#1A1418",
        },
      },
      fontFamily: {
        handwritten: ["var(--font-caveat)", "cursive"],
        sans: ["var(--font-quicksand)", "system-ui", "sans-serif"],
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-delayed": "float 8s ease-in-out 2s infinite",
        "float-slow": "float 10s ease-in-out 4s infinite",
        heartbeat: "heartbeat 1.4s ease-in-out infinite",
        twinkle: "twinkle 2.5s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "50%": { transform: "translateY(-18px) rotate(5deg)" },
        },
        heartbeat: {
          "0%, 100%": { transform: "scale(1)" },
          "14%": { transform: "scale(1.15)" },
          "28%": { transform: "scale(1)" },
          "42%": { transform: "scale(1.12)" },
          "70%": { transform: "scale(1)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.4", transform: "scale(0.9)" },
          "50%": { opacity: "1", transform: "scale(1.1)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
