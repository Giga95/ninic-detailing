/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#050508', // Darker, richer background
        foreground: '#FAF8F5',
        primary: '#0D0D12',
        accent: '#C9A84C', // Champagne Gold
        slate: '#A1A1AA', // Zinc 400 - Readable!
      },
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
        drama: ['Playfair Display', 'serif'],
        mono: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
