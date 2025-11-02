/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#e9fbff',
          100: '#c8f4ff',
          200: '#a3eaff',
          300: '#72dcff',
          400: '#39c6ff',
          500: '#10a7ef',
          600: '#0e84c7',
          700: '#0e699f',
          800: '#0f557f',
          900: '#0f4769'
        }
      },
      boxShadow: {
        glass: '0 8px 40px rgba(16, 167, 239, 0.25)'
      },
      backdropBlur: {
        xs: '2px'
      }
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
