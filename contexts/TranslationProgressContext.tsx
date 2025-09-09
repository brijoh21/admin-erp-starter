'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export interface TranslationProgress {
  isTranslating: boolean
  currentLanguage: string
  languageName: string
  totalTranslations: number
  completedTranslations: number
  currentBatch: number
  totalBatches: number
  progress: number // 0-100
  error?: string
}

interface TranslationProgressContextType {
  progress: TranslationProgress
  startTranslation: (languageCode: string, languageName: string, totalTranslations: number) => void
  updateProgress: (completed: number, currentBatch: number) => void
  completeTranslation: () => void
  setError: (error: string) => void
  clearProgress: () => void
}

const defaultProgress: TranslationProgress = {
  isTranslating: false,
  currentLanguage: '',
  languageName: '',
  totalTranslations: 0,
  completedTranslations: 0,
  currentBatch: 0,
  totalBatches: 0,
  progress: 0
}

const TranslationProgressContext = createContext<TranslationProgressContextType | undefined>(undefined)

export function TranslationProgressProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<TranslationProgress>(defaultProgress)

  // Poll for progress updates from API
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null

    if (progress.isTranslating) {
      interval = setInterval(async () => {
        try {
          const response = await fetch('/api/admin/translations/progress', {
            method: 'GET'
          })

          if (response.ok) {
            const progressData = await response.json()
            
            if (progressData.isTranslating) {
              setProgress(prev => ({
                ...prev,
                completedTranslations: progressData.completedTranslations,
                currentBatch: progressData.currentBatch,
                progress: Math.round((progressData.completedTranslations / prev.totalTranslations) * 100)
              }))
            } else {
              // Translation completed
              completeTranslation()
            }
          }
        } catch (error) {
          console.error('Error polling translation progress:', error)
        }
      }, 2000) // Poll every 2 seconds
    }

    return () => {
      if (interval) {
        clearInterval(interval)
      }
    }
  }, [progress.isTranslating])

  const startTranslation = (languageCode: string, languageName: string, totalTranslations: number) => {
    const totalBatches = Math.ceil(totalTranslations / 15) // Updated to match new batch size
    const newProgress = {
      isTranslating: true,
      currentLanguage: languageCode,
      languageName,
      totalTranslations,
      completedTranslations: 0,
      currentBatch: 0,
      totalBatches,
      progress: 0
    }
    
    setProgress(newProgress)
  }

  const updateProgress = (completed: number, currentBatch: number) => {
    setProgress(prev => ({
      ...prev,
      completedTranslations: completed,
      currentBatch,
      progress: Math.round((completed / prev.totalTranslations) * 100)
    }))
  }

  const completeTranslation = () => {
    setProgress(prev => ({
      ...prev,
      isTranslating: false,
      completedTranslations: prev.totalTranslations,
      progress: 100
    }))

    // Auto-clear after 3 seconds
    setTimeout(() => {
      setProgress(defaultProgress)
    }, 3000)
  }

  const setError = (error: string) => {
    setProgress(prev => ({
      ...prev,
      error,
      isTranslating: false
    }))
  }

  const clearProgress = () => {
    setProgress(defaultProgress)
  }

  return (
    <TranslationProgressContext.Provider
      value={{
        progress,
        startTranslation,
        updateProgress,
        completeTranslation,
        setError,
        clearProgress
      }}
    >
      {children}
    </TranslationProgressContext.Provider>
  )
}

export function useTranslationProgress() {
  const context = useContext(TranslationProgressContext)
  if (context === undefined) {
    throw new Error('useTranslationProgress must be used within a TranslationProgressProvider')
  }
  return context
}
