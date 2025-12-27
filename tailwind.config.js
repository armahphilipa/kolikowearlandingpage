/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        koliko: {
          black: '#000000',
          white: '#FFFFFF',
          gold: '#D4AF37',
          gray: '#F5F5F5',
          darkgray: '#1A1A1A',
          surface: {
            50: '#121212',
            100: '#1E1E1E',
            200: '#232323',
            300: '#252525',
            400: '#272727',
            500: '#2C2C2C',
            600: '#2E2E2E',
            700: '#333333',
            800: '#363636',
            900: '#383838',
          }
        }
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        }
      }
    }
  },
  plugins: [],
}