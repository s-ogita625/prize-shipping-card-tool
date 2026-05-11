import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        candy: {
          pink: "#FFD1DC",
          deeppink: "#FF7AA2",
          mint: "#C8F0E0",
          lemon: "#FFF4B8",
          cream: "#FFF9F0",
          navy: "#3B3B6D",
        },
      },
      fontFamily: {
        rounded: ['"M PLUS Rounded 1c"', '"Kosugi Maru"', "sans-serif"],
      },
      boxShadow: {
        pop: "0 6px 0 rgba(255,122,162,0.35)",
      },
    },
  },
  plugins: [],
};
export default config;
