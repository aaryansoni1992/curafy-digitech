/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",
    "./assets/js/**/*.js"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        curafy: {
          canvas: '#FFFFFF',
          surface: '#F8FAFC',
          elevated: '#F1F5F9',
          card: '#FFFFFF',
          border: '#E2E8F0',
          blue: '#2563EB',
          royal: '#1D4ED8',
          navy: '#0F172A',
          accent: '#3B82F6',
          sky: '#0284C7',
          cyan: '#06B6D4',
          slate: '#475569',
          text: '#0F172A'
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        heading: ['"Space Grotesk"', 'sans-serif']
      }
    }
  },
  plugins: []
}
