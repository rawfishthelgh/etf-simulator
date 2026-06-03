import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17201b",
        mist: "#f4f7f4",
        forest: "#1f5c49",
        signal: "#d97706",
        ocean: "#2563eb",
      },
    },
  },
  plugins: [],
};

export default config;
