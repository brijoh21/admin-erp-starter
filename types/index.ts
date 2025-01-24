export interface FoodItem {
  id: string
  name: string
  description: string
  price: number
  category: string
  image: string
  cookingTime: number
  rating: number
  reviews: number
  discount: number
  isAvailable: boolean
  isActive: boolean
  createdAt: Date
  updatedAt: Date
}

export interface Order {
  orderNumber: string
  items: CartItem[]
  status: 'not_accepted' | 'accepted' | 'preparing' | 'completed' | 'cancelled'
  timestamp: string
  customerDetails: CustomerDetails
  specialInstructions?: string
  paymentMethod: 'card' | 'cod'
  paymentStatus: {
    isPaid: boolean
    method: string
  }
  summary: {
    subtotal: number
    discount: number
    discountType: 'percentage' | 'fixed' | null
    discountValue: number | null
    serviceCharge: number
    vat: number
    total: number
  }
}

export interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  note?: string
}

export interface CustomerDetails {
  name: string
  phone: string
  email: string
  address: string
  roomNo: string
}

export interface PaymentMethod {
  id: string
  type: 'visa' | 'mastercard' | 'amex'
  brand: string
  last4: string
  expMonth: number
  expYear: number
  isDefault: boolean
  cardHolderName: string
} 