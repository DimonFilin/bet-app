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
      },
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
      fontSize: {
        '2xs': ['10px', { lineHeight: '1.2' }],
        'xs': ['12px', { lineHeight: '1.2' }],
        'sm': ['14px', { lineHeight: '1.2' }],
        'base': ['16px', { lineHeight: '1.2' }],
        'lg': ['18px', { lineHeight: '1.2' }],
        'xl': ['20px', { lineHeight: '1.2' }],
        '2xl': ['24px', { lineHeight: '1.2' }],
        '3xl': ['30px', { lineHeight: '1.2' }],
      },
      textStyles: {
        'header': 'text-xl font-bold text-white',
        'subheader': 'text-lg font-semibold text-theme-primary',
        'body': 'text-base text-theme-primary',
        'small': 'text-sm text-theme-primary',
        'caption': 'text-xs text-theme-subtle',
        'button': 'text-base font-medium text-white',
        'input': 'text-base text-theme-primary',
        'error': 'text-sm text-red-500',
        'success': 'text-sm text-green-500',
        'link': 'text-sm text-theme-secondary',
        'status': 'text-[10px] md:text-xs lg:text-sm xl:text-base text-theme-primary',
        'match-title': 'text-sm sm:text-lg text-center text-theme-subtle',
        'bet-amount': 'text-[10px] md:text-xs lg:text-sm xl:text-base',
        'time': 'text-sm text-white md:text-base lg:text-lg xl:text-xl',
      }
    },
  },
  plugins: []
}

