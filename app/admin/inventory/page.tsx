'use client'

import { useState } from 'react'
import AdminPageLayout from '@/components/admin/shared/AdminPageLayout'
import InventoryTable from '@/components/admin/inventory/InventoryTable'
import AddInventoryAdjustmentSidebar from '@/components/admin/inventory/AddInventoryAdjustmentSidebar'

interface InventoryItem {
  id: string
  product_id: string
  location: string
  quantity_on_hand: number
  quantity_reserved: number
  quantity_available: number
  reorder_point: number
  max_stock_level: number
  last_counted_at: string | null
  last_restocked_at: string | null
  created_at: string
  product?: {
    name: string
    sku: string
  }
}

export default function InventoryPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [editingInventory, setEditingInventory] = useState<InventoryItem | null>(null)

  const handleAddAdjustment = () => {
    setEditingInventory(null)
    setSidebarOpen(true)
  }

  const handleEditInventory = (inventory: InventoryItem) => {
    setEditingInventory(inventory)
    setSidebarOpen(true)
  }

  const handleDeleteInventory = (inventory: InventoryItem) => {
    console.log('Delete inventory:', inventory)
  }

  const handleViewInventory = (inventory: InventoryItem) => {
    console.log('View inventory:', inventory)
  }

  const handleCloseSidebar = () => {
    setSidebarOpen(false)
    setEditingInventory(null)
  }

  return (
    <AdminPageLayout
      title="Inventory Management"
      subtitle="Track product stock levels across all locations"
      sidebar={
        <AddInventoryAdjustmentSidebar
          isOpen={sidebarOpen}
          onClose={handleCloseSidebar}
          inventory={editingInventory}
        />
      }
    >
      <InventoryTable
        onAddAdjustment={handleAddAdjustment}
        onEditInventory={handleEditInventory}
        onDeleteInventory={handleDeleteInventory}
        onViewInventory={handleViewInventory}
      />
    </AdminPageLayout>
  )
}
