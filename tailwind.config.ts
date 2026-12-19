import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Extracted directly from the official WomenRehab logo
        navy: {
          50: "#f4f3f7", 100: "#e8e6ef", 200: "#d2cfdd", 300: "#b0acc0", 400: "#8c879f",
          500: "#6f6a84", 600: "#5a5570", 700: "#4a4660", 800: "#3e3a52", 900: "#2f2c40",
        },
        teal: {
          50: "#eff6f4", 100: "#dcebe7", 200: "#bfd9d3", 300: "#9cc3bb", 400: "#7aaaa1",
          500: "#5f9189", 600: "#4d7e76", 700: "#3f6a63", 800: "#33564f", 900: "#284540",
        },
        grey: {
          50: "#f8f9fa",
          100: "#f1f3f4",
          200: "#e4e7e9",
          300: "#c9ced2",
        },
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1280px",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
