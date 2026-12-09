/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        velvet: { 950: "#2a0610", 900: "#3d0a17", 800: "#5c1024", 700: "#7d1630", 600: "#9c1f3c", 500: "#b82b4a" },
        blush: { 100: "#fde7ee", 200: "#fad0dc", 300: "#f6b3c6", 400: "#ee8da9" },
        cream: "#fbf3ea",
        ink: "#1c1a4a",
        gold: "#e8c27a",
      },
      fontFamily: {
        display: ['"Playfair Display"', '"Noto Serif Thai"', "Georgia", "serif"],
        script: ['"Pinyon Script"', "cursive"],
        sans: ['"DM Sans"', '"Noto Sans Thai"', "system-ui", "sans-serif"],
      },
      keyframes: {
        pulseRing: { "0%": { transform: "scale(1)", opacity: ".7" }, "100%": { transform: "scale(2.2)", opacity: "0" } },
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-6px)" } },
      },
      animation: { pulseRing: "pulseRing 2s ease-out infinite", floaty: "floaty 4s ease-in-out infinite" },
    },
  },
  plugins: [],
};
