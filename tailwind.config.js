/**  @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        beige: {
          50: '#fef7f0',
          100: '#f5e6d3',
          200: '#e7d2b8',
        },
        brown: {
          50: '#fdf8f6',
          100: '#f2e8e5',
          200: '#eaddd7',
          400: '#a0522d',
          500: '#a0522d',
          600: '#8b4513',
          700: '#654321',
          800: '#5d4037',
          900: '#3e2723',
        }
      }
    },
  },
  plugins: [],
};
 