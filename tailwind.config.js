/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './project.html', './script.js'],
  theme: {
    extend: {
      colors: {
        background: '#050505',
        foreground: '#FDFBF7',
        accent: '#3b82f6',
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      transitionTimingFunction: {
        'out-strong': 'cubic-bezier(0.3, 0, 0.2, 1)',
        'in-strong': 'cubic-bezier(0.7, 0, 0.84, 0)',
      },
    },
  },
  plugins: [],
};
