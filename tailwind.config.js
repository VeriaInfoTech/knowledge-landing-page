/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        simia: {
          orange: '#E85D04',
          'orange-light': '#F48C06',
          'orange-dark': '#DC2F02',
          bg: '#FAA307',
          cream: '#FFF3E8',
        },
      },
    },
  },
  plugins: [],
}
