/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#6C5CE7",
        accent: "#00A3FF",
      },
      backgroundImage: {
        "blob":
          "radial-gradient(circle at 10% 20%, rgba(108,92,231,0.12), transparent 15%), radial-gradient(circle at 90% 80%, rgba(0,163,255,0.08), transparent 20%)",
      },
    },
  },
  plugins: [],
};
