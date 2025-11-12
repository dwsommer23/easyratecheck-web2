import type { Config } from "tailwindcss";
const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef9ff",
          100: "#d9f0ff",
          200: "#b9e2ff",
          300: "#8cd0ff",
          400: "#59b7ff",
          500: "#2f97ff",
          600: "#1b76db",
          700: "#175eb0",
          800: "#164f8f",
          900: "#163f70"
        }
      }
    },
  },
  plugins: [],
};
export default config;