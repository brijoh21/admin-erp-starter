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

// WorkSans Variable Font
export const workSans = localFont({
  src: '../app/fonts/WorkSans-Variable.ttf',
  variable: '--font-work-sans',
  weight: '100 900',
  display: 'swap',
})

// Roundo Variable Font
export const roundo = localFont({
  src: '../app/fonts/Roundo-Variable.ttf',
  variable: '--font-roundo',
  weight: '100 900',
  display: 'swap',
})

// Khand Variable Font
export const khand = localFont({
  src: '../app/fonts/Khand-Variable.ttf',
  variable: '--font-khand',
  weight: '100 900',
  display: 'swap',
})

// JetBrains Mono Variable Font
export const jetBrainsMono = localFont({
  src: '../app/fonts/JetBrainsMono-Variable.ttf',
  variable: '--font-jetbrains-mono',
  weight: '100 900',
  display: 'swap',
})

// CSS variables for Tailwind
export const fontVariables = `${redHatDisplay.variable} ${outfit.variable} ${author.variable} ${workSans.variable} ${roundo.variable} ${khand.variable} ${jetBrainsMono.variable}`
