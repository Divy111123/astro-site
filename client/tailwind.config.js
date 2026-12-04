/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        astro: {
          darkest: '#030b08',
          dark: '#061a13',
          card: '#0a271d',
          cardHover: '#0e3428',
          border: '#1b4d3c',
          borderGold: 'rgba(230, 200, 117, 0.35)',
          gold: '#e6c875',
          goldLight: '#fef0b8',
          goldDark: '#b89437',
          goldBurnished: '#c99e32',
          cream: '#faf7ef',
          creamMuted: '#d3ccb8',
          tamilRed: '#9e2a2b',
        }
      },
      fontFamily: {
        serif: ['Cinzel', 'Georgia', 'serif'],
        sans: ['Plus Jakarta Sans', 'Noto Sans Tamil', 'sans-serif'],
        tamil: ['Noto Sans Tamil', 'Mukta Malar', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 25px -5px rgba(230, 200, 117, 0.35)',
        'gold-glow-lg': '0 0 45px -5px rgba(230, 200, 117, 0.5)',
        'emerald-glow': '0 0 35px -5px rgba(27, 77, 60, 0.6)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-very-slow': 'spin 40s linear infinite',
        'shimmer': 'shimmer 2.5s infinite linear',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        }
      }
    },
  },
  plugins: [],
}
