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
        cerise: {
          100: "#f093a9",
          200: "#ee819b",
          300: "#eb6f8c",
          400: "#e95d7e",
          500: "#e54166",
          600: "#e43a61",
          700: "#e22853",
          800: "#d71d49",
          900: "#c51b43",
        },
        bluepurple: "#35317e",
        pinkmimi: "#FEDFE7",
        lavender: "#FFF0F3",
        magentahaze: "#A34B8A",
        magentaquinacridone: "#A02760",
        telemagenta: "#C7366D",
        majorelleblue: "#5C58DB",
        violetblue: "#4643A6",
        slateblue: "#6C67F8",
        apricot: "#fee1d7",
        tearose: "#FEC3C2",
        melon: "#FDA29F",
      },
      fontFamily: {
        flex: ["var(--font-roboto-slab)"],
        display: ["var(--font-playfair-display)"],
      },
    },
  },
  plugins: [],
} satisfies Config;
