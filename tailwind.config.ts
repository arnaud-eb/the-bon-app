import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        isabelline: "#f5f0ea",
        dun: "#d8c8af",
        silver: "#bcbbb6",
        claret: "#7e143c",
      },
      fontFamily: {
        flex: ["var(--font-roboto-slab)"],
        display: ["var(--font-playfair-display)"],
      },
    },
  },
  plugins: [],
} satisfies Config;
