'use client'

import React, { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import AdminPageLayout from '@/components/admin/shared/AdminPageLayout'

// Dynamically import components to avoid SSR issues
const ProductsTable = dynamic(() => import('@/components/admin/products/ProductsTable'), {
  ssr: false,
  loading: () => <div className="flex items-center justify-center h-64">Loading products...</div>
})

const AddProductSidebar = dynamic(() => import('@/components/admin/products/AddProductSidebar'), {
  ssr: false
})

interface Product {
  id: string
  name: string
  sku: string
  barcode: string | null
  description: string | null
  price: number
  cost_price: number
  stock_quantity: number
  min_stock_level: number
  expiry_date: string | null
  category: string
  supplier: string | null
  brand_id: string | null
  is_active: boolean
  created_at: string
  brand?: {
    name: string
  }
  [key: string]: unknown // Add index signature
}

export default function ProductsPage() {
  const [isAddSidebarOpen, setIsAddSidebarOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const handleAddProduct = () => {
    setEditingProduct(null)
    setIsAddSidebarOpen(true)
  }

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product)
    setIsAddSidebarOpen(true)
  }

  const handleDeleteProduct = (product: Product) => {
    console.log('Delete product:', product)
    // TODO: Implement delete confirmation modal
  }

  const handleViewProduct = (product: Product) => {
    console.log('View product:', product)
    // TODO: Navigate to product details page
  }

  const handleProductAdded = () => {
    setIsAddSidebarOpen(false)
    setEditingProduct(null)
    setRefreshTrigger(prev => prev + 1)
  }

  const handleCloseSidebar = () => {
    setIsAddSidebarOpen(false)
    setEditingProduct(null)
  }

  if (!isMounted) {
    return (
      <AdminPageLayout
        title="Products" 
        subtitle="Manage your inventory products, pricing, and stock levels"
      >
        <div className="flex-1 flex items-center justify-center">
          <div className="text-gray-500">Loading...</div>
        </div>
      </AdminPageLayout>
    )
  }

  return (
    <AdminPageLayout
      title="Products" 
      subtitle="Manage your inventory products, pricing, and stock levels"
      sidebar={
        <AddProductSidebar
          isOpen={isAddSidebarOpen}
          onClose={handleCloseSidebar}
          onProductAdded={handleProductAdded}
          product={editingProduct || undefined}
        />
      }
    >
      <ProductsTable
        onAddProduct={handleAddProduct}
        onEditProduct={handleEditProduct}
        onDeleteProduct={handleDeleteProduct}
        onViewProduct={handleViewProduct}
      />
    </AdminPageLayout>
  )
}
