/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#12172B',       // sidebar / deep navy
        surface: '#F5F6FA',   // page background
        card: '#FFFFFF',
        accent: '#F5A623',    // gold - nods to compensation/payroll
        'accent-dark': '#D68C0F',
        line: '#E4E6EE',
        muted: '#7A8099',
      },
      fontFamily: {
        display: ['"Manrope"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(18, 23, 43, 0.04), 0 8px 24px rgba(18, 23, 43, 0.06)',
      },
    },
  },
  plugins: [],
}
