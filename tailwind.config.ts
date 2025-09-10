import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
        serif: ["var(--font-serif)", "serif"],
      },
      colors: {
        "primary-cream": "hsl(27 56% 92%)", // #f4e9e2
        "primary-dark": "hsl(27 11% 26%)", // #4a3f35
        "primary-brown": "hsl(27 25% 50%)", // #a07d5f
        background: "hsl(27 33% 97%)", // #fcfaf8
        "text-dark": "hsl(0 0% 20%)", // #333333
        "text-light": "hsl(0 0% 40%)", // #666666
        accent: "hsl(30 59% 64%)", // #d4a373
      },
    },
  },
  plugins: [],
} satisfies Config;
