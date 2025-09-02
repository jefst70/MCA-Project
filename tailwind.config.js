// tailwind.config.js
const defaultTheme = require('tailwindcss/defaultTheme');

module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  // tailwind.config.js
theme: {
  extend: {
    animation: {
      'fade-in': 'fadeIn 0.6s ease-out',
      'fade-in-left': 'fadeInLeft 0.6s ease-out',
      'fade-in-slow': 'fadeIn 1.2s ease-out'
    },
    colors: {
      primary: '#726bff',
      secondary: '#f5f9ff',
      accent: '#3c37ff',
    },
    keyframes: {
      fadeIn: {
        '0%': { opacity: 0 },
        '100%': { opacity: 1 }
      },
      fadeInLeft: {
        '0%': { opacity: 0, transform: 'translateX(-20px)' },
        '100%': { opacity: 1, transform: 'translateX(0)' }
      }
    },
    fontFamily: {
      sans: ['Poppins', 'sans-serif'],
    },
  },
},

  plugins: [],
};

