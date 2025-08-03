/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        dark: {
          50: '#f6f7f9',
          100: '#eceef2',
          200: '#d5dae3',
          300: '#b3bccf',
          400: '#8896b5',
          500: '#6677a1',
          600: '#4d5b85',
          700: '#3e496d',
          800: '#363f5c',
          900: '#21253a',
          950: '#1a1d2d'
        }
      }
    },
  },
  plugins: [],
};