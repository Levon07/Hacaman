/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#f8f5f2',
        'text-primary': '#5a4634',
        accent: '#d4a373',
        surface: '#f1ebe6',
        success: '#4caf50',
        warning: '#f59e0b',
        error: '#ef4444',
      },
      borderRadius: {
        'app': '1.5rem',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 12px rgba(90, 70, 52, 0.08)',
        'soft-lg': '0 4px 24px rgba(90, 70, 52, 0.12)',
      },
    },
  },
  plugins: [],
};
