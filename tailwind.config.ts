import type { Config } from "tailwindcss";

/**
 * PIXEL ESTATE MEDIA — brand tokens sampled from the real logo.
 * - #081830 deep navy → headings, dark sections, footer
 * - #1B5A8A mid blue → secondary buttons, icons, deep accents
 * - #58B8D8 sky blue → primary accents, CTAs, highlights
 * - #F4F8FB light blue-gray → soft section backgrounds
 * Logo artwork: site/public/logo.png (rendered via components/Logo.tsx).
 */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#F4F8FB", // light blue-gray section background
          100: "#EAF2F9",
          200: "#D3E6F3",
          300: "#A9D1E8",
          400: "#58B8D8", // sky blue accent — CTAs, highlights
          500: "#3FA9CF",
          600: "#1B5A8A", // mid blue — buttons, icons
          700: "#154A73",
          800: "#0E3355",
          900: "#081830", // deep navy — headings, dark sections
          950: "#040D1C",
        },
        ink: "#081830",
        mist: "#F4F8FB",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
