import { Order } from '@/types/order'
import { FoodItem } from '@/data/types'

export interface CacheItem<T> {
  data: T
  timestamp: number
}

// Reduce chunk size to 50KB (from 100KB)
const CHUNK_SIZE = 50 * 1024

// Helper function to chunk data more efficiently
const chunkData = (data: any): string[] => {
  try {
    // Always store only essential fields for food items
    const essentialData = Array.isArray(data) ? data.map(item => ({
      id: item.id,
      name: item.name,
      price: item.price,
      categoryId: item.categoryId,
      isActive: item.isActive,
      showOnWebsite: item.showOnWebsite,
      category: item.category ? {
        id: item.category.id,
        name: item.category.name,
        slug: item.category.slug
      } : null
    })) : data

    const jsonString = JSON.stringify(essentialData)
    const chunks: string[] = []
    
    for (let i = 0; i < jsonString.length; i += CHUNK_SIZE) {
      chunks.push(jsonString.slice(i, i + CHUNK_SIZE))
    }
    return chunks
  } catch (error) {
    console.error('Error chunking data:', error)
    return []
  }
}

// Helper function to store data in chunks with better error handling
const setStorageWithChunks = (key: string, data: any): void => {
  try {
    // Clear any existing chunks first
    clearStorageKey(key)

    const chunks = chunkData(data)
    if (chunks.length === 0) {
      throw new Error('Failed to chunk data')
    }

    // Try to store chunks one by one
    for (let i = 0; i < chunks.length; i++) {
      try {
        if (i === 0) {
          sessionStorage.setItem(`${key}_chunks`, chunks.length.toString())
        }
        sessionStorage.setItem(`${key}_${i}`, chunks[i])
      } catch (error) {
        // If storing a chunk fails, clear everything and stop
        clearStorageKey(key)
        console.error(`Failed to store chunk ${i}:`, error)
        return
      }
    }
  } catch (error) {
    console.error('Error storing data in chunks:', error)
    // Clear any partial data
    clearStorageKey(key)
  }
}

// Helper function to get chunked data
const getStorageWithChunks = (key: string): any | null => {
  try {
    const chunksCount = sessionStorage.getItem(`${key}_chunks`)
    if (!chunksCount) return null

    const count = parseInt(chunksCount)
    let jsonString = ''
    for (let i = 0; i < count; i++) {
      const chunk = sessionStorage.getItem(`${key}_${i}`)
      if (!chunk) return null
      jsonString += chunk
    }

    return JSON.parse(jsonString)
  } catch (error) {
    console.error('Error retrieving chunked data:', error)
    return null
  }
}

// Helper function to clear storage for a key
const clearStorageKey = (key: string): void => {
  const chunksCount = sessionStorage.getItem(`${key}_chunks`)
  if (chunksCount) {
    const count = parseInt(chunksCount)
    for (let i = 0; i < count; i++) {
      sessionStorage.removeItem(`${key}_${i}`)
    }
    sessionStorage.removeItem(`${key}_chunks`)
  }
}

export class Cache<T> {
  private prefix: string
  private ttl: number // Time to live in milliseconds

  constructor(prefix: string, ttl: number = 5 * 60 * 1000) { // Default 5 minutes
    this.prefix = prefix
    this.ttl = ttl
  }

  set(key: string, value: T): void {
    const cacheItem: CacheItem<T> = {
      data: value,
      timestamp: Date.now()
    }
    setStorageWithChunks(`${this.prefix}_${key}`, cacheItem)
  }

  get(key: string): T | null {
    const item = getStorageWithChunks(`${this.prefix}_${key}`) as CacheItem<T> | null
    if (!item) return null

    if (Date.now() - item.timestamp > this.ttl) {
      this.delete(key)
      return null
    }

    return item.data
  }

  clear(): void {
    // Clear all items with this prefix
    for (let i = 0; i < sessionStorage.length; i++) {
      const key = sessionStorage.key(i)
      if (key?.startsWith(this.prefix)) {
        clearStorageKey(key)
      }
    }
  }

  delete(key: string): void {
    clearStorageKey(`${this.prefix}_${key}`)
  }
}

// Create instances for different types of data
export const ordersCache = new Cache<Order[]>('orders', 5 * 60 * 1000) // 5 minutes
export const salesCache = new Cache<any[]>('sales', 5 * 60 * 1000) // 5 minutes
export const foodItemsCache = new Cache<FoodItem[]>('food_items', 5 * 60 * 1000) // 5 minutes

// Helper function to generate cache key for orders
export const getOrdersCacheKey = (params: Record<string, string | number | null>): string => {
  const sortedParams = Object.entries(params)
    .filter(([_, value]) => value !== null)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`)
    .join('&')
  return `orders:${sortedParams}`
}

// Helper function to generate cache key for sales
export const getSalesCacheKey = (startDate: string, endDate: string): string => {
  return `sales:${startDate}:${endDate}`
}

// Helper function to generate cache key for food items
export const getFoodItemsCacheKey = (filter?: string): string => {
  return `food-items:${filter || 'all'}`
}

// Function to store orders in cache
export const cacheOrders = (orders: Order[], params: Record<string, string | number | null>): void => {
  const key = getOrdersCacheKey(params)
  ordersCache.set(key, orders)
}

// Function to get orders from cache
export const getCachedOrders = (params: Record<string, string | number | null>): Order[] | null => {
  const key = getOrdersCacheKey(params)
  return ordersCache.get(key)
}

// Function to store sales in cache
export const cacheSales = (sales: any[], startDate: string, endDate: string): void => {
  const key = getSalesCacheKey(startDate, endDate)
  salesCache.set(key, sales)
}

// Function to get sales from cache
export const getCachedSales = (startDate: string, endDate: string): any[] | null => {
  const key = getSalesCacheKey(startDate, endDate)
  return salesCache.get(key)
}

// Function to store food items in cache
export const cacheFoodItems = (items: FoodItem[], filter?: string): void => {
  const key = getFoodItemsCacheKey(filter)
  foodItemsCache.set(key, items)
}

// Function to get food items from cache
export const getCachedFoodItems = (filter?: string): FoodItem[] | null => {
  const key = getFoodItemsCacheKey(filter)
  return foodItemsCache.get(key)
}

// Function to update a single food item in cache
export const updateCachedFoodItem = (updatedItem: FoodItem): void => {
  const key = getFoodItemsCacheKey()
  const items = foodItemsCache.get(key)
  if (items) {
    const updatedItems = items.map(item => 
      item.id === updatedItem.id ? updatedItem : item
    )
    foodItemsCache.set(key, updatedItems)
  }
}

// Function to add a new food item to cache
export const addCachedFoodItem = (newItem: FoodItem): void => {
  const key = getFoodItemsCacheKey()
  const items = foodItemsCache.get(key)
  if (items) {
    foodItemsCache.set(key, [...items, newItem])
  }
}

// Function to remove a food item from cache
export const removeCachedFoodItem = (itemId: string): void => {
  const key = getFoodItemsCacheKey()
  const items = foodItemsCache.get(key)
  if (items) {
    foodItemsCache.set(key, items.filter(item => item.id !== itemId))
  }
}

// Function to clear all caches
export const clearAllCaches = (): void => {
  ordersCache.clear()
  salesCache.clear()
  foodItemsCache.clear()
} 