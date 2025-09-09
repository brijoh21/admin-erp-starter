import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { updateTranslationProgress, resetTranslationProgress } from '../progress/route'
import OpenAI from 'openai'

// API Configuration
const OPENAI_API_KEY = process.env.OPENAI_API_KEY
const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY

// Initialize OpenRouter client (like gatna-v2 project)
const openrouter = new OpenAI({
  apiKey: OPENROUTER_API_KEY,
  baseURL: 'https://openrouter.ai/api/v1',
  defaultHeaders: {
    'HTTP-Referer': process.env.NEXTAUTH_URL || 'http://localhost:3000',
    'X-Title': 'Admin Translation System',
  }
})

// Multiple API instances for parallel processing
const API_CONFIGS = [
  // Primary: DeepSeek instances (working perfectly)
  {
    name: 'DeepSeek-1',
    url: 'https://api.deepseek.com/v1/chat/completions',
    key: DEEPSEEK_API_KEY,
    model: 'deepseek-chat',
    timeout: 30000,
    priority: 1
  },
  {
    name: 'DeepSeek-2', 
    url: 'https://api.deepseek.com/v1/chat/completions',
    key: DEEPSEEK_API_KEY,
    model: 'deepseek-chat',
    timeout: 30000,
    priority: 1
  },
  {
    name: 'DeepSeek-3',
    url: 'https://api.deepseek.com/v1/chat/completions', 
    key: DEEPSEEK_API_KEY,
    model: 'deepseek-chat',
    timeout: 30000,
    priority: 1
  },
  // Backup: OpenRouter models (using OpenAI SDK like gatna-v2)
  {
    name: 'OpenRouter-Gemini',
    client: openrouter,
    model: 'google/gemini-flash-1.5',
    timeout: 60000,
    priority: 2,
    type: 'openai'
  },
  {
    name: 'OpenRouter-DeepSeek',
    client: openrouter,
    model: 'deepseek/deepseek-chat',
    timeout: 60000,
    priority: 2,
    type: 'openai'
  }
].filter(config => config.key || config.client) // Only include APIs with valid keys or clients

interface TranslationRequest {
  targetLanguageCode: string
  targetLanguageName: string
}

interface Translation {
  id: string
  language_code: string
  translation_key: string
  translation_value: string
  context: string
  description: string
}

// Create a timeout wrapper for fetch
function fetchWithTimeout(url: string, options: RequestInit, timeout: number): Promise<Response> {
  return new Promise((resolve, reject) => {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => {
      controller.abort()
      reject(new Error(`Request timeout after ${timeout}ms`))
    }, timeout)

    fetch(url, { ...options, signal: controller.signal })
      .then(resolve)
      .catch(reject)
      .finally(() => clearTimeout(timeoutId))
  })
}

