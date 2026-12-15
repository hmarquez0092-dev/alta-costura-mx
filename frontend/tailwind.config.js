/** @type {import('tailwindcss').Config} */
module.exports = {
  blocklist: ["overline"],
  darkMode: ["class"],
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bodoni Moda"', '"Cormorant Garamond"', "serif"],
        serif: ['"Cormorant Garamond"', "serif"],
        sans: ["Manrope", "sans-serif"],
      },
      colors: {
        ink: "#0B0A09",
        ivory: "#F4EFE6",
        champagne: "#D9C7A7",
        stone: "#B8AEA0",
        bone: "#EAE3D6",
      },
      transitionTimingFunction: {
        couture: "cubic-bezier(0.76, 0, 0.24, 1)",
        silk: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
