export interface CustomerData {
  id: string
  fullName: string
  email: string
  phoneNumber: string
  totalOrders: number
  totalSpent: number
  lastOrder?: string
  status: string
  // ... other fields
} 