/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Poppins"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      colors: {
        night: '#030712',
        twilight: '#0f172a',
        aurora: '#38bdf8',
      },
      boxShadow: {
        glass: '0 25px 80px -20px rgba(56, 189, 248, 0.45)',
      },
      backgroundImage: {
        'starfield':
          'radial-gradient(circle at 20% 20%, rgba(59,130,246,0.13), transparent 60%), radial-gradient(circle at 80% 0%, rgba(14,165,233,0.18), transparent 55%), radial-gradient(circle at 50% 75%, rgba(56,189,248,0.12), transparent 65%)',
      },
      keyframes: {
        aurora: {
          '0%': { transform: 'translate3d(-10%, -10%, 0) rotate(0deg)' },
          '50%': { transform: 'translate3d(5%, 15%, 0) rotate(2deg)' },
          '100%': { transform: 'translate3d(-10%, -10%, 0) rotate(0deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glow: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '0.75' },
        },
      },
      animation: {
        aurora: 'aurora 18s ease-in-out infinite',
        float: 'float 12s ease-in-out infinite',
        glow: 'glow 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
