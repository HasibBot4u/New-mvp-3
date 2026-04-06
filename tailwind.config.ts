import type { Config } from 'tailwindcss';

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Hind Siliguri', 'sans-serif'],
        bangla: ['Hind Siliguri', 'sans-serif'],
      },
      colors: {
        /* 
          EXACT original site colors — derived from source code:
          Primary CTA: blue-500 = #3b82f6
          CTA hover: green-500 = #22c55e  
          Badge bg: purple-100 = #f3e8ff
          Badge text: purple-700 = #7e22ce
          Offset shadow: indigo-500 = #6366f1
          These are standard Tailwind colors — no custom tokens needed.
        */
        primary: {
          DEFAULT: '#1A237E',
          light: '#283593',
        },
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          md: '2.5rem',
          xl: '0',
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
