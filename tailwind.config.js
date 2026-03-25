/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        barbie: {
          50: '#fff2f8',
          100: '#ffddee',
          200: '#ffc2e1',
          300: '#ffa0d0',
          400: '#ff6fb9',
          500: '#ff3ea1',
          600: '#e61b87',
          700: '#bf106d',
        },
        blush: {
          100: '#fff7f8',
          200: '#ffeef2',
          300: '#ffdfe8',
          400: '#ffc8d8',
        },
        sparkle: {
          300: '#ffd27d',
          400: '#ffbd59',
          500: '#f5a524',
        },
      },
    },
  },
  plugins: [],
}
