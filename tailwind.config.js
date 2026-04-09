/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1a5276',
        secondary: '#2e86c1',
        accent: '#f39c12',
      },
      fontFamily: {
        bengali: ['"Noto Sans Bengali"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
