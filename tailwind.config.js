/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'tattoo-dark': '#0a0a0a',
        'tattoo-gray': '#1a1a1a',
        'tattoo-light-gray': '#2a2a2a',
        'tattoo-gold': '#d4af37',
        'tattoo-red': '#c41e3a',
      },
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'body': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

