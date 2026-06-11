/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        up: '#ef4444',
        down: '#10b981',
        flat: '#6b7280',
        primary: '#1e40af',
        dark: '#111827'
      }
    }
  },
  plugins: []
};
