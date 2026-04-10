const path = require('path');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    path.join(__dirname, 'app/**/*.{ts,tsx}'),
    path.join(__dirname, 'components/**/*.{ts,tsx}'),
  ],
  theme: {
    extend: {
      colors: {
        bg:        { DEFAULT: '#050505', surface: '#0f1011' },
        fg:        { DEFAULT: '#f7f8f8', muted: '#a0a0a0', dim: '#666666' },
        accent:    { DEFAULT: '#e8c547', hover: '#f5d76e' },
        border:    { DEFAULT: 'rgba(255,255,255,0.06)', hover: 'rgba(255,255,255,0.12)' },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        display: '-0.04em',
        heading: '-0.025em',
        tight:   '-0.015em',
      },
      lineHeight: {
        display: '1.0',
        heading: '1.15',
      },
      spacing: {
        18: '4.5rem',
        22: '5.5rem',
        26: '6.5rem',
        30: '7.5rem',
      },
      borderRadius: {
        card: '10px',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.25, 0.1, 0.25, 1)',
      },
    },
  },
  plugins: [],
};
