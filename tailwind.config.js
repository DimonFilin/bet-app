/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./screens/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      
      screens: {
        '2xs': '320px',
        'xs': '375px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
        '3xl': '1920px',
        '4xl': '2560px',
      },
      colors: {
        theme: {
          primary: '#FFFFFF',
          secondary: '#0166FE',
          accent: '#191B28',
          base: '#090C0C',
          muted: '#00254F',
          muted2: '#484848',
          subtle: '#959595',
          win: 'rgba(254, 168, 0, 1)',
          lose: 'rgba(254, 0, 0, 1)',
          active: 'rgba(18, 204, 70, 1)',
          danger: 'rgba(254, 168, 0, 1)',
          calculatorbutton: 'rgba(102, 108, 124, 1)',
        },
      },
      fontSize: {
        '2xs': ['10px', { lineHeight: '1.2' }],
        'xs': ['12px', { lineHeight: '1.2' }],
        'sm': ['14px', { lineHeight: '1.2' }],
        'base': ['16px', { lineHeight: '1.2' }],
        'lg': ['18px', { lineHeight: '1.2' }],
        'xl': ['20px', { lineHeight: '1.2' }],
        '2xl': ['24px', { lineHeight: '1.2' }],
        '3xl': ['30px', { lineHeight: '1.2' }],
        '4xl': ['38px', { lineHeight: '1.2' }],
        '5xl': ['48px', { lineHeight: '1.2' }],
        '6xl': ['56px', { lineHeight: '1.2' }],
        '7xl': ['64px', { lineHeight: '1.2' }],
        '8xl': ['72px', { lineHeight: '1.2' }],
        '9xl': ['80px', { lineHeight: '1.2' }],
      },
    },
  },
  plugins: []
}

