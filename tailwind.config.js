/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#071A35', 800: '#0B2447', 700: '#12315C' },
        ice: '#EAF3FC',
        brand: { DEFAULT: '#1677FF', dark: '#0F5FD6' },
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', 'sans-serif'],
        display: ['Montserrat', 'Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 8px 30px rgba(7,26,53,0.08)',
        lift: '0 18px 50px rgba(7,26,53,0.16)',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        fadeUp: { from: { opacity: 0, transform: 'translateY(24px)' }, to: { opacity: 1, transform: 'none' } },
      },
      animation: { float: 'float 6s ease-in-out infinite', fadeUp: 'fadeUp .8s ease both' },
    },
  },
  plugins: [],
}
