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
        theme: {
          primary: '#FFFFFF',
          secondary: '#0166FE',
          accent: '#191B28',
          base: '#090C0C',
          muted: '#00254F',
          subtle: '#959595',
          win: 'rgba(254, 168, 0, 1)',
          lose: 'rgba(254, 0, 0, 1)',
          active: 'rgba(18, 204, 70, 1)',
          danger: 'rgba(254, 168, 0, 1)',
        },
      },
    },
  },
  plugins: []
}

