/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    borderRadius: {
      none: '0',
      DEFAULT: '0',
      full: '9999px',
    },
    extend: {
      colors: {
        navy: { DEFAULT: '#16203F', 2: '#2C3760', 3: '#5A6488' },
        berry: { DEFAULT: '#A31A5B', dark: '#7E1246', soft: '#F27BB0', blush: '#F7E6EE' },
        mist: '#F2F3F7',
        line: '#D8DAE3',
        muted: '#4B526B',
        fog: '#D9DDEA',
      },
      fontFamily: {
        sans: ['"Schibsted Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
