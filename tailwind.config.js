/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm tone color palette
        primary: {
          50: '#FFF5E6',
          100: '#FFE5CC',
          200: '#FFD1A3',
          300: '#FFB84D',
          400: '#FF8556',
          500: '#FF6B5A',
          600: '#E67E5F',
          700: '#D35400',
          800: '#B8440E',
          900: '#9A3400',
        },
        neutral: {
          50: '#FFFBF5',
          100: '#F5E6D3',
          200: '#E8D5C0',
          300: '#D4C4B0',
          400: '#B8A896',
          500: '#9A8A7A',
          600: '#7A6B5C',
          700: '#5C4A3A',
          800: '#3D2E1F',
          900: '#2A1F15',
        },
        accent: {
          50: '#FFF4E6',
          100: '#FFE5CC',
          200: '#FFD1A3',
          300: '#FFB84D',
          400: '#E67E5F',
          500: '#D35400',
          600: '#B8440E',
          700: '#9A3400',
        },
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
    },
  },
  plugins: [],
}
