'use client'

import { useState } from 'react'
import DashboardHeader from '@/components/admin/DashboardHeader'
import VariantsTable from '@/components/admin/variants/VariantsTable'
import AddVariantSidebar from '@/components/admin/variants/AddVariantSidebar'

interface Variant {
  id: string
  product_id: string
  name: string
  sku: string
  price: number
  cost_price: number
  stock_quantity: number
  min_stock_level: number
  attributes: Record<string, any>
  is_active: boolean
  created_at: string
  product?: {
    name: string
  }
}

export default function VariantsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [editingVariant, setEditingVariant] = useState<Variant | null>(null)

  const handleAddVariant = () => {
    setEditingVariant(null)
    setSidebarOpen(true)
  }

  const handleEditVariant = (variant: Variant) => {
    setEditingVariant(variant)
    setSidebarOpen(true)
  }

  const handleDeleteVariant = (variant: Variant) => {
    console.log('Delete variant:', variant)
  }

  const handleViewVariant = (variant: Variant) => {
    console.log('View variant:', variant)
  }

  const handleCloseSidebar = () => {
    setSidebarOpen(false)
    setEditingVariant(null)
  }

  return (
    <div className="h-screen flex flex-col bg-white">
      <DashboardHeader 
        title="Product Variants"
        subtitle="Manage product variants and their configurations"
      />
      
      <div className="flex-1 overflow-hidden">
        <VariantsTable
          onAddVariant={handleAddVariant}
          onEditVariant={handleEditVariant}
          onDeleteVariant={handleDeleteVariant}
          onViewVariant={handleViewVariant}
        />
      </div>

      <AddVariantSidebar
        isOpen={sidebarOpen}
        onClose={handleCloseSidebar}
        variant={editingVariant}
      />
    </div>
  )
}
