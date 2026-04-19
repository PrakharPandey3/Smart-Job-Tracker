/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      colors: {
        bg: {
          primary: '#07070f',
          secondary: '#0d0d1a',
          card: '#111122',
          elevated: '#161628',
          border: '#1e1e35',
        },
        accent: {
          purple: '#7c3aed',
          violet: '#8b5cf6',
          light: '#a78bfa',
          glow: 'rgba(124,58,237,0.15)',
        },
        status: {
          applied: '#3b82f6',
          interviewing: '#f59e0b',
          offer: '#10b981',
          rejected: '#ef4444',
          bookmarked: '#ec4899',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'card-shine': 'linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0) 60%)',
      },
      boxShadow: {
        'card': '0 4px 24px rgba(0,0,0,0.4)',
        'glow': '0 0 30px rgba(124,58,237,0.2)',
        'glow-sm': '0 0 12px rgba(124,58,237,0.3)',
      },
    },
  },
  plugins: [],
}
