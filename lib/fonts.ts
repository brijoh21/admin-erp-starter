import localFont from 'next/font/local'

// Red Hat Display Variable Font
export const redHatDisplay = localFont({
  src: '../app/fonts/RedHatDisplay-Variable.ttf',
  variable: '--font-red-hat',
  weight: '300 900',
  display: 'swap',
})

// Outfit Variable Font
export const outfit = localFont({
  src: '../app/fonts/Outfit-Variable.ttf',
  variable: '--font-outfit',
  weight: '100 900',
  display: 'swap',
})

// Author Variable Font
export const author = localFont({
  src: '../app/fonts/Author-Variable.ttf',
  variable: '--font-author',
  weight: '100 900',
  display: 'swap',
})

// CSS variables for Tailwind
export const fontVariables = `${redHatDisplay.variable} ${outfit.variable} ${author.variable}`
