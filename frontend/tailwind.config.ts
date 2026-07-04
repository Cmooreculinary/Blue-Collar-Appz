import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        orange: '#EC5B13',
        obsidian: '#0D0D0D',
        s1: '#141414',
        s2: '#1E1E1E',
        s3: '#2A2A2A',
        cream: '#F5F5F5',
        muted: '#A1A1A1',
        border: '#2A2A2A',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        body: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        widest: '0.2em',
        label: '0.12em',
      },
      borderRadius: {
        sm: '4px',
        DEFAULT: '6px',
        md: '6px',
        lg: '8px',
        xl: '8px',
      },
      animation: {
        'pulse-amber': 'pulse-amber 2.4s ease-in-out infinite',
        ignite: 'ignite 1s cubic-bezier(0.22,1,0.36,1) forwards',
        'fade-up': 'fade-up 0.6s ease-out forwards',
        'flare': 'flare 0.9s ease-out forwards',
      },
      keyframes: {
        'pulse-amber': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.4', transform: 'scale(0.92)' },
        },
        ignite: {
          '0%': { opacity: '0', transform: 'scale(0.75)' },
          '60%': { opacity: '1', transform: 'scale(1.04)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        flare: {
          '0%': { opacity: '0', transform: 'scale(0.3)' },
          '40%': { opacity: '1' },
          '100%': { opacity: '0', transform: 'scale(2.5)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
