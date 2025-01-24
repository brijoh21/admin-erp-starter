import { type Order } from '@/types/order'

export interface CustomerData {
  id: string
  fullName: string
  email: string
  totalOrders: number
  totalSpent: number
  lastOrder?: string | null
  status: string
  discount: number
}

export interface DashboardCache {
  customer: CustomerData
  recentOrders: Order[]
  timestamp: number
}

const CACHE_KEYS = {
  DASHBOARD: 'dashboard_data',
  TIMESTAMP: 'dashboard_timestamp'
}

const CACHE_DURATION = 2 * 60 * 1000 // 2 minutes - shorter duration for dashboard as it's frequently updated

export function cacheDashboardData(customer: CustomerData, recentOrders: Order[]) {
  try {
    const cacheData: DashboardCache = {
      customer,
      recentOrders,
      timestamp: Date.now()
    }
    localStorage.setItem(CACHE_KEYS.DASHBOARD, JSON.stringify(cacheData))
  } catch (error) {
    console.error('Error caching dashboard data:', error)
    clearDashboardCache()
  }
}

export function getDashboardCache(): DashboardCache | null {
  try {
    const cachedData = localStorage.getItem(CACHE_KEYS.DASHBOARD)
    if (!cachedData) return null

    const data = JSON.parse(cachedData) as DashboardCache
    const now = Date.now()

    // Check if cache is still valid
    if (now - data.timestamp > CACHE_DURATION) {
      clearDashboardCache()
      return null
    }

    return data
  } catch (error) {
    console.error('Error reading dashboard cache:', error)
    clearDashboardCache()
    return null
  }
}

export function clearDashboardCache() {
  try {
    localStorage.removeItem(CACHE_KEYS.DASHBOARD)
  } catch (error) {
    console.error('Error clearing dashboard cache:', error)
  }
}

export function updateDashboardCache(
  updater: (currentData: DashboardCache) => DashboardCache
) {
  try {
    const currentData = getDashboardCache()
    if (!currentData) return

    const updatedData = updater(currentData)
    cacheDashboardData(updatedData.customer, updatedData.recentOrders)
  } catch (error) {
    console.error('Error updating dashboard cache:', error)
  }
} 