/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        maker: {
          primary: '#00ADB5',
          accent: '#F59E0B',
          dark: '#111827',
          light: '#ECFDF5'
        }
      },},
  },
  plugins: [],
};
