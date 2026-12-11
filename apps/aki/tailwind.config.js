/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    '../../packages/ui/src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#050507',
        surface: {
          primary: '#0c0d11',
          secondary: '#15171e',
          card: '#090a0e',
        },
        accent: {
          copper: '#d98a42',
          tan: '#f0b27a',
          rust: '#9c5a21',
          green: '#3ba55d',
        },
        text: {
          primary: '#f8fafc',
          secondary: '#a1a1aa',
          muted: '#52525b',
        },
      },
    },
  },
  plugins: [],
}
