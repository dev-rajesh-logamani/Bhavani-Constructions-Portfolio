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
        stone: {
          bg: "#F8F6F1",
          surface: "#EFECE4",
          border: "#E0DBD0",
        },
        ink: {
          primary: "#1C1B18",
          secondary: "#5E5A52",
          muted: "#8C877C",
        },
        terracotta: {
          DEFAULT: "#B85D3B",
          hover: "#9F4D2F",
          light: "#F5EAE4",
        },
        brass: {
          DEFAULT: "#C89B54",
          light: "#F7F1E5",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        tamil: ["var(--font-tamil)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
