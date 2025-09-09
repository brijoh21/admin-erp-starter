'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/components/Providers'
import AdminPageLayout from '@/components/admin/shared/AdminPageLayout'
import POSProductsPanel from '@/components/admin/pos/POSProductsPanel'
import POSCartPanel from '@/components/admin/pos/POSCartPanel'

interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  stock: number
  barcode?: string
  image?: string
}

export default function POSPage() {
  const router = useRouter()
  const { user, userProfile, loading } = useAuth()
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [searchQuery, setSearchQuery] = useState('')

  // Authentication check
  useEffect(() => {
    if (!loading && !user) {
      router.push('/admin/login')
      return
    }
  }, [user, loading, router])

  // Show loading while checking authentication
  if (loading) {
    return (
      <AdminPageLayout
        title="Point of Sale (POS)"
        subtitle="Loading..."
      >
        <div className="flex items-center justify-center h-full">
          <div className="text-gray-500">Loading...</div>
        </div>
      </AdminPageLayout>
    )
  }

  // Redirect if not authenticated
  if (!user || !userProfile) {
    return null
  }

  // Add item to cart
  const addToCart = (product: any) => {
    const existingItem = cartItems.find(item => item.id === product.id)
    
    if (existingItem) {
      // Check if we can increase quantity
      if (existingItem.quantity < product.stock_quantity) {
        setCartItems(cartItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ))
      }
    } else {
      // Add new item to cart
      if (product.stock_quantity > 0) {
        setCartItems([...cartItems, {
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
          stock: product.stock_quantity,
          barcode: product.barcode,
        }])
      }
    }
  }

  // Update cart item quantity
  const updateCartItemQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      setCartItems(cartItems.filter(item => item.id !== id))
    } else {
      setCartItems(cartItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      ))
    }
  }

  // Remove item from cart
  const removeFromCart = (id: string) => {
    setCartItems(cartItems.filter(item => item.id !== id))
  }

  // Clear cart
  const clearCart = () => {
    setCartItems([])
  }

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const tax = subtotal * 0.1 // 10% tax
  const total = subtotal + tax

  return (
    <AdminPageLayout
      title="Point of Sale (POS)"
      subtitle="Process sales transactions, manage inventory, and handle customer payments in real-time."
    >
      <div className="flex h-full bg-gray-50">
        {/* Products Panel - Left Side */}
        <div className="flex-1 bg-white border-r border-gray-200">
          <POSProductsPanel
            onAddToCart={addToCart}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        </div>

        {/* Cart Panel - Right Side */}
        <div className="w-96 bg-white">
          <POSCartPanel
            cartItems={cartItems}
            onUpdateQuantity={updateCartItemQuantity}
            onRemoveItem={removeFromCart}
            onClearCart={clearCart}
            subtotal={subtotal}
            tax={tax}
            total={total}
          />
        </div>
      </div>
    </AdminPageLayout>
  )
}
