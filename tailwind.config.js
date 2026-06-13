/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 20px 45px -22px rgba(56, 189, 248, 0.45)',
      },
    },
  },
  plugins: [],
}

