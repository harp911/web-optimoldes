/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          900: '#0B1E3F', // Principal
          800: '#0B2E5C', // Medio
          600: '#0B4FA0', // Claro
        },
        cyan: {
          DEFAULT: '#1B9CD9', // Acento
          soft: '#5AB4D2',    // Suave
        },
        gold: {
          DEFAULT: '#F5A623', // Dorado
          hover: '#e0940f',
        },
        ink: '#2B2B2B',       // Texto
        grey: {
          100: '#F4F6F9',     // Gris fondo
          200: '#E4E9F0',     // Gris borde
          500: '#6B7A8F',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      letterSpacing: {
        tightest: '-.03em',
        tight: '-.02em',
        widest: '.14em',
      },
      borderRadius: {
        'custom': '10px',
      }
    },
  },
  plugins: [],
}
