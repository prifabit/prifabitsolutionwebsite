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
          DEFAULT: '#F4F6F7',
          dark: '#E9EDEF',
        },
        line: {
          DEFAULT: '#E1E6E8',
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
          700: '#21704F',
        },
      },
      fontFamily: {
        sans: ['"IBM Plex Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        // Headings use the same family as body text, set in semibold.
        display: ['"IBM Plex Sans"', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        // Used only inside illustrative mock-ups; the system monospace font is enough.
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(2.25rem, 2.4vw + 1.25rem, 3.5rem)', { lineHeight: '1.08', letterSpacing: '-0.022em', fontWeight: '600' }],
        'display-lg': ['clamp(2rem, 1.8vw + 1.25rem, 3rem)', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '600' }],
        'display-md': ['clamp(1.625rem, 1.1vw + 1.125rem, 2.25rem)', { lineHeight: '1.15', letterSpacing: '-0.016em', fontWeight: '600' }],
        'display-sm': ['clamp(1.25rem, 0.5vw + 1rem, 1.5rem)', { lineHeight: '1.25', letterSpacing: '-0.01em', fontWeight: '600' }],
      },
      maxWidth: {
        shell: '80rem',
        prose: '42rem',
        measure: '36rem',
      },
      spacing: {
        section: 'clamp(4rem, 7vw, 7rem)',
      },
      boxShadow: {
        // The only shadow in the system: raised panels on tinted backgrounds.
        panel: '0 1px 2px rgba(15, 30, 36, 0.06), 0 12px 32px -16px rgba(15, 30, 36, 0.28)',
        // Hover elevation for cards (visual redesign, December 2026).
        lift: '0 2px 4px rgba(15, 30, 36, 0.06), 0 24px 48px -20px rgba(15, 30, 36, 0.35)',
      },
      borderRadius: {
        DEFAULT: '4px',
        card: '10px',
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
