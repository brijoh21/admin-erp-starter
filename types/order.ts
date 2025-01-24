export type OrderStatus = 'not_accepted' | 'pending' | 'completed' | 'cancelled'

export interface OrderItem {
  id: string
  name: string
  price: number
  quantity: number
  specialInstructions?: string
}

export interface CustomerDetails {
  name?: string
  email?: string
  phoneNumber?: string
  phone?: string
  deliveryAddress?: string
  buildingName?: string
  roomNumber?: string
  address?: string
  building?: string
  roomNo?: string
}

export interface OrderSummary {
  subtotal: number
  discount: number
  serviceCharge: number
  vat: number
  total: number
}

export interface PaymentStatus {
  isPaid: boolean
  method: string
}

export interface Order {
  id: string
  orderNumber: string
  source: 'WEB' | 'ACC' | 'POS'
  orderType: 'GUEST' | 'REGISTERED'
  customerId?: string
  customer?: {
    fullName: string
    phoneNumber: string
  }
  items: OrderItem[]
  status: string
  priority: string
  customerDetails: CustomerDetails
  paymentMethod: string
  paymentStatus: PaymentStatus
  summary: OrderSummary
  totalAmount: number
  timeline?: any
  createdAt: Date | string
  updatedAt: Date | string
  specialInstructions?: string
  kdsOrder?: {
    id: string
    status: string
    priority: string
    timeline?: any
  }
}

export interface OrderTableItem {
  sl: number
  orderNo: string
  customer: string
  contact: string
  buildingName: string
  paymentMethod: string
  paymentIcon?: string
  date: string
  subtotal: string
  discount: string
  serviceCharge: string
  vat: string
  totalAmount: string
  status: string
  deliveryAddress: string
  items: OrderItem[]
  specialInstructions?: string
  roomNo: string
} 