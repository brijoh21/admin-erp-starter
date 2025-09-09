'use client'

import { useState } from 'react'
import AdminPageLayout from '@/components/admin/shared/AdminPageLayout'
import PurchaseOrdersTable from '@/components/admin/purchases/PurchaseOrdersTable'
import AddPurchaseOrderSidebar from '@/components/admin/purchases/AddPurchaseOrderSidebar'

interface PurchaseOrder {
  id: string
  po_number: string
  supplier_id: string | null
  user_id: string
  total_amount: number
  status: string
  order_date: string
  expected_delivery: string | null
  actual_delivery: string | null
  notes: string | null
  created_at: string
  supplier?: {
    name: string
    email: string
    phone: string
  }
  items?: {
    id: string
    product_id: string
    quantity: number
    unit_cost: number
    total_cost: number
    received_quantity: number
    product?: {
      name: string
      sku: string
    }
  }[]
}

export default function PurchaseOrdersPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [editingPurchaseOrder, setEditingPurchaseOrder] = useState<PurchaseOrder | null>(null)

  const handleAddPurchaseOrder = () => {
    setEditingPurchaseOrder(null)
    setSidebarOpen(true)
  }

  const handleEditPurchaseOrder = (purchaseOrder: PurchaseOrder) => {
    setEditingPurchaseOrder(purchaseOrder)
    setSidebarOpen(true)
  }

  const handleDeletePurchaseOrder = (purchaseOrder: PurchaseOrder) => {
    console.log('Delete purchase order:', purchaseOrder)
  }

  const handleViewPurchaseOrder = (purchaseOrder: PurchaseOrder) => {
    console.log('View purchase order:', purchaseOrder)
  }

  const handleCloseSidebar = () => {
    setSidebarOpen(false)
    setEditingPurchaseOrder(null)
  }

  return (
    <AdminPageLayout
      title="Purchase Orders"
      subtitle="Manage purchase orders and supplier relationships"
      sidebar={
        <AddPurchaseOrderSidebar
          isOpen={sidebarOpen}
          onClose={handleCloseSidebar}
          purchaseOrder={editingPurchaseOrder}
        />
      }
    >
      <PurchaseOrdersTable
        onAddPurchaseOrder={handleAddPurchaseOrder}
        onEditPurchaseOrder={handleEditPurchaseOrder}
        onDeletePurchaseOrder={handleDeletePurchaseOrder}
        onViewPurchaseOrder={handleViewPurchaseOrder}
      />
    </AdminPageLayout>
  )
}
