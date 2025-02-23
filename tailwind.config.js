/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./screens/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#67AFD2',
          DEFAULT: '#3B82F6',
          dark: '#2563EB',
        },
        secondary: {
          light: '#7DD3FC',
          DEFAULT: '#60A5FA',
          dark: '#3B82F6',
        },
        accent: {
          light: '#F472B6',
          DEFAULT: '#EC4899',
          dark: '#DB2777',
        },
        background: {
          light: '#F3F4F6',
          DEFAULT: '#E5E7EB',
          dark: '#1F2937',
        },
        
      },
    },
  },
  plugins: [],
}

