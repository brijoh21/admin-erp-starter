'use client'

import React, { useState, useEffect } from 'react'
import { ShoppingCart } from 'lucide-react'
import BaseSidebar from '@/components/admin/shared/BaseSidebar'
import { ModernInput } from '@/components/ui/modern-input'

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
}

interface Supplier {
  id: string
  name: string
  email: string
  phone: string
}

interface AddPurchaseOrderSidebarProps {
  isOpen: boolean
  onClose: () => void
  purchaseOrder?: PurchaseOrder | null
}

export default function AddPurchaseOrderSidebar({ 
  isOpen, 
  onClose, 
  purchaseOrder 
}: AddPurchaseOrderSidebarProps) {
  const [formData, setFormData] = useState({
    supplier_id: '',
    expected_delivery: '',
    status: 'pending',
    notes: ''
  })
  const [suppliers, setSuppliers] = useState<Supplier[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (isOpen) {
      fetchSuppliers()
    }
  }, [isOpen])

  useEffect(() => {
    if (purchaseOrder) {
      setFormData({
        supplier_id: purchaseOrder.supplier_id || '',
        expected_delivery: purchaseOrder.expected_delivery || '',
        status: purchaseOrder.status,
        notes: purchaseOrder.notes || ''
      })
    } else {
      setFormData({
        supplier_id: '',
        expected_delivery: '',
        status: 'pending',
        notes: ''
      })
    }
    setError('')
  }, [purchaseOrder, isOpen])

  const fetchSuppliers = async () => {
    try {
      const response = await fetch('/api/admin/suppliers')
      if (response.ok) {
        const result = await response.json()
        setSuppliers(result.data || [])
      }
    } catch (error) {
      console.error('Error fetching suppliers:', error)
    }
  }

  const validateForm = () => {
    if (!formData.supplier_id) {
      setError('Supplier is required')
      return false
    }
    return true
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return

    setIsSubmitting(true)
    setError('')

    try {
      const url = purchaseOrder ? `/api/admin/purchase-orders/${purchaseOrder.id}` : '/api/admin/purchase-orders'
      const method = purchaseOrder ? 'PUT' : 'POST'

      const orderData = {
        supplier_id: formData.supplier_id,
        expected_delivery: formData.expected_delivery || null,
        status: formData.status,
        notes: formData.notes.trim() || null
      }

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to save purchase order')
      }

      // Reset form and close sidebar
      setFormData({
        supplier_id: '',
        expected_delivery: '',
        status: 'pending',
        notes: ''
      })
      onClose()
      
      // Trigger page refresh
      window.location.reload()
    } catch (error) {
      console.error('Error saving purchase order:', error)
      setError(error instanceof Error ? error.message : 'Failed to save purchase order')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    setFormData({
      supplier_id: '',
      expected_delivery: '',
      status: 'pending',
      notes: ''
    })
    setError('')
    onClose()
  }

  return (
    <BaseSidebar
      isOpen={isOpen}
      onClose={handleClose}
      title={purchaseOrder ? 'Edit Purchase Order' : 'Create Purchase Order'}
      subtitle={purchaseOrder ? 'Update purchase order details' : 'Create a new purchase order'}
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
      submitLabel={purchaseOrder ? 'Update Order' : 'Create Order'}
      className="w-[600px]"
      icon={<ShoppingCart className="h-5 w-5 text-orange-600" />}
    >
      <div className="space-y-6">
        {error && (
          <div className="rounded-lg bg-red-50 border border-red-200 p-4">
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        <ModernInput
          label="Supplier"
          value={formData.supplier_id}
          onChange={(value) => setFormData(prev => ({ ...prev, supplier_id: value }))}
          placeholder="Select a supplier"
          options={suppliers.map(supplier => ({
            value: supplier.id,
            label: `${supplier.name} (${supplier.email})`
          }))}
          searchable={true}
          required
        />

        <ModernInput
          label="Expected Delivery Date"
          type="date"
          value={formData.expected_delivery}
          onChange={(value) => setFormData(prev => ({ ...prev, expected_delivery: value }))}
          placeholder="Select expected delivery date"
        />

        <ModernInput
          label="Status"
          value={formData.status}
          onChange={(value) => setFormData(prev => ({ ...prev, status: value }))}
          placeholder="Select status"
          options={[
            { value: 'pending', label: 'Pending' },
            { value: 'ordered', label: 'Ordered' },
            { value: 'shipped', label: 'Shipped' },
            { value: 'delivered', label: 'Delivered' },
            { value: 'cancelled', label: 'Cancelled' }
          ]}
          searchable={false}
          required
        />

        <ModernInput
          label="Notes"
          type="textarea"
          value={formData.notes}
          onChange={(value) => setFormData(prev => ({ ...prev, notes: value }))}
          placeholder="Additional notes (optional)"
          rows={3}
        />
      </div>
    </BaseSidebar>
  )
}
