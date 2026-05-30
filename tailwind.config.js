/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand': {
          'primary': '#C9956A',
          'primary-dark': '#A87852',
          'primary-light': '#D9AB80',
          'secondary': '#B5738A',
          'accent': '#E8B4B8',
          'accent-dark': '#C9909A',
          'bg': '#F5EDE8',
          'bg-alt': '#EDE2DC',
          'text': '#2A1F1A',
          'text-muted': '#6B5B52',
        }
      },
      fontFamily: {
        'heading': ['Cormorant Garamond', 'Georgia', 'serif'],
        'body': ['Lora', 'Georgia', 'serif'],
      }
    },
  },
  plugins: [],
}
