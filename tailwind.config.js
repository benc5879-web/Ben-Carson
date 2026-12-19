/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],

  theme: {
    extend: {
      colors: { navy: "#000099", orange: "#FF9900", paper: "#F7F7F5", ink: "#171717" },
      // Poppins for headings and buttons, Futura for body text (Jost is the free look-alike used where Futura isn't installed).
      fontFamily: {
        display: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["Futura", "Futura PT", "Jost", "Century Gothic", "ui-sans-serif", "sans-serif"],
      },
      keyframes: { fadeout: { to: { opacity: "0", visibility: "hidden" } } },
    },
  },
  plugins: [],
};
