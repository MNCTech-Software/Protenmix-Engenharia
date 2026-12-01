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
        brand: {
          cyan: "#007BA6",
          "cyan-hover": "#006A8E",
          "cyan-soft": "#E6F5FA",
        },
        petrol: {
          deep: "#0B1F2A",
          darker: "#07141C",
          slate: "#111827",
        },
        surface: {
          white: "#FFFFFF",
          concrete: "#F4F7F9",
          border: "#E2E8F0",
        },
        ink: {
          heading: "#1E242B",
          body: "#475569",
        },
        whatsapp: {
          DEFAULT: "#0E7A3B",
          hover: "#0A6230",
        },
      },
      fontFamily: {
        heading: ["var(--font-plus-jakarta)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 20px -4px rgba(11, 31, 42, 0.06), 0 1px 3px 0 rgba(11, 31, 42, 0.04)",
        "card-hover": "0 14px 30px -6px rgba(11, 31, 42, 0.12), 0 4px 10px -2px rgba(0, 149, 200, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
