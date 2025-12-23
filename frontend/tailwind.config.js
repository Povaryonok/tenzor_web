/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#f97316",
        "primary-foreground": "#0f172a",

	secondary: "#1d4ed8",
        "secondary-foreground": "#f9fafb",
      },
    },
  },
  plugins: [],
};
