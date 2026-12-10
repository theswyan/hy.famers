import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sky: { brand: "#65D0EE" },
        navy: "#14283A",
        teal: { deep: "#103D50" },
        forest: "#22795A",
        leaf: "#65B85C",
        lime: "#8BD16A",
        orange: { brand: "#F07C3A" },
        cream: "#F5F8F4",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "var(--font-deva)", "system-ui", "sans-serif"],
        hindi: ["var(--font-deva)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
