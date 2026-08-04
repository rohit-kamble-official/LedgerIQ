/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        bg: '#F8FAFC',
        surface: '#FFFFFF',
        primary: '#2563EB',
        secondary: '#7C3AED',
        success: '#16A34A',
        warning: '#F59E0B',
        danger: '#DC2626',
        ink: { 900: '#0F172A', 600: '#475569', 400: '#94A3B8' },
      },
      boxShadow: {
        card: '0 1px 2px rgba(15,23,42,0.04)',
        cardHover: '0 8px 24px rgba(15,23,42,0.08)',
      },
      borderRadius: { xl2: '1.1rem' },
    },
  },
  plugins: [],
};
