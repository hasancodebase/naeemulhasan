/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        navy: {
          950: '#020818',
          900: '#050f2c',
          800: '#0a1f4e',
          700: '#0d2a6e',
        },
        electric: {
          400: '#00d4ff',
          500: '#00b8e6',
          600: '#0099cc',
        },
        amber: {
          400: '#fbbf24',
          500: '#f59e0b',
        }
      },
    },
  },
  plugins: [],
}