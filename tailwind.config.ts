import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        turbo: {
          black: "#07090d",
          panel: "#10141c",
          line: "#242b38",
          red: "#e11d2e",
          soft: "#f5f7fb"
        }
      }
    }
  },
  plugins: []
};
export default config;
