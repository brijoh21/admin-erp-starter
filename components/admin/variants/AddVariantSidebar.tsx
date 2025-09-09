'use client'

import { useState, useEffect } from 'react'
import { X, Plus, Trash2 } from 'lucide-react'
import { ModernInput, ModernButton } from '@/components/ui/modern-input'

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
}

interface Product {
  id: string
  name: string
}

interface AddVariantSidebarProps {
  isOpen: boolean
  onClose: () => void
  variant?: Variant | null
}

export default function AddVariantSidebar({ isOpen, onClose, variant }: AddVariantSidebarProps) {
  const [formData, setFormData] = useState({
    product_id: '',
    name: '',
    sku: '',
    price: 0,
    cost_price: 0,
    stock_quantity: 0,
    min_stock_level: 0,
    attributes: {} as Record<string, string>,
    is_active: true
  })
  const [products, setProducts] = useState<Product[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [newAttribute, setNewAttribute] = useState({ key: '', value: '' })

  useEffect(() => {
    if (isOpen) {
      fetchProducts()
    }
  }, [isOpen])

  useEffect(() => {
    if (variant) {
      setFormData({
        product_id: variant.product_id,
        name: variant.name,
        sku: variant.sku,
        price: variant.price,
        cost_price: variant.cost_price,
        stock_quantity: variant.stock_quantity,
        min_stock_level: variant.min_stock_level,
        attributes: variant.attributes,
        is_active: variant.is_active
      })
    } else {
      setFormData({
        product_id: '',
        name: '',
        sku: '',
        price: 0,
        cost_price: 0,
        stock_quantity: 0,
        min_stock_level: 0,
        attributes: {},
        is_active: true
      })
    }
    setError('')
  }, [variant, isOpen])

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/admin/products', {
        credentials: 'include'
      })
      
      if (response.ok) {
        const data = await response.json()
        if (data.success) {
          setProducts(data.products)
        }
      }
    } catch (error) {
      console.error('Error fetching products:', error)
    }
  }

  const generateSku = (productName: string, variantName: string) => {
    const productCode = productName.substring(0, 3).toUpperCase()
    const variantCode = variantName.substring(0, 3).toUpperCase()
    const timestamp = Date.now().toString().slice(-4)
    return `${productCode}-${variantCode}-${timestamp}`
  }

  const handleProductChange = (productId: string) => {
    setFormData(prev => ({ ...prev, product_id: productId }))
    
    if (productId && formData.name && !variant) {
      const product = products.find(p => p.id === productId)
      if (product) {
        const generatedSku = generateSku(product.name, formData.name)
        setFormData(prev => ({ ...prev, sku: generatedSku }))
      }
    }
  }

  const handleNameChange = (name: string) => {
    setFormData(prev => ({ ...prev, name }))
    
    if (name && formData.product_id && !variant) {
      const product = products.find(p => p.id === formData.product_id)
      if (product) {
        const generatedSku = generateSku(product.name, name)
        setFormData(prev => ({ ...prev, sku: generatedSku }))
      }
    }
  }

  const addAttribute = () => {
    if (newAttribute.key && newAttribute.value) {
      setFormData(prev => ({
        ...prev,
        attributes: {
          ...prev.attributes,
          [newAttribute.key]: newAttribute.value
        }
      }))
      setNewAttribute({ key: '', value: '' })
    }
  }

  const removeAttribute = (key: string) => {
    setFormData(prev => {
      const newAttributes = { ...prev.attributes }
      delete newAttributes[key]
      return { ...prev, attributes: newAttributes }
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')

    try {
      const url = variant 
        ? `/api/admin/variants/${variant.id}`
        : '/api/admin/variants'
      
      const method = variant ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(formData)
      })

      if (!response.ok) {
        throw new Error('Failed to save variant')
      }

      const data = await response.json()
      
      if (data.success) {
        onClose()
        window.location.reload()
      } else {
        throw new Error(data.error || 'Failed to save variant')
      }
    } catch (error) {
      console.error('Error saving variant:', error)
      setError(error instanceof Error ? error.message : 'Failed to save variant')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    setFormData({
      product_id: '',
      name: '',
      sku: '',
      price: 0,
      cost_price: 0,
      stock_quantity: 0,
      min_stock_level: 0,
      attributes: {},
      is_active: true
    })
    setNewAttribute({ key: '', value: '' })
    setError('')
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={handleClose} />
      
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                {variant ? 'Edit Variant' : 'Add New Variant'}
              </h2>
              <p className="text-sm text-gray-600">
                {variant ? 'Update variant information' : 'Create a new product variant'}
              </p>
            </div>
            <button
              onClick={handleClose}
              className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-1 flex-col">
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
              {error && (
                <div className="rounded-lg bg-red-50 border border-red-200 p-4">
                  <p className="text-sm text-red-800">{error}</p>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Product
                </label>
                <select
                  value={formData.product_id}
                  onChange={(e) => handleProductChange(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  required
                >
                  <option value="">Select a product</option>
                  {products.map(product => (
                    <option key={product.id} value={product.id}>
                      {product.name}
                    </option>
                  ))}
                </select>
              </div>

              <ModernInput
                label="Variant Name"
                type="text"
                value={formData.name}
                onChange={handleNameChange}
                placeholder="Enter variant name"
                required
              />

              <ModernInput
                label="SKU"
                type="text"
                value={formData.sku}
                onChange={(value) => setFormData(prev => ({ ...prev, sku: value }))}
                placeholder="Enter SKU"
                required
              />

              <div className="grid grid-cols-2 gap-4">
                <ModernInput
                  label="Price"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.price.toString()}
                  onChange={(value) => setFormData(prev => ({ ...prev, price: parseFloat(value) || 0 }))}
                  placeholder="0.00"
                  required
                />

                <ModernInput
                  label="Cost Price"
                  type="number"
                  step="0.01"
                  min="0"
                  value={formData.cost_price.toString()}
                  onChange={(value) => setFormData(prev => ({ ...prev, cost_price: parseFloat(value) || 0 }))}
                  placeholder="0.00"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <ModernInput
                  label="Stock Quantity"
                  type="number"
                  min="0"
                  value={formData.stock_quantity.toString()}
                  onChange={(value) => setFormData(prev => ({ ...prev, stock_quantity: parseInt(value) || 0 }))}
                  placeholder="0"
                  required
                />

                <ModernInput
                  label="Min Stock Level"
                  type="number"
                  min="0"
                  value={formData.min_stock_level.toString()}
                  onChange={(value) => setFormData(prev => ({ ...prev, min_stock_level: parseInt(value) || 0 }))}
                  placeholder="0"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Attributes
                </label>
                
                {Object.entries(formData.attributes).map(([key, value]) => (
                  <div key={key} className="flex items-center gap-2 mb-2">
                    <div className="flex-1 text-sm text-gray-900">
                      <strong>{key}:</strong> {value}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeAttribute(key)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}

                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={newAttribute.key}
                      onChange={(e) => setNewAttribute(prev => ({ ...prev, key: e.target.value }))}
                      placeholder="Attribute name"
                      className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    />
                    <input
                      type="text"
                      value={newAttribute.value}
                      onChange={(e) => setNewAttribute(prev => ({ ...prev, value: e.target.value }))}
                      placeholder="Attribute value"
                      className="px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={addAttribute}
                    disabled={!newAttribute.key || !newAttribute.value}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    <Plus className="h-4 w-4" />
                    Add Attribute
                  </button>
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={formData.is_active}
                    onChange={(e) => setFormData(prev => ({ ...prev, is_active: e.target.checked }))}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm font-medium text-gray-700">Active Variant</span>
                </label>
                <p className="text-xs text-gray-500 mt-1">
                  Inactive variants won't be available for selection
                </p>
              </div>
            </div>

            <div className="border-t border-gray-200 px-6 py-4">
              <div className="flex gap-3">
                <ModernButton
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={handleClose}
                  className="flex-1"
                  disabled={isSubmitting}
                >
                  Cancel
                </ModernButton>
                <ModernButton
                  type="submit"
                  variant="primary"
                  size="md"
                  loading={isSubmitting}
                  className="flex-1"
                >
                  {variant ? 'Update Variant' : 'Create Variant'}
                </ModernButton>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
