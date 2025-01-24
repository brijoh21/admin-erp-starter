export interface FoodItem {
  id: string
  name: string
  description: string
  price: number
  category: {
    id: string
    name: string
    slug: string
  }
  categoryId: string
  image: string
  cookingTime: number
  discount: number
  isAvailable: boolean
  isActive: boolean
  rating: number
  reviews: number
} 