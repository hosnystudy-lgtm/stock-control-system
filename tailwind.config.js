/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Cairo', 'sans-serif'],
      },
      colors: {
        background: '#1F2937', // gray-800
        surface: '#374151',    // gray-700
        primary: '#3B82F6',    // blue-500
        secondary: '#10B981',  // emerald-500
        danger: '#EF4444',     // red-500
        'text-primary': '#F9FAFB', // gray-50
        'text-secondary': '#9CA3AF', // gray-400
        'border-color': '#4B5563', // gray-600
      },
    }
  },
  plugins: [],
}
