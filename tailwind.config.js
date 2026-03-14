/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        'opti-blue': {
          DEFAULT: '#003A70', // Azul oscuro del header
          light: '#0056a4',
          dark: '#002147',
        },
        'opti-teal': '#00C7B1',   // Verde/Turquesa de acento
        'opti-gray': '#64748b',   // Texto secundario
        'opti-bg': '#f8fafc',     // Fondo grisáceo muy tenue
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #003A70 0%, #0056a4 100%)',
      }
    },
  },
  plugins: [],
}