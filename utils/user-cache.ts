import { Address } from '@/data/types'

const CACHE_KEYS = {
  USER_ADDRESSES: 'user_addresses',
  TIMESTAMP: 'user_data_timestamp'
}

const CACHE_DURATION = 15 * 60 * 1000 // 15 minutes
const CHUNK_SIZE = 20 // Smaller chunk size for user data

// Define minimal address structure
interface MinimalAddress {
  id: string
  title: string
  address: string
  buildingName: string
  roomNumber: string
  phoneNumber: string
  isDefault: boolean
  latitude?: number
  longitude?: number
  customerName: string
}

// Get minimal address data
const getMinimalAddressData = (addresses: Address[]): MinimalAddress[] => {
  return addresses.map(address => ({
    id: address.id,
    title: address.title,
    address: address.address,
    buildingName: address.buildingName,
    roomNumber: address.roomNumber,
    phoneNumber: address.phoneNumber,
    isDefault: address.isDefault,
    latitude: address.latitude,
    longitude: address.longitude,
    customerName: address.customerName
  }))
}

const compressData = (data: any): string => {
  try {
    return JSON.stringify(data)
  } catch (error) {
    console.error('Error compressing user data:', error)
    return ''
  }
}

export const cacheUserAddresses = (addresses: Address[], userId: string) => {
  try {
    const minimalData = getMinimalAddressData(addresses)
    const userSpecificKey = `${CACHE_KEYS.USER_ADDRESSES}_${userId}`
    
    // Try to store all data in one key first
    try {
      const compressedData = compressData(minimalData)
      localStorage.setItem(userSpecificKey, compressedData)
      localStorage.setItem(`${CACHE_KEYS.TIMESTAMP}_${userId}`, Date.now().toString())
      return // If successful, exit early
    } catch (e) {
      console.log('Single chunk storage failed, falling back to multiple chunks')
    }

    // If single chunk fails, fall back to multiple chunks
    const totalChunks = Math.ceil(minimalData.length / CHUNK_SIZE)
    clearUserCache(userId) // Clear existing chunks first
    
    // Store chunks
    for (let i = 0; i < minimalData.length; i += CHUNK_SIZE) {
      const chunk = minimalData.slice(i, i + CHUNK_SIZE)
      const chunkKey = `${userSpecificKey}_${Math.floor(i / CHUNK_SIZE)}`
      const compressedChunk = compressData(chunk)
      localStorage.setItem(chunkKey, compressedChunk)
    }
    
    // Store metadata
    localStorage.setItem(`${userSpecificKey}_chunks`, totalChunks.toString())
    localStorage.setItem(`${CACHE_KEYS.TIMESTAMP}_${userId}`, Date.now().toString())
  } catch (error) {
    console.error('Error caching user addresses:', error)
    clearUserCache(userId)
  }
}

export const getUserCachedAddresses = (userId: string): Address[] | null => {
  try {
    const userSpecificKey = `${CACHE_KEYS.USER_ADDRESSES}_${userId}`
    const timestamp = localStorage.getItem(`${CACHE_KEYS.TIMESTAMP}_${userId}`)
    
    if (!timestamp || Date.now() - parseInt(timestamp) > CACHE_DURATION) {
      clearUserCache(userId)
      return null
    }

    // Try to get single chunk first
    const singleChunk = localStorage.getItem(userSpecificKey)
    if (singleChunk) {
      return JSON.parse(singleChunk) as Address[]
    }

    // Fall back to multiple chunks
    const chunksCount = localStorage.getItem(`${userSpecificKey}_chunks`)
    if (!chunksCount) return null

    const count = parseInt(chunksCount)
    const allAddresses: MinimalAddress[] = []

    // Retrieve all chunks
    for (let i = 0; i < count; i++) {
      const chunk = localStorage.getItem(`${userSpecificKey}_${i}`)
      if (!chunk) {
        clearUserCache(userId)
        return null
      }
      allAddresses.push(...JSON.parse(chunk))
    }

    return allAddresses as unknown as Address[]
  } catch (error) {
    console.error('Error reading user cache:', error)
    clearUserCache(userId)
    return null
  }
}

export const clearUserCache = (userId: string) => {
  try {
    const userSpecificKey = `${CACHE_KEYS.USER_ADDRESSES}_${userId}`
    
    // Clear single chunk
    localStorage.removeItem(userSpecificKey)
    
    // Clear multiple chunks if they exist
    const chunksCount = localStorage.getItem(`${userSpecificKey}_chunks`)
    if (chunksCount) {
      const count = parseInt(chunksCount)
      for (let i = 0; i < count; i++) {
        localStorage.removeItem(`${userSpecificKey}_${i}`)
      }
    }
    
    localStorage.removeItem(`${userSpecificKey}_chunks`)
    localStorage.removeItem(`${CACHE_KEYS.TIMESTAMP}_${userId}`)
  } catch (error) {
    console.error('Error clearing user cache:', error)
  }
}

// Function to update a single address in cache
export const updateCachedAddress = (userId: string, updatedAddress: Address) => {
  try {
    const cachedAddresses = getUserCachedAddresses(userId)
    if (!cachedAddresses) return

    const updatedAddresses = cachedAddresses.map(addr => 
      addr.id === updatedAddress.id ? updatedAddress : addr
    )

    cacheUserAddresses(updatedAddresses, userId)
  } catch (error) {
    console.error('Error updating address in cache:', error)
  }
}

// Function to remove an address from cache
export const removeCachedAddress = (userId: string, addressId: string) => {
  try {
    const cachedAddresses = getUserCachedAddresses(userId)
    if (!cachedAddresses) return

    const updatedAddresses = cachedAddresses.filter(addr => addr.id !== addressId)
    cacheUserAddresses(updatedAddresses, userId)
  } catch (error) {
    console.error('Error removing address from cache:', error)
  }
}

// Function to add a new address to cache
export const addCachedAddress = (userId: string, newAddress: Address) => {
  try {
    const cachedAddresses = getUserCachedAddresses(userId) || []
    cacheUserAddresses([...cachedAddresses, newAddress], userId)
  } catch (error) {
    console.error('Error adding address to cache:', error)
  }
} 