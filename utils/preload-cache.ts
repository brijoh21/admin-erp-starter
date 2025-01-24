import { cacheDashboardData } from './dashboard-cache'
import { cacheUserOrders } from './orders-cache'

export const preloadUserData = async (email: string) => {
  try {
    // Fetch all data in parallel
    const [profileResponse, ordersResponse, addressesResponse] = await Promise.all([
      fetch(`/api/customers/profile?email=${email}`),
      fetch(`/api/orders?customerId=${email}`),
      fetch(`/api/addresses?customerId=${email}`)
    ])

    // Process profile data
    if (profileResponse.ok) {
      const profileData = await profileResponse.json()
      if (profileData.success) {
        cacheDashboardData(profileData.customer, profileData.recentOrders)
      }
    }

    // Process orders data
    if (ordersResponse.ok) {
      const ordersData = await ordersResponse.json()
      if (ordersData.success) {
        cacheUserOrders(ordersData.orders, email)
      }
    }

    // Process addresses data
    if (addressesResponse.ok) {
      const addressesData = await addressesResponse.json()
      if (addressesData.success) {
        sessionStorage.setItem(`addresses_${email}`, JSON.stringify({
          data: addressesData.addresses,
          timestamp: Date.now()
        }))
      }
    }

    return true
  } catch (error) {
    console.error('Error preloading user data:', error)
    return false
  }
} 