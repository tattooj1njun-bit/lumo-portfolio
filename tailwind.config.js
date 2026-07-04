/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        lumo: {
          ivory: '#F7F2EA',
          paper: '#FFFDF8',
          fog: '#ECE7DE',
          stone: '#BDB4A8',
          gold: '#C5A66A',
          goldSoft: '#E8D8B6',
          sage: '#A8B49F',
          graphite: '#2E2D2A',
          ink: '#1E1D1A',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Microsoft YaHei',
          'sans-serif',
        ],
      },
      boxShadow: {
        soft: '0 24px 70px rgba(46, 45, 42, 0.08)',
        lift: '0 18px 45px rgba(46, 45, 42, 0.12)',
        line: 'inset 0 0 0 1px rgba(46, 45, 42, 0.08)',
      },
      backgroundImage: {
        grain:
          'radial-gradient(circle at 20% 20%, rgba(197, 166, 106, 0.18), transparent 28rem), radial-gradient(circle at 84% 8%, rgba(168, 180, 159, 0.22), transparent 26rem), linear-gradient(135deg, #FFFDF8 0%, #F7F2EA 48%, #ECE7DE 100%)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glow: {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '0.88' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 760ms ease both',
        glow: 'glow 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
