/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'primary-black': '#000000',
        'dark-brown': '#3e2723',
        'medium-brown': '#5d4037',
        'light-brown': '#8d6e63',
        'cream': '#f5f5f5',
      },
    },
  },
  plugins: [],
}