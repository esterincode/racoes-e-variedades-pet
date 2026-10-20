/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fefce8',  // Amarelo muito claro (fundo de abas, etc)
          100: '#fef9c3', // Amarelo claro
          200: '#fef08a',
          500: '#eab308', // Amarelo principal / botões
          600: '#ca8a04', // Amarelo escuro / hover
          700: '#a16207',
          800: '#854d0e',
          900: '#713f12', // Amarelo escuro / fundo do menu lateral
        }
      }
    },
  },
  plugins: [],
}