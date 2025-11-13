import forms from "@tailwindcss/forms";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        sand: "#F6F1E1",
        earth: "#B68C6A",
        forest: "#3F6B4A",
        moss: "#6F8F5D",
        clay: "#8E5A33",
      },
      fontFamily: {
        display: ["'Playfair Display'", "serif"],
        body: ["'Inter'", "sans-serif"],
      },
      boxShadow: {
        card: "0 20px 45px -20px rgba(63,107,74,0.35)",
      },
      backgroundImage: {
        "grain-texture":
          "radial-gradient(circle at 1px 1px, rgba(0,0,0,0.06) 1px, transparent 0)",
      },
    },
  },
  plugins: [forms],
};
