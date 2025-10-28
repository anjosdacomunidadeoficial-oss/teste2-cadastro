/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: { colors: { accent: '#1fc6d1', panel: '#0e1518' } },
  },
  plugins: [],
}