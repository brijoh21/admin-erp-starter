import { FoodItem } from '@/types'
import PusherClient from 'pusher-js'
import PusherServer from 'pusher'

// Server-side Pusher instance
export const pusherServer = new PusherServer({
  appId: process.env.PUSHER_APP_ID!,
  key: process.env.NEXT_PUBLIC_PUSHER_APP_KEY!,
  secret: process.env.PUSHER_SECRET!,
  cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
  useTLS: true
})

// Client-side Pusher instance with auto-reconnect
export const pusherClient = typeof window !== 'undefined' 
  ? new PusherClient(process.env.NEXT_PUBLIC_PUSHER_APP_KEY!, {
      cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
      forceTLS: true,
      enabledTransports: ['ws', 'wss'],
      activityTimeout: 30000, // 30 seconds
      pongTimeout: 15000, // 15 seconds
    })
  : null

// Pusher channel names
export const CHANNELS = {
  ORDERS: 'orders',
  SALES: 'sales'
} as const

// Pusher event names
export const EVENTS = {
  NEW_ORDER: 'new-order',
  ORDER_UPDATED: 'order-updated',
  ORDER_STATUS_CHANGED: 'order-status-changed',
  SALES_UPDATED: 'sales-updated',
  BATCH_UPDATE: 'batch-update'
} as const

const MAX_BATCH_SIZE = 10 // Maximum number of items to send in one batch

// Helper function to chunk array into smaller batches
function chunkArray<T>(array: T[], size: number): T[][] {
  const chunks: T[][] = []
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size))
  }
  return chunks
}

// Helper function to trigger order events
export async function triggerOrderEvent(eventName: string, data: any) {
  try {
    // If data is an array and larger than MAX_BATCH_SIZE, send in batches
    if (Array.isArray(data) && data.length > MAX_BATCH_SIZE) {
      const chunks = chunkArray(data, MAX_BATCH_SIZE)
      for (const chunk of chunks) {
        await pusherServer.trigger(CHANNELS.ORDERS, EVENTS.BATCH_UPDATE, {
          type: eventName,
          data: chunk
        })
      }
    } else {
      await pusherServer.trigger(CHANNELS.ORDERS, eventName, data)
    }
  } catch (error) {
    console.error('Error triggering Pusher event:', error)
  }
}

// Helper function to trigger sales events
export async function triggerSalesEvent(data: any) {
  try {
    // If data is an array and larger than MAX_BATCH_SIZE, send in batches
    if (Array.isArray(data) && data.length > MAX_BATCH_SIZE) {
      const chunks = chunkArray(data, MAX_BATCH_SIZE)
      for (const chunk of chunks) {
        await pusherServer.trigger(CHANNELS.SALES, EVENTS.BATCH_UPDATE, {
          type: EVENTS.SALES_UPDATED,
          data: chunk
        })
      }
    } else {
      await pusherServer.trigger(CHANNELS.SALES, EVENTS.SALES_UPDATED, data)
    }
  } catch (error) {
    console.error('Error triggering sales update event:', error)
  }
}

// Function to notify about food item changes
export async function notifyFoodItemChange(type: 'create' | 'update' | 'delete', item: FoodItem) {
  try {
    const response = await fetch('/api/food-items/update', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ type, item }),
    })

    if (!response.ok) {
      throw new Error('Failed to send notification')
    }

    return await response.json()
  } catch (error) {
    console.error('Error notifying food item change:', error)
    throw error
  }
}

// Function to notify about bulk updates
export async function notifyBulkUpdate(items: FoodItem[]) {
  try {
    const response = await fetch('/api/food-items/sync', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ items }),
    })

    if (!response.ok) {
      throw new Error('Failed to send bulk notification')
    }

    return await response.json()
  } catch (error) {
    console.error('Error notifying bulk update:', error)
    throw error
  }
} 