// Translate a single text with a specific API
async function translateSingleText(
  text: { key: string; value: string; context: string },
  targetLanguage: string,
  apiConfig: any
): Promise<{ key: string; translation: string } | null> {
  const prompt = `You are a professional translator. Translate the following English text to ${targetLanguage}.

IMPORTANT RULES:
1. Maintain the same tone and context as the original
2. For technical terms, keep them consistent  
3. For UI elements, use standard translations for that language
4. Return ONLY a JSON object with the translation key and translated value
5. Do not include any explanations or additional text

Context: ${text.context}
English text: "${text.key}": "${text.value}"

Return format: {"${text.key}": "translated_value"}`

  try {
    let translatedContent: string

    if (apiConfig.type === 'openai') {
      // Use OpenAI SDK for OpenRouter (like gatna-v2)
      console.log(`Using OpenAI SDK for ${apiConfig.name}`)
      const completion = await apiConfig.client.chat.completions.create({
        model: apiConfig.model,
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.3,
        max_tokens: 200
      })
      
      translatedContent = completion.choices[0]?.message?.content || ''
    } else {
      // Use fetch for DeepSeek
      console.log(`Using fetch for ${apiConfig.name}`)
      const response = await fetchWithTimeout(apiConfig.url, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiConfig.key}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model: apiConfig.model,
          messages: [
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.3,
          max_tokens: 200
        })
      }, apiConfig.timeout)

      if (!response.ok) {
        const errorText = await response.text().catch(() => 'Unknown error')
        throw new Error(`${apiConfig.name} API error: ${response.status} - ${errorText}`)
      }

      const data = await response.json()
      translatedContent = data.choices[0]?.message?.content || ''
    }

    if (!translatedContent) {
      throw new Error(`No translation content received from ${apiConfig.name}`)
    }

    // Parse the JSON response (handle markdown code blocks)
    try {
      let jsonContent = translatedContent.trim()
      
      // Remove markdown code blocks if present
      if (jsonContent.startsWith('```json') && jsonContent.endsWith('```')) {
        jsonContent = jsonContent.slice(7, -3).trim()
      } else if (jsonContent.startsWith('```') && jsonContent.endsWith('```')) {
        jsonContent = jsonContent.slice(3, -3).trim()
      }
      
      const translations = JSON.parse(jsonContent)
      const translatedValue = translations[text.key]
      
      if (translatedValue) {
        console.log(`✅ ${apiConfig.name} successfully translated "${text.key}"`)
        return { key: text.key, translation: translatedValue }
      } else {
        throw new Error('Translation key not found in response')
      }
    } catch (parseError) {
      console.error(`Failed to parse ${apiConfig.name} response:`, translatedContent)
      throw new Error(`Invalid JSON response from ${apiConfig.name}`)
    }

  } catch (error) {
    console.error(`❌ ${apiConfig.name} failed to translate "${text.key}":`, error)
    return null
  }
}

// Parallel translation with multiple APIs (prioritizing working APIs)
async function translateWithParallelAI(
  englishTexts: { key: string; value: string; context: string }[],
  targetLanguage: string
): Promise<Record<string, string>> {
  console.log(`Starting parallel translation of ${englishTexts.length} texts with ${API_CONFIGS.length} APIs`)
  
  // Sort APIs by priority (DeepSeek first, then OpenRouter)
  const sortedAPIs = API_CONFIGS.sort((a, b) => (a.priority || 3) - (b.priority || 3))
  const primaryAPIs = sortedAPIs.filter(api => api.priority === 1) // DeepSeek APIs
  const backupAPIs = sortedAPIs.filter(api => api.priority === 2) // OpenRouter APIs
  
  console.log(`Primary APIs: ${primaryAPIs.length}, Backup APIs: ${backupAPIs.length}`)
  
  const results: Record<string, string> = {}
  const promises: Promise<{ key: string; translation: string } | null>[] = []
  
  // Create promises for parallel processing (prioritize primary APIs)
  englishTexts.forEach((text, index) => {
    let apiConfig: any
    
    if (index < primaryAPIs.length) {
      // Use primary APIs first
      apiConfig = primaryAPIs[index]
    } else {
      // Use backup APIs or round-robin through primary
      const apiIndex = index % sortedAPIs.length
      apiConfig = sortedAPIs[apiIndex]
    }
    
    console.log(`Assigning "${text.key}" to ${apiConfig.name}`)
    promises.push(translateSingleText(text, targetLanguage, apiConfig))
  })
  
  // Wait for all translations to complete
  const translationResults = await Promise.allSettled(promises)
  
  // Process results
  translationResults.forEach((result, index) => {
    if (result.status === 'fulfilled' && result.value) {
      results[result.value.key] = result.value.translation
    } else {
      console.error(`Translation failed for "${englishTexts[index].key}":`, result.status === 'rejected' ? result.reason : 'No result')
    }
  })
  
  console.log(`Parallel translation completed. Success: ${Object.keys(results).length}/${englishTexts.length}`)
  return results
}

