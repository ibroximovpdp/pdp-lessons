/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bank: {
          blue: '#1e40af',
          'blue-light': '#3b82f6',
          'blue-pale': '#dbeafe',
          green: '#059669',
          'green-light': '#10b981',
          'green-pale': '#d1fae5',
          red: '#dc2626',
          'red-light': '#ef4444',
          'red-pale': '#fee2e2',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
