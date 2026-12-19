import type { Config } from "tailwindcss";

/** Palette and type follow a mainstream national commercial-roofing site: deep blue, red-to-orange CTA, warm sand cards. */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { 900: "#04386B", 800: "#00498C", 700: "#005AA8", 600: "#0070C9", 500: "#1E86DC" },
        flame: { 500: "#D8243C", 400: "#F0892B" },
        sand: { 100: "#F6EFE8", 200: "#EBDDCE", 300: "#DCC8B2" },
        ink: { 950: "#0A1A2B", 900: "#2B2F33", 700: "#454B52" },
        mist: { 50: "#F7F8FA", 100: "#EEF1F5", 200: "#DCE2EA" },
      },
      fontFamily: {
        sans: ["var(--font-body)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        cta: "linear-gradient(100deg,#D8243C 0%,#F0892B 100%)",
        navy: "linear-gradient(115deg,#04386B 0%,#00498C 45%,#0070C9 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
