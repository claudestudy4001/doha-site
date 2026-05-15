import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#FAF5FF',
          100: '#F3E8FF',
          200: '#E9D5FF',
          300: '#D8B4FE',
          400: '#C084FC',
          500: '#A855F7',
          600: '#9333EA',
          700: '#7E22CE',
          800: '#6B21A8',
          900: '#581C87',
        },
        secondary: {
          50: '#FEF2F2',
          100: '#FEE2E2',
          200: '#FECACA',
          300: '#FCA5A5',
          400: '#FB7185',
          500: '#F43F5E',
          600: '#E11D48',
          700: '#BE185D',
          800: '#9D174D',
          900: '#831843',
        },
        accent: {
          50: '#F0FDF4',
          100: '#DCFCE7',
          200: '#BBFBEE',
          300: '#99F6E4',
          400: '#34D399',
          500: '#10B981',
          600: '#059669',
          700: '#047857',
          800: '#065F46',
          900: '#064E3B',
        },
      },
      fontFamily: {
        sans: [
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
          '"Apple Color Emoji"',
          '"Segoe UI Emoji"',
        ],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'spin-slow': 'spin 20s linear infinite',
        'warm-glow': 'warmGlow 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        glowPulse: {
          '0%, 100%': {
            boxShadow: '0 0 20px 4px rgba(192, 132, 252, 0.4)',
          },
          '50%': {
            boxShadow: '0 0 35px 8px rgba(192, 132, 252, 0.7)',
          },
        },
        warmGlow: {
          '0%, 100%': {
            boxShadow: '0 0 20px 4px rgba(251, 191, 36, 0.3)',
          },
          '50%': {
            boxShadow: '0 0 35px 8px rgba(251, 191, 36, 0.6)',
          },
        },
      },
      backdropBlur: {
        md: '12px',
      },
    },
  },
  plugins: [],
}

export default config
