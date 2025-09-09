'use client'

import React, { useState, useEffect } from 'react'
import { Archive } from 'lucide-react'
import BaseSidebar from '@/components/admin/shared/BaseSidebar'
import { ModernInput } from '@/components/ui/modern-input'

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

interface Product {
  id: string
  name: string
  sku: string
}

interface AddInventoryAdjustmentSidebarProps {
  isOpen: boolean
  onClose: () => void
  inventory?: InventoryItem | null
}

export default function AddInventoryAdjustmentSidebar({ 
  isOpen, 
  onClose, 
  inventory 
}: AddInventoryAdjustmentSidebarProps) {
  const [formData, setFormData] = useState({
    product_id: '',
    location: '',
    adjustment_quantity: '',
    adjustment_type: 'increase',
    reason: '',
    reorder_point: '',
    max_stock_level: ''
  })
  const [products, setProducts] = useState<Product[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (isOpen) {
      fetchProducts()
    }
  }, [isOpen])

  useEffect(() => {
    if (inventory) {
      setFormData({
        product_id: inventory.product_id,
        location: inventory.location,
        adjustment_quantity: '',
        adjustment_type: 'increase',
        reason: '',
        reorder_point: inventory.reorder_point.toString(),
        max_stock_level: inventory.max_stock_level.toString()
      })
    } else {
      setFormData({
        product_id: '',
        location: 'Warehouse A',
        adjustment_quantity: '',
        adjustment_type: 'increase',
        reason: '',
        reorder_point: '10',
        max_stock_level: '1000'
      })
    }
    setError('')
  }, [inventory, isOpen])

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/admin/products')
      if (response.ok) {
        const result = await response.json()
        setProducts(result.data || [])
      }
    } catch (error) {
      console.error('Error fetching products:', error)
    }
  }

  const validateForm = () => {
    if (!formData.product_id) {
      setError('Product is required')
      return false
    }
    if (!formData.location.trim()) {
      setError('Location is required')
      return false
    }
    if (!formData.adjustment_quantity || isNaN(Number(formData.adjustment_quantity))) {
      setError('Valid adjustment quantity is required')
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
      const adjustmentData = {
        product_id: formData.product_id,
        location: formData.location.trim(),
        adjustment_quantity: parseInt(formData.adjustment_quantity),
        adjustment_type: formData.adjustment_type,
        reason: formData.reason.trim(),
        reorder_point: parseInt(formData.reorder_point) || 0,
        max_stock_level: parseInt(formData.max_stock_level) || 0
      }

      const response = await fetch('/api/admin/inventory/adjustment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(adjustmentData),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to process stock adjustment')
      }

      // Reset form and close sidebar
      setFormData({
        product_id: '',
        location: 'Warehouse A',
        adjustment_quantity: '',
        adjustment_type: 'increase',
        reason: '',
        reorder_point: '10',
        max_stock_level: '1000'
      })
      onClose()
      
      // Trigger page refresh
      window.location.reload()
    } catch (error) {
      console.error('Error processing adjustment:', error)
      setError(error instanceof Error ? error.message : 'Failed to process stock adjustment')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    setFormData({
      product_id: '',
      location: 'Warehouse A',
      adjustment_quantity: '',
      adjustment_type: 'increase',
      reason: '',
      reorder_point: '10',
      max_stock_level: '1000'
    })
    setError('')
    onClose()
  }

  return (
    <BaseSidebar
      isOpen={isOpen}
      onClose={handleClose}
      title={inventory ? 'Stock Adjustment' : 'New Stock Adjustment'}
      subtitle={inventory ? 'Adjust inventory levels' : 'Add or remove stock for a product'}
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
      submitLabel="Process Adjustment"
      className="w-[600px]"
      icon={<Archive className="h-5 w-5 text-green-600" />}
    >
      <div className="space-y-6">
        {error && (
          <div className="rounded-lg bg-red-50 border border-red-200 p-4">
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        <ModernInput
          label="Product"
          value={formData.product_id}
          onChange={(value) => setFormData(prev => ({ ...prev, product_id: value }))}
          placeholder="Select a product"
          options={products.map(product => ({
            value: product.id,
            label: `${product.name} (${product.sku})`
          }))}
          searchable={true}
          required
        />

        <ModernInput
          label="Location"
          value={formData.location}
          onChange={(value) => setFormData(prev => ({ ...prev, location: value }))}
          placeholder="Select a location"
          options={[
            { value: 'Warehouse A', label: 'Warehouse A' },
            { value: 'Warehouse B', label: 'Warehouse B' },
            { value: 'Store Front', label: 'Store Front' }
          ]}
          searchable={false}
          required
        />

        <div className="grid grid-cols-2 gap-4">
          <ModernInput
            label="Adjustment Type"
            value={formData.adjustment_type}
            onChange={(value) => setFormData(prev => ({ ...prev, adjustment_type: value }))}
            placeholder="Select type"
            options={[
              { value: 'increase', label: 'Increase Stock' },
              { value: 'decrease', label: 'Decrease Stock' }
            ]}
            searchable={false}
            required
          />

          <ModernInput
            label="Quantity"
            type="number"
            value={formData.adjustment_quantity}
            onChange={(value) => setFormData(prev => ({ ...prev, adjustment_quantity: value }))}
            placeholder="0"
            required
          />
        </div>

        <ModernInput
          label="Reason"
          type="textarea"
          value={formData.reason}
          onChange={(value) => setFormData(prev => ({ ...prev, reason: value }))}
          placeholder="Reason for adjustment (optional)"
          rows={3}
        />

        <div className="grid grid-cols-2 gap-4">
          <ModernInput
            label="Reorder Point"
            type="number"
            value={formData.reorder_point}
            onChange={(value) => setFormData(prev => ({ ...prev, reorder_point: value }))}
            placeholder="10"
          />

          <ModernInput
            label="Max Stock Level"
            type="number"
            value={formData.max_stock_level}
            onChange={(value) => setFormData(prev => ({ ...prev, max_stock_level: value }))}
            placeholder="1000"
          />
        </div>
      </div>
    </BaseSidebar>
  )
}
