import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#030308",
        night: "#0B1030",
        nebula: "#5B3FA6",
        gold: "#FFD27A",
        mist: "#F4F1FF",
      },
      fontFamily: {
        display: ["'Cormorant Garamond'", "Playfair Display", "serif"],
        sans: ["Inter", "Poppins", "sans-serif"],
      },
      animation: {
        "spin-slow": "spin 24s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
