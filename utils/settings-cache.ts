interface CachedProfile {
  fullName: string
  email: string
  phoneNumber: string
  avatar: string
}

interface CacheData {
  profile: CachedProfile
  timestamp: number
}

const CACHE_KEY = 'user_settings'
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes

export const cacheSettings = (profile: CachedProfile) => {
  try {
    const cacheData: CacheData = {
      profile,
      timestamp: Date.now()
    }
    sessionStorage.setItem(CACHE_KEY, JSON.stringify(cacheData))
  } catch (error) {
    console.error('Error caching settings:', error)
  }
}

export const getSettingsCache = (): CachedProfile | null => {
  try {
    const cached = sessionStorage.getItem(CACHE_KEY)
    if (!cached) return null

    const data: CacheData = JSON.parse(cached)
    const isExpired = Date.now() - data.timestamp > CACHE_DURATION

    if (isExpired) {
      sessionStorage.removeItem(CACHE_KEY)
      return null
    }

    return data.profile
  } catch (error) {
    console.error('Error getting cached settings:', error)
    return null
  }
}

export const clearSettingsCache = () => {
  try {
    sessionStorage.removeItem(CACHE_KEY)
  } catch (error) {
    console.error('Error clearing settings cache:', error)
  }
}

export const updateSettingsCache = (updates: Partial<CachedProfile>) => {
  try {
    const currentCache = getSettingsCache()
    if (!currentCache) return

    const updatedProfile = {
      ...currentCache,
      ...updates
    }

    cacheSettings(updatedProfile)
  } catch (error) {
    console.error('Error updating settings cache:', error)
  }
} 