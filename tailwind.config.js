/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gallery: {
          50: '#FFFFFF',
          100: '#F8F9FA',
          200: '#F1F3F5',
          300: '#E9ECEF',
          400: '#CED4DA',
          500: '#ADB5BD',
          800: '#343A40',
          900: '#212529',
          950: '#0F172A',
        },
        saffron: {
          500: '#E63946',
          600: '#DC2626',
          700: '#B91C1C',
        },
        amberGold: {
          500: '#D97706',
          600: '#B45309',
        },
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Playfair Display', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'Plus Jakarta Sans', 'Inter', 'sans-serif'],
        mono: ['var(--font-mono)', 'JetBrains Mono', 'monospace'],
      },
      transitionTimingFunction: {
        gallery: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      aspectRatio: {
        '21/9': '21 / 9',
        '16/9': '16 / 9',
        '4/3': '4 / 3',
      },
      keyframes: {
        'slow-pan': {
          '0%': { transform: 'scale(1) translate(0%, 0%)' },
          '50%': { transform: 'scale(1.05) translate(-0.5%, -0.5%)' },
          '100%': { transform: 'scale(1) translate(0%, 0%)' },
        },
      },
      animation: {
        'slow-pan': 'slow-pan 30s ease-in-out infinite alternate',
      },
    },
  },
  plugins: [],
};
