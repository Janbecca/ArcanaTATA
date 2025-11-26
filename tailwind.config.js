/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'tarot-gold': '#D4AF37',
        'tarot-purple': '#6B46C1',
        'tarot-dark': '#0F0F1E',
        'tarot-blue': '#1E3A8A',
      },
      backgroundImage: {
        'gradient-mystic': 'linear-gradient(135deg, #0F0F1E 0%, #1E3A8A 50%, #6B46C1 100%)',
      },
      boxShadow: {
        'mystic': '0 0 20px rgba(212, 175, 55, 0.3), 0 0 40px rgba(107, 70, 193, 0.2)',
        'mystic-glow': '0 0 30px rgba(212, 175, 55, 0.5)',
      },
    },
  },
  plugins: [],
}

