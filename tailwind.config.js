/** @type {import('tailwindcss').Config} */
// PriFab design tokens. Colours are derived from the PriFab logo:
// wordmark cyan (#05ADC9) and the mint-to-green "PF" mark (#81CFC1 -> #49BF93).
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    container: { center: true },
    screens: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1440px',
    },
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0F1E24',
          900: '#0F1E24',
          800: '#182B32',
          700: '#253A42',
          600: '#3C5059',
          500: '#566B74',
          400: '#7A8D94',
          300: '#A9B6BB',
        },
        paper: {
          DEFAULT: '#F6F5F1',
          dark: '#EDEBE4',
        },
        line: {
          DEFAULT: '#E2E0D8',
          dark: '#2A3E46',
        },
        brand: {
          50: '#EAF8FB',
          100: '#CDEFF5',
          200: '#9EDFEB',
          300: '#5FCADD',
          400: '#22B9D2',
          500: '#05ADC9',
          600: '#0792AA',
          700: '#0A7488',
          800: '#0D5B6A',
          900: '#0E4651',
        },
        leaf: {
          100: '#DDF3EA',
          300: '#81CFC1',
          500: '#49BF93',
          700: '#2C8A66',
        },
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Newsreader', 'Georgia', '"Times New Roman"', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(2.5rem, 4vw + 1rem, 4.5rem)', { lineHeight: '1.02', letterSpacing: '-0.025em' }],
        'display-lg': ['clamp(2.25rem, 3.2vw + 1rem, 3.75rem)', { lineHeight: '1.06', letterSpacing: '-0.02em' }],
        'display-md': ['clamp(1.75rem, 1.8vw + 1rem, 2.625rem)', { lineHeight: '1.12', letterSpacing: '-0.015em' }],
        'display-sm': ['clamp(1.375rem, 0.8vw + 1rem, 1.75rem)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
      },
      maxWidth: {
        shell: '80rem',
        prose: '42rem',
        measure: '36rem',
      },
      spacing: {
        section: 'clamp(4.5rem, 8vw, 8rem)',
      },
      transitionTimingFunction: {
        calm: 'cubic-bezier(0.2, 0.7, 0.2, 1)',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        rise: 'rise 600ms cubic-bezier(0.2, 0.7, 0.2, 1) both',
      },
    },
  },
  plugins: [],
};
