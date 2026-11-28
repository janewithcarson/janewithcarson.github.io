import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        stella: {
          50: "#faf7ff",
          100: "#f3ecff",
          200: "#e4d5ff",
          300: "#cfb4ff",
          400: "#b488ff",
          500: "#985df5",
          700: "#6935ba",
        },
        lina: {
          50: "#fff5f7",
          100: "#ffe4ea",
          200: "#ffc8d5",
          400: "#ff86a4",
          500: "#f05a82",
        },
        abyss: {
          950: "#0b1220",
          900: "#121b2f",
          800: "#1b2742",
        },
      },
      animation: {
        "float-slow": "floatSlow 4.5s ease-in-out infinite",
        "twinkle": "twinkle 3.2s ease-in-out infinite",
      },
      keyframes: {
        floatSlow: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.35", transform: "scale(0.92)" },
          "50%": { opacity: "1", transform: "scale(1.08)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
