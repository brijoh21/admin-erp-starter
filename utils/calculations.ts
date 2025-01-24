import type { OrderItem, OrderSummary } from '@/types/order'

export const calculateOrderSummary = (items: OrderItem[]): OrderSummary => {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const vat = subtotal * 0.05 // 5% VAT
  const serviceCharge = 25.00 // Fixed service charge
  const discount = 0.00 // Set discount to 0
  const total = subtotal + vat + serviceCharge - discount

  return {
    subtotal,
    vat,
    serviceCharge,
    discount,
    total
  }
}

// Helper to create consistent order data structure
export const createOrderData = (orderDetails: any) => {
  const summary = calculateOrderSummary(orderDetails.items)
  
  return {
    ...orderDetails,
    timestamp: new Date().toISOString(),
    summary,
    status: 'not_accepted' as const,
    paymentMethod: orderDetails.paymentMethod,
    paymentStatus: {
      isPaid: false,
      method: orderDetails.paymentMethod
    }
  }
} 