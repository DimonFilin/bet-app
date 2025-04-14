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
          subtle: '#959595'
        },
      },
    },
  },
  plugins: []
}

