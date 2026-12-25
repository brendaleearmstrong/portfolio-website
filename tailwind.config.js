/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0D1430',
        berry: { DEFAULT: '#8C1D40', light: '#F2A7BF', pale: '#F4D5DF' },
        mist: '#F4F1F0',
        slate: { body: '#2E3348', muted: '#4A4F63', soft: '#6A6F82', line: '#D9D6DE', night: '#C9CDDB', rule: '#2B3458' },
      },
      fontFamily: {
        sans: ['"Schibsted Grotesk"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { site: '1280px' },
    },
  },
  plugins: [],
};
