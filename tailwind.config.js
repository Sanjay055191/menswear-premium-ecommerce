/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          50: '#f7f6f4',
          100: '#eeece7',
          200: '#d8d4cb',
          300: '#b8b1a3',
          400: '#928a79',
          500: '#756d5d',
          600: '#5d5648',
          700: '#494439',
          800: '#2f2c25',
          900: '#1a1813',
          950: '#0f0e0a',
        },
        accent: {
          50: '#fbf6ef',
          100: '#f5e9d6',
          200: '#ead0ad',
          300: '#ddb07e',
          400: '#cf9050',
          500: '#c0762f',
          600: '#a85e23',
          700: '#87471f',
          800: '#6e3a20',
          900: '#5d311e',
          950: '#34180c',
        },
      },
      letterSpacing: {
        widest: '0.2em',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-in': {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-in': 'fade-in 0.6s ease forwards',
        'slide-in': 'slide-in 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
    },
  },
  plugins: [],
};
