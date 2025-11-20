import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx,js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        silkscreen: ['Silkscreen', 'cursive'], // use cursive como fallback
        spacemono: ['Space Mono', 'monospace'], // sem aspas extras
      },
      colors: {
        brandBlue: "#1B3AD3",
        brandPurple: "#3800BC",
        brandPink: "#D211EC",
        darkBlue: "#222533",
        darkBlueGrey: "#6C7797",
        black:"#2B2B2B",
        grey: "#939393"
      },
    },
  },
  plugins: [],
};

export default config;
