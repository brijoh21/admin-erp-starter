import { FoodItem } from '@/data/types'

// Split data into multiple keys for better storage management
const CACHE_KEYS = {
  FOOD_ITEMS: 'website_food_items',
  CATEGORIES: 'website_categories',
  TIMESTAMP: 'website_timestamp'
}

const CACHE_DURATION = 30 * 60 * 1000 // 30 minutes
const CHUNK_SIZE = 50 // Increased chunk size for better performance

// Define the minimal food item structure we need
interface MinimalFoodItem {
  id: string
  name: string
  price: number
  description: string
  image: string
  isActive: boolean
  showOnWebsite: boolean
  isAvailable: boolean
  categoryId: string
  category?: {
    id: string
    name: string
    slug: string
  }
}

// Store only minimal data needed for display
const getMinimalFoodData = (items: FoodItem[]): MinimalFoodItem[] => {
  return items.map(item => ({
    id: item.id,
    name: item.name,
    price: item.price,
    description: item.description || '',
    image: item.image || '',
    isActive: item.isActive,
    showOnWebsite: item.showOnWebsite,
    isAvailable: item.isAvailable !== false,
    categoryId: item.categoryId,
    category: item.category ? {
      id: item.category.id,
      name: item.category.name,
      slug: item.category.slug
    } : undefined
  }))
}

const compressData = (data: any): string => {
  try {
    return JSON.stringify(data)
  } catch (error) {
    console.error('Error compressing data:', error)
    return ''
  }
}

export const cacheWebsiteData = (foodItems: FoodItem[]) => {
  try {
    const minimalData = getMinimalFoodData(foodItems)
    
    // Try to store all data in one key first
    try {
      const compressedData = compressData(minimalData)
      localStorage.setItem(CACHE_KEYS.FOOD_ITEMS, compressedData)
      localStorage.setItem(CACHE_KEYS.TIMESTAMP, Date.now().toString())
      return // If successful, exit early
    } catch (e) {
      console.log('Single chunk storage failed, falling back to multiple chunks')
    }

    // If single chunk fails, fall back to multiple chunks
    const totalChunks = Math.ceil(minimalData.length / CHUNK_SIZE)
    clearWebsiteCache() // Clear existing chunks first
    
    // Store chunks
    for (let i = 0; i < minimalData.length; i += CHUNK_SIZE) {
      const chunk = minimalData.slice(i, i + CHUNK_SIZE)
      const chunkKey = `${CACHE_KEYS.FOOD_ITEMS}_${Math.floor(i / CHUNK_SIZE)}`
      const compressedChunk = compressData(chunk)
      localStorage.setItem(chunkKey, compressedChunk)
    }
    
    // Store metadata
    localStorage.setItem(`${CACHE_KEYS.FOOD_ITEMS}_chunks`, totalChunks.toString())
    localStorage.setItem(CACHE_KEYS.TIMESTAMP, Date.now().toString())
  } catch (error) {
    console.error('Error caching website data:', error)
    clearWebsiteCache() // Clear everything if we fail
  }
}

export const getWebsiteCachedData = (): FoodItem[] | null => {
  try {
    const timestamp = localStorage.getItem(CACHE_KEYS.TIMESTAMP)
    if (!timestamp || Date.now() - parseInt(timestamp) > CACHE_DURATION) {
      clearWebsiteCache()
      return null
    }

    // Try to get single chunk first
    const singleChunk = localStorage.getItem(CACHE_KEYS.FOOD_ITEMS)
    if (singleChunk) {
      return JSON.parse(singleChunk) as FoodItem[]
    }

    // Fall back to multiple chunks
    const chunksCount = localStorage.getItem(`${CACHE_KEYS.FOOD_ITEMS}_chunks`)
    if (!chunksCount) return null

    const count = parseInt(chunksCount)
    const allItems: MinimalFoodItem[] = []

    // Retrieve all chunks
    for (let i = 0; i < count; i++) {
      const chunk = localStorage.getItem(`${CACHE_KEYS.FOOD_ITEMS}_${i}`)
      if (!chunk) {
        clearWebsiteCache()
        return null
      }
      allItems.push(...JSON.parse(chunk))
    }

    return allItems as unknown as FoodItem[]
  } catch (error) {
    console.error('Error reading website cache:', error)
    clearWebsiteCache()
    return null
  }
}

export const clearWebsiteCache = () => {
  try {
    // Clear single chunk
    localStorage.removeItem(CACHE_KEYS.FOOD_ITEMS)
    
    // Clear multiple chunks if they exist
    const chunksCount = localStorage.getItem(`${CACHE_KEYS.FOOD_ITEMS}_chunks`)
    if (chunksCount) {
      const count = parseInt(chunksCount)
      for (let i = 0; i < count; i++) {
        localStorage.removeItem(`${CACHE_KEYS.FOOD_ITEMS}_${i}`)
      }
    }
    localStorage.removeItem(`${CACHE_KEYS.FOOD_ITEMS}_chunks`)
    localStorage.removeItem(CACHE_KEYS.TIMESTAMP)
  } catch (error) {
    console.error('Error clearing website cache:', error)
  }
} 