async function processBatch(
  englishTranslations: Translation[],
  targetLanguageCode: string,
  targetLanguageName: string,
  batchSize: number = 15 // Smaller batches for parallel processing
) {
  const batches = []
  for (let i = 0; i < englishTranslations.length; i += batchSize) {
    batches.push(englishTranslations.slice(i, i + batchSize))
  }

  const totalBatches = batches.length
  let totalProcessed = 0
  let totalErrors = 0

  // Initialize progress tracking
  updateTranslationProgress({
    isTranslating: true,
    currentLanguage: targetLanguageCode,
    languageName: targetLanguageName,
    totalTranslations: englishTranslations.length,
    completedTranslations: 0,
    currentBatch: 0,
    totalBatches,
    startTime: new Date(),
    error: null
  })

  for (let batchIndex = 0; batchIndex < batches.length; batchIndex++) {
    const batch = batches[batchIndex]
    
    try {
      console.log(`Processing batch ${batchIndex + 1}/${totalBatches} of ${batch.length} translations for ${targetLanguageName}...`)

      // Update progress - processing current batch
      updateTranslationProgress({
        currentBatch: batchIndex + 1,
        completedTranslations: totalProcessed
      })

      // Prepare texts for translation
      const textsToTranslate = batch.map(t => ({
        key: t.translation_key,
        value: t.translation_value,
        context: t.context || 'general'
      }))

      // Get translations using parallel AI processing
      const translations = await translateWithParallelAI(textsToTranslate, targetLanguageName)

      // Save translations to database
      const translationsToInsert = Object.entries(translations).map(([key, value]) => ({
        language_code: targetLanguageCode,
        translation_key: key,
        translation_value: value,
        context: batch.find(b => b.translation_key === key)?.context || 'general',
        description: batch.find(b => b.translation_key === key)?.description || '',
        updated_at: new Date().toISOString()
      }))

      const { error } = await supabase
        .from('translations')
        .upsert(translationsToInsert, {
          onConflict: 'language_code,translation_key'
        })

      if (error) {
        console.error('Database error for batch:', error)
        totalErrors += batch.length
        updateTranslationProgress({
          error: `Database error in batch ${batchIndex + 1}: ${error.message}`
        })
      } else {
        totalProcessed += batch.length
        console.log(`Successfully processed batch ${batchIndex + 1}/${totalBatches} (${batch.length} translations)`)
        
        // Update progress after successful batch
        updateTranslationProgress({
          completedTranslations: totalProcessed,
          currentBatch: batchIndex + 1
        })
      }

      // Longer delay between batches to avoid rate limiting and allow API recovery
      await new Promise(resolve => setTimeout(resolve, 2000))

    } catch (error) {
      console.error(`Error processing batch ${batchIndex + 1}:`, error)
      totalErrors += batch.length
      
      // Update progress with more specific error information
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      updateTranslationProgress({
        error: `Batch ${batchIndex + 1}/${totalBatches} failed: ${errorMessage}`,
        completedTranslations: totalProcessed,
        currentBatch: batchIndex + 1
      })

      // If more than half the batches have failed, stop processing
      if (totalErrors > englishTranslations.length / 2) {
        console.error('Too many failures, stopping translation process')
        updateTranslationProgress({
          error: `Translation stopped due to too many failures. Processed: ${totalProcessed}, Errors: ${totalErrors}`,
          isTranslating: false
        })
        break
      }
    }
  }

  // Mark translation as complete
  updateTranslationProgress({
    isTranslating: false,
    completedTranslations: totalProcessed,
    currentBatch: totalBatches
  })

  // Auto-reset progress after 5 seconds
  setTimeout(() => {
    resetTranslationProgress()
  }, 5000)

  return { totalProcessed, totalErrors }
}

