/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FFB703', // yellow typical for Kangmas based on images
        'primary-hover': '#e4a000',
        dark: '#2f2f2f', // typical dark grey background used in service grid
        'dark-lighter': '#404040',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
