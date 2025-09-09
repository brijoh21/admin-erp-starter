'use client'

import React, { useState, useEffect } from 'react'
import BaseSidebar from '@/components/admin/shared/BaseSidebar'
import { ModernInput } from '@/components/ui/modern-input'
import { CustomCheckbox } from '@/components/ui/custom-checkbox'

interface Category {
  id: string
  name: string
  color: string
}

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
  is_active: boolean
  created_at: string
}

interface AddProductSidebarProps {
  isOpen: boolean
  onClose: () => void
  onProductAdded: () => void
  product?: Product | null
}

export default function AddProductSidebar({ isOpen, onClose, onProductAdded, product }: AddProductSidebarProps) {
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    barcode: '',
    description: '',
    price: '',
    cost_price: '',
    stock_quantity: '',
    min_stock_level: '',
    expiry_date: '',
    category: '',
    supplier: '',
    is_active: true
  })
  const [categories, setCategories] = useState<Category[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (isOpen) {
      fetchCategories()
    }
  }, [isOpen])

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        sku: product.sku,
        barcode: product.barcode || '',
        description: product.description || '',
        price: product.price.toString(),
        cost_price: product.cost_price.toString(),
        stock_quantity: product.stock_quantity.toString(),
        min_stock_level: product.min_stock_level.toString(),
        expiry_date: product.expiry_date || '',
        category: product.category,
        supplier: product.supplier || '',
        is_active: product.is_active
      })
    } else {
      setFormData({
        name: '',
        sku: '',
        barcode: '',
        description: '',
        price: '',
        cost_price: '',
        stock_quantity: '',
        min_stock_level: '',
        expiry_date: '',
        category: '',
        supplier: '',
        is_active: true
      })
    }
    setError('')
  }, [product, isOpen])

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/admin/categories', {
        credentials: 'include'
      })
      
      if (response.ok) {
        const data = await response.json()
        if (data.success) {
          setCategories(data.categories)
        }
      }
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  const generateSku = (name: string) => {
    const prefix = name.substring(0, 3).toUpperCase()
    const timestamp = Date.now().toString().slice(-4)
    return `${prefix}-${timestamp}`
  }

  const handleNameChange = (name: string) => {
    setFormData(prev => ({ ...prev, name }))
    
    if (name && !product) {
      const generatedSku = generateSku(name)
      setFormData(prev => ({ ...prev, sku: generatedSku }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')

    try {
      const url = product 
        ? `/api/admin/products/${product.id}`
        : '/api/admin/products'
      
      const method = product ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price) || 0,
          cost_price: parseFloat(formData.cost_price) || 0,
          stock_quantity: parseInt(formData.stock_quantity) || 0,
          min_stock_level: parseInt(formData.min_stock_level) || 0,
          expiry_date: formData.expiry_date || null
        })
      })

      if (!response.ok) {
        throw new Error('Failed to save product')
      }

      const data = await response.json()
      
      if (data.success) {
        onProductAdded()
      } else {
        throw new Error(data.error || 'Failed to save product')
      }
    } catch (error) {
      console.error('Error saving product:', error)
      setError(error instanceof Error ? error.message : 'Failed to save product')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <BaseSidebar
      isOpen={isOpen}
      onClose={onClose}
      title={product ? 'Edit Product' : 'Add New Product'}
      subtitle={product ? 'Update product information' : 'Create a new product for your inventory'}
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
      submitLabel={product ? 'Update Product' : 'Create Product'}
      className="w-[600px]"
    >
      <div className="space-y-6">
        {error && (
          <div className="rounded-lg bg-red-50 border border-red-200 p-4">
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        <ModernInput
          label="Product Name"
          type="text"
          value={formData.name}
          onChange={handleNameChange}
          placeholder="Enter product name"
          required
        />

        <ModernInput
          label="SKU"
          type="text"
          value={formData.sku}
          onChange={(value) => setFormData(prev => ({ ...prev, sku: value }))}
          placeholder="Product SKU"
          required
        />

        <ModernInput
          label="Barcode"
          type="text"
          value={formData.barcode}
          onChange={(value) => setFormData(prev => ({ ...prev, barcode: value }))}
          placeholder="Product barcode (optional)"
        />

        <ModernInput
          label="Description"
          type="textarea"
          value={formData.description}
          onChange={(value) => setFormData(prev => ({ ...prev, description: value }))}
          placeholder="Product description (optional)"
          rows={3}
        />

        <ModernInput
          label="Category"
          value={formData.category}
          onChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
          placeholder="Select a category"
          options={categories.map(category => ({
            value: category.name,
            label: category.name
          }))}
          searchable={true}
          required
        />

        <div className="grid grid-cols-2 gap-4">
          <ModernInput
            label="Price"
            type="number"
            step="0.01"
            min="0"
            value={formData.price}
            onChange={(value) => setFormData(prev => ({ ...prev, price: value }))}
            placeholder="0.00"
            required
          />

          <ModernInput
            label="Cost Price"
            type="number"
            step="0.01"
            min="0"
            value={formData.cost_price}
            onChange={(value) => setFormData(prev => ({ ...prev, cost_price: value }))}
            placeholder="0.00"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <ModernInput
            label="Stock Quantity"
            type="number"
            min="0"
            value={formData.stock_quantity}
            onChange={(value) => setFormData(prev => ({ ...prev, stock_quantity: value }))}
            placeholder="0"
            required
          />

          <ModernInput
            label="Min Stock Level"
            type="number"
            min="0"
            value={formData.min_stock_level}
            onChange={(value) => setFormData(prev => ({ ...prev, min_stock_level: value }))}
            placeholder="0"
            required
          />
        </div>

        <ModernInput
          label="Expiry Date"
          type="date"
          value={formData.expiry_date}
          onChange={(value) => setFormData(prev => ({ ...prev, expiry_date: value }))}
        />

        <ModernInput
          label="Supplier"
          type="text"
          value={formData.supplier}
          onChange={(value) => setFormData(prev => ({ ...prev, supplier: value }))}
          placeholder="Supplier name (optional)"
        />

        <div>
          <label className="flex items-center gap-3">
            <CustomCheckbox
              checked={formData.is_active}
              onChange={(checked) => setFormData(prev => ({ ...prev, is_active: checked }))}
            />
            <span className="text-sm font-medium text-gray-700">Active Product</span>
          </label>
          <p className="text-xs text-gray-500 mt-1">
            Inactive products won't be available for sale
          </p>
        </div>
      </div>
    </BaseSidebar>
  )
}