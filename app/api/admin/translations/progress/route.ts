import { NextRequest, NextResponse } from 'next/server'

// In-memory progress tracking (in production, you'd use Redis or database)
let translationProgress = {
  isTranslating: false,
  currentLanguage: '',
  languageName: '',
  totalTranslations: 0,
  completedTranslations: 0,
  currentBatch: 0,
  totalBatches: 0,
  startTime: null as Date | null,
  error: null as string | null
}

export function getTranslationProgress() {
  return translationProgress
}

export function updateTranslationProgress(updates: Partial<typeof translationProgress>) {
  translationProgress = { ...translationProgress, ...updates }
}

export function resetTranslationProgress() {
  translationProgress = {
    isTranslating: false,
    currentLanguage: '',
    languageName: '',
    totalTranslations: 0,
    completedTranslations: 0,
    currentBatch: 0,
    totalBatches: 0,
    startTime: null,
    error: null
  }
}

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json(translationProgress)
  } catch (error) {
    console.error('Error getting translation progress:', error)
    return NextResponse.json(
      { error: 'Failed to get translation progress' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const updates = await request.json()
    updateTranslationProgress(updates)
    
    return NextResponse.json({ success: true, progress: translationProgress })
  } catch (error) {
    console.error('Error updating translation progress:', error)
    return NextResponse.json(
      { error: 'Failed to update translation progress' },
      { status: 500 }
    )
  }
}