export async function POST(request: NextRequest) {
  try {
    // Check if we have at least one API key
    if (API_CONFIGS.length === 0) {
      return NextResponse.json(
        { error: 'No translation API keys configured. Please add OPENAI_API_KEY, DEEPSEEK_API_KEY, or OPENROUTER_API_KEY to your environment.' },
        { status: 500 }
      )
    }

    const body: TranslationRequest = await request.json()
    const { targetLanguageCode, targetLanguageName } = body

    if (!targetLanguageCode || !targetLanguageName) {
      return NextResponse.json(
        { error: 'Target language code and name are required' },
        { status: 400 }
      )
    }

    console.log(`Starting AI translation for ${targetLanguageName} (${targetLanguageCode})`)

    // Get all English translations (default language) - these are the source texts
    const { data: englishTranslations, error: fetchError } = await supabase
      .from('translations')
      .select('*')
      .eq('language_code', 'en')
      .order('translation_key')

    if (fetchError) {
      console.error('Error fetching English translations:', fetchError)
      return NextResponse.json(
        { error: 'Failed to fetch English translations' },
        { status: 500 }
      )
    }

    if (!englishTranslations || englishTranslations.length === 0) {
      return NextResponse.json(
        { error: 'No English translations found to translate from' },
        { status: 400 }
      )
    }

    console.log(`Found ${englishTranslations.length} English translations`)

    // Get existing translations for target language to avoid re-translating
    const { data: existingTranslations, error: existingError } = await supabase
      .from('translations')
      .select('translation_key, translation_value')
      .eq('language_code', targetLanguageCode)

    if (existingError) {
      console.error('Error fetching existing translations:', existingError)
      return NextResponse.json(
        { error: 'Failed to fetch existing translations' },
        { status: 500 }
      )
    }

    const existingKeys = new Set(existingTranslations?.map(t => t.translation_key) || [])
    console.log(`Found ${existingKeys.size} existing translations for ${targetLanguageName}`)
    
    // Filter out translations that already exist AND have non-empty values
    const translationsToProcess = englishTranslations.filter(englishTranslation => {
      const exists = existingKeys.has(englishTranslation.translation_key)
      if (exists) {
        const existingTranslation = existingTranslations?.find(t => t.translation_key === englishTranslation.translation_key)
        // Only skip if translation exists AND has a non-empty value
        return !existingTranslation?.translation_value || existingTranslation.translation_value.trim() === ''
      }
      return true // Include if doesn't exist at all
    })

    console.log(`${translationsToProcess.length} translations need to be processed`)

    if (translationsToProcess.length === 0) {
      return NextResponse.json({
        message: 'All translations already exist for this language',
        totalTranslations: 0,
        alreadyTranslated: englishTranslations.length,
        targetLanguage: targetLanguageName
      })
    }

    // Process in background (don't await)
    processBatch(translationsToProcess, targetLanguageCode, targetLanguageName)
      .then(result => {
        console.log(`✅ AI translation completed for ${targetLanguageName}:`, result)
      })
      .catch(error => {
        console.error(`❌ AI translation failed for ${targetLanguageName}:`, error)
        updateTranslationProgress({
          error: `Translation failed: ${error.message}`,
          isTranslating: false
        })
      })

    // Return immediate response with detailed API info
    const availableAPIs = API_CONFIGS.map(config => config.name)

    return NextResponse.json({
      message: 'AI translation started successfully',
      totalTranslations: translationsToProcess.length,
      alreadyTranslated: englishTranslations.length - translationsToProcess.length,
      targetLanguage: targetLanguageName,
      availableAPIs,
      primaryAPIs: API_CONFIGS.filter(api => api.priority === 1).length,
      backupAPIs: API_CONFIGS.filter(api => api.priority === 2).length,
      processingMode: 'Parallel with Priority System'
    })

  } catch (error) {
    console.error('API error:', error)
    
    // Reset progress on error
    await resetTranslationProgress()
    
    return NextResponse.json(
      { 
        error: 'Internal server error',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}
