/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Orbitron', 'monospace'],
      },
      colors: {
        dark: {
          900: '#080808',
          800: '#0f0f0f',
          700: '#161616',
          600: '#1e1e1e',
          500: '#2a2a2a',
        },
        accent: {
          green: '#39ff14',
          lime: '#a3e635',
          pink: '#ff2d78',
          purple: '#c026d3',
          violet: '#7c3aed',
        },
      },
      backgroundImage: {
        'profile-gradient': 'linear-gradient(135deg, #4f46e5, #7c3aed, #9333ea)',
        'weather-gradient': 'linear-gradient(135deg, #ff2d78, #c026d3)',
        'timer-gradient': 'linear-gradient(135deg, #1e1e1e, #2a2a2a)',
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'pulse-slow': 'pulse 3s infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        'glow-green': '0 0 20px rgba(57, 255, 20, 0.3)',
        'glow-pink': '0 0 20px rgba(255, 45, 120, 0.4)',
        'glow-purple': '0 0 20px rgba(192, 38, 211, 0.4)',
        'card': '0 4px 24px rgba(0,0,0,0.5)',
        'card-hover': '0 8px 40px rgba(0,0,0,0.7)',
      },
    },
  },
  plugins: [],
}
