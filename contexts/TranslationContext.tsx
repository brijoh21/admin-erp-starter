'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { supabase } from '@/lib/supabase'

interface Translation {
  language_code: string
  translation_key: string
  translation_value: string
  context: string
  description: string
}

interface Language {
  id: string
  code: string
  name: string
  native_name: string
  is_active: boolean
  is_default: boolean
}

interface TranslationContextType {
  currentLanguage: string
  setCurrentLanguage: (language: string) => void
  languages: Language[]
  translations: Record<string, string>
  t: (key: string, fallback?: string) => string
  isLoading: boolean
  refreshTranslations: () => Promise<void>
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined)

interface TranslationProviderProps {
  children: ReactNode
}

export function TranslationProvider({ children }: TranslationProviderProps) {
  const [currentLanguage, setCurrentLanguage] = useState('en')
  const [languages, setLanguages] = useState<Language[]>([])
  const [translations, setTranslations] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(true)

  const fetchLanguages = async () => {
    try {
      const { data, error } = await supabase
        .from('languages')
        .select('*')
        .eq('is_active', true)
        .order('is_default', { ascending: false })

      if (error) throw error

      setLanguages(data || [])
      
      // Set current language to default if not set
      if (data && data.length > 0 && !currentLanguage) {
        const defaultLang = data.find(lang => lang.is_default)
        if (defaultLang) {
          setCurrentLanguage(defaultLang.code)
        }
      }
    } catch (error) {
      console.error('Error fetching languages:', error)
    }
  }

  const fetchTranslations = async (languageCode: string) => {
    try {
      const { data, error } = await supabase
        .from('translations')
        .select('*')
        .eq('language_code', languageCode)

      if (error) throw error

      // Convert array to key-value object for faster lookup
      const translationMap: Record<string, string> = {}
      data?.forEach(translation => {
        translationMap[translation.translation_key] = translation.translation_value
      })

      setTranslations(translationMap)
    } catch (error) {
      console.error('Error fetching translations:', error)
    }
  }

  const refreshTranslations = async () => {
    await fetchLanguages()
    await fetchTranslations(currentLanguage)
  }

  const t = (key: string, fallback?: string): string => {
    return translations[key] || fallback || key
  }

  useEffect(() => {
    const initializeTranslations = async () => {
      setIsLoading(true)
      await fetchLanguages()
      await fetchTranslations(currentLanguage)
      setIsLoading(false)
    }

    initializeTranslations()
  }, [])

  useEffect(() => {
    if (currentLanguage) {
      fetchTranslations(currentLanguage)
    }
  }, [currentLanguage])

  const value: TranslationContextType = {
    currentLanguage,
    setCurrentLanguage,
    languages,
    translations,
    t,
    isLoading,
    refreshTranslations
  }

  return (
    <TranslationContext.Provider value={value}>
      {children}
    </TranslationContext.Provider>
  )
}

export function useTranslation() {
  const context = useContext(TranslationContext)
  if (context === undefined) {
    throw new Error('useTranslation must be used within a TranslationProvider')
  }
  return context
}

// Helper hook for getting translated text with fallback
export function useT() {
  const { t } = useTranslation()
  return t
}
