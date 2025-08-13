// tailwind.config.cjs
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ["./src/**/*.{html,js,svelte,ts}"],
  theme: {
    extend: {
      keyframes: {
        pulseGlow: {
          '0%, 100%': { 'box-shadow': '0 0 0 0 rgba(0,0,0,0)' },
          '50%':      { 'box-shadow': '0 0 0 6px rgb(0 0 0 / 0.06)' }
        },
        bump: {
          '0%':   { transform: 'scale(1)' },
          '40%':  { transform: 'scale(1.12)' },
          '100%': { transform: 'scale(1)' }
        }
      },
      animation: {
        pulseGlow: 'pulseGlow 2.2s var(--ease) infinite',
        bump: 'bump .28s var(--ease)'
      }
    }
  },
  plugins: []
};
