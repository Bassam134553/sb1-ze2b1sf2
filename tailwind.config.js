/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-dark': '#000000',
        'primary-light': '#ffffff',
        'accent-red': '#9e2b25',
        'accent-gold': '#d4af37',
        'wood-brown': '#8b5a2b',
      },
      fontFamily: {
        'heading': ['Playfair Display', 'serif'],
        'body': ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'hero-pattern': "url('data:image/svg+xml,%3Csvg width=\"6\" height=\"6\" viewBox=\"0 0 6 6\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"%23ffffff\" fill-opacity=\"0.05\" fill-rule=\"evenodd\"%3E%3Cpath d=\"M5 0h1L0 5v1H5z\"/%3E%3Cpath d=\"M6 5v1H5z\"/%3E%3C/g%3E%3C/svg%3E')",
      },
    },
  },
  plugins: [],
}