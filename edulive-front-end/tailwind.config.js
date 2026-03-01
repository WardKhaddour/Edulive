/** @type {import('tailwindcss').Config} */
import tailwindcssAnimated from 'tailwindcss-animated'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  future: {
    hoverOnlyWhenSupported: true,
  },
  theme: {
    extend: {
      fontFamily: {
        nunito: 'Nunito',
      },
      screens: {
        xs: '425px',
      },
      content: {
        check: 'url(/icons/check.svg)',
      },
      colors: {
        primary: '#29272B',
        secondary: '#CCADB2',
        lightGrey: '#FCF6EE',
        lighterGrey: '#FEF4FF',
        lighterGrey1: '#F8EAFF',
        lightYellow: '#F5EADA',
        purple: '#A95B8A',
        darkPurple: '#93818C',
        grey: '#D0CCCC',
        darkGrey: '#6D6772',
        darkGrey1: '#706A77',
        yellow: '#F9B208',
        silver: '#D9D9D9',
      },
    },
  },
  plugins: [
    tailwindcssAnimated,
    ({ addVariant }) => {
      addVariant('child', '& > *')
      addVariant('child-hover', '& > *:hover')
    },
  ],
}
