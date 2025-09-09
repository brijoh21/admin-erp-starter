'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

type FontType = 'red-hat' | 'outfit' | 'author' | 'work-sans' | 'roundo' | 'khand' | 'jetbrains-mono'

interface FontContextType {
  currentFont: FontType
  setFont: (font: FontType) => void
  fontClass: string
}

const FontContext = createContext<FontContextType | undefined>(undefined)

export function FontProvider({ children }: { children: React.ReactNode }) {
  const [currentFont, setCurrentFont] = useState<FontType>('red-hat')

  // Load saved font preference from localStorage on mount
  useEffect(() => {
    const savedFont = localStorage.getItem('preferred-font') as FontType
    const validFonts: FontType[] = ['red-hat', 'outfit', 'author', 'work-sans', 'roundo', 'khand', 'jetbrains-mono']
    if (savedFont && validFonts.includes(savedFont)) {
      setCurrentFont(savedFont)
    }
  }, [])

  // Update body class and save to localStorage when font changes
  useEffect(() => {
    const body = document.body
    const root = document.documentElement
    
    // Remove previous font classes
    body.classList.remove('font-red-hat', 'font-outfit', 'font-author', 'font-work-sans', 'font-roundo', 'font-khand', 'font-jetbrains-mono')
    
    // Add current font class
    body.classList.add(`font-${currentFont}`)
    
    // Also set CSS custom property for more reliable font switching
    const fontMap = {
      'red-hat': 'var(--font-red-hat)',
      'outfit': 'var(--font-outfit)',
      'author': 'var(--font-author)',
      'work-sans': 'var(--font-work-sans)',
      'roundo': 'var(--font-roundo)',
      'khand': 'var(--font-khand)',
      'jetbrains-mono': 'var(--font-jetbrains-mono)'
    }
    
    root.style.setProperty('--current-font', fontMap[currentFont])
    body.style.fontFamily = `${fontMap[currentFont]}, system-ui, sans-serif`
    
    // Save to localStorage
    localStorage.setItem('preferred-font', currentFont)
  }, [currentFont])

  const setFont = (font: FontType) => {
    setCurrentFont(font)
  }

  const fontClass = `font-${currentFont}`

  return (
    <FontContext.Provider value={{ currentFont, setFont, fontClass }}>
      {children}
    </FontContext.Provider>
  )
}

export function useFont() {
  const context = useContext(FontContext)
  if (context === undefined) {
    throw new Error('useFont must be used within a FontProvider')
  }
  return context
}

export default FontContext
