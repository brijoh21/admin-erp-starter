import localFont from 'next/font/local'

// Red Hat Display Variable Font
export const redHatDisplay = localFont({
  src: '../app/fonts/RedHatDisplay-Variable.ttf',
  variable: '--font-red-hat-display',
  display: 'swap',
  preload: true,
  fallback: [
    'system-ui',
    '-apple-system',
    'BlinkMacSystemFont',
    'Segoe UI',
    'Roboto',
    'Helvetica Neue',
    'Arial',
    'sans-serif',
  ],
})

// CSS variables for Tailwind
export const fontVariables = redHatDisplay.variable
