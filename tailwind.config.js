/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        board: {
          DEFAULT: '#0B0E11',
          raised: '#12161C',
          line: '#1D232B',
        },
        copper: {
          DEFAULT: '#FFB84D',
          dim: '#B8823A',
        },
        signal: {
          DEFAULT: '#4DD9C4',
          dim: '#2E7A6E',
        },
        ink: {
          DEFAULT: '#E8EAED',
          muted: '#8B95A1',
          faint: '#4B535E',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      backgroundImage: {
        grid: 'linear-gradient(rgba(232,234,237,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(232,234,237,0.035) 1px, transparent 1px)',
      },
      backgroundSize: {
        grid: '40px 40px',
      },
    },
  },
  plugins: [],
};
