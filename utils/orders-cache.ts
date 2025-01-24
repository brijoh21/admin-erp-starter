export interface OrderItem {
  id: string
  name: string
  quantity: number
  price: number
  image?: string
  subtotal?: number
}

export interface Order {
  id: string
  orderNumber: string
  createdAt: string
  status: 'not_accepted' | 'pending' | 'completed' | 'cancelled'
  items: OrderItem[]
  totalAmount: number
  customerDetails: {
    name: string
    email: string
    deliveryAddress: string
    buildingName: string
    roomNumber: string
    phoneNumber?: string
  }
  paymentMethod: string
  paymentStatus: {
    isPaid: boolean
    method: string
    paymentIntentId?: string
  }
  source: string
  orderType: string
  priority?: string
  summary: {
    subtotal: number
    vat: number
    serviceCharge: number
    discount: number
    total: number
  }
  updatedAt: string
}

const CACHE_KEYS = {
  USER_ORDERS: 'user_orders',
  TIMESTAMP: 'orders_timestamp'
}

const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes - shorter duration for orders as they change more frequently
const CHUNK_SIZE = 15 // Smaller chunk size for orders

// Get minimal order data to reduce cache size
const getMinimalOrderData = (orders: Order[]): Order[] => {
  return orders.map(order => ({
    id: order.id,
    orderNumber: order.orderNumber,
    createdAt: order.createdAt,
    status: order.status,
    items: order.items.map(item => ({
      id: item.id,
      name: item.name,
      quantity: item.quantity,
      price: item.price,
      image: item.image,
      subtotal: item.subtotal
    })),
    totalAmount: order.totalAmount,
    customerDetails: {
      name: order.customerDetails.name,
      email: order.customerDetails.email,
      deliveryAddress: order.customerDetails.deliveryAddress,
      buildingName: order.customerDetails.buildingName,
      roomNumber: order.customerDetails.roomNumber,
      phoneNumber: order.customerDetails.phoneNumber
    },
    paymentMethod: order.paymentMethod,
    paymentStatus: {
      isPaid: order.paymentStatus.isPaid,
      method: order.paymentStatus.method,
      paymentIntentId: order.paymentStatus.paymentIntentId
    },
    source: order.source,
    orderType: order.orderType,
    priority: order.priority,
    summary: {
      subtotal: order.summary.subtotal,
      vat: order.summary.vat,
      serviceCharge: order.summary.serviceCharge,
      discount: order.summary.discount,
      total: order.summary.total
    },
    updatedAt: order.updatedAt
  }))
}

const compressData = (data: any): string => {
  try {
    return JSON.stringify(data)
  } catch (error) {
    console.error('Error compressing order data:', error)
    return ''
  }
}

export const cacheUserOrders = (orders: Order[], userId: string) => {
  try {
    const minimalData = getMinimalOrderData(orders)
    const userSpecificKey = `${CACHE_KEYS.USER_ORDERS}_${userId}`
    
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
    clearOrdersCache(userId) // Clear existing chunks first
    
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
    console.error('Error caching user orders:', error)
    clearOrdersCache(userId)
  }
}

export const getUserCachedOrders = (userId: string): Order[] | null => {
  try {
    const userSpecificKey = `${CACHE_KEYS.USER_ORDERS}_${userId}`
    const timestamp = localStorage.getItem(`${CACHE_KEYS.TIMESTAMP}_${userId}`)
    
    if (!timestamp || Date.now() - parseInt(timestamp) > CACHE_DURATION) {
      clearOrdersCache(userId)
      return null
    }

    // Try to get single chunk first
    const singleChunk = localStorage.getItem(userSpecificKey)
    if (singleChunk) {
      return JSON.parse(singleChunk) as Order[]
    }

    // Fall back to multiple chunks
    const chunksCount = localStorage.getItem(`${userSpecificKey}_chunks`)
    if (!chunksCount) return null

    const count = parseInt(chunksCount)
    const allOrders: Order[] = []

    // Retrieve all chunks
    for (let i = 0; i < count; i++) {
      const chunk = localStorage.getItem(`${userSpecificKey}_${i}`)
      if (!chunk) {
        clearOrdersCache(userId)
        return null
      }
      allOrders.push(...JSON.parse(chunk))
    }

    return allOrders
  } catch (error) {
    console.error('Error reading orders cache:', error)
    clearOrdersCache(userId)
    return null
  }
}

export const clearOrdersCache = (userId: string) => {
  try {
    const userSpecificKey = `${CACHE_KEYS.USER_ORDERS}_${userId}`
    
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
    console.error('Error clearing orders cache:', error)
  }
}

// Function to update order status in cache
export const updateOrderStatusInCache = (userId: string, orderId: string, newStatus: string) => {
  try {
    const cachedOrders = getUserCachedOrders(userId)
    if (!cachedOrders) return

    const updatedOrders = cachedOrders.map(order => 
      order.id === orderId ? { ...order, status: newStatus as Order['status'] } : order
    )

    cacheUserOrders(updatedOrders, userId)
  } catch (error) {
    console.error('Error updating order status in cache:', error)
  }
} 