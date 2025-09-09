'use client'

import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { ModernInput, ModernButton } from '@/components/ui/modern-input'

interface Category {
  id: string
  name: string
  description: string | null
  color: string
  icon: string | null
  is_active: boolean
  created_at: string
}

interface AddCategorySidebarProps {
  isOpen: boolean
  onClose: () => void
  category?: Category | null
}

const COLOR_OPTIONS = [
  { value: 'blue', label: 'Blue', color: 'bg-blue-500' },
  { value: 'purple', label: 'Purple', color: 'bg-purple-500' },
  { value: 'green', label: 'Green', color: 'bg-green-500' },
  { value: 'red', label: 'Red', color: 'bg-red-500' },
  { value: 'orange', label: 'Orange', color: 'bg-orange-500' },
  { value: 'pink', label: 'Pink', color: 'bg-pink-500' },
  { value: 'indigo', label: 'Indigo', color: 'bg-indigo-500' },
  { value: 'yellow', label: 'Yellow', color: 'bg-yellow-500' }
]

export default function AddCategorySidebar({ isOpen, onClose, category }: AddCategorySidebarProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    color: 'blue',
    is_active: true
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (category) {
      setFormData({
        name: category.name,
        description: category.description || '',
        color: category.color,
        is_active: category.is_active
      })
    } else {
      setFormData({
        name: '',
        description: '',
        color: 'blue',
        is_active: true
      })
    }
    setError('')
  }, [category, isOpen])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')

    try {
      const url = category 
        ? `/api/admin/categories/${category.id}`
        : '/api/admin/categories'
      
      const method = category ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(formData)
      })

      if (!response.ok) {
        throw new Error('Failed to save category')
      }

      const data = await response.json()
      
      if (data.success) {
        onClose()
        window.location.reload() // Refresh to show updated data
      } else {
        throw new Error(data.error || 'Failed to save category')
      }
    } catch (error) {
      console.error('Error saving category:', error)
      setError(error instanceof Error ? error.message : 'Failed to save category')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    setFormData({
      name: '',
      description: '',
      color: 'blue',
      is_active: true
    })
    setError('')
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={handleClose} />
      
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-xl">
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                {category ? 'Edit Category' : 'Add New Category'}
              </h2>
              <p className="text-sm text-gray-600">
                {category ? 'Update category information' : 'Create a new product category'}
              </p>
            </div>
            <button
              onClick={handleClose}
              className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-1 flex-col">
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
              {error && (
                <div className="rounded-lg bg-red-50 border border-red-200 p-4">
                  <p className="text-sm text-red-800">{error}</p>
                </div>
              )}

              <ModernInput
                label="Category Name"
                type="text"
                value={formData.name}
                onChange={(value) => setFormData(prev => ({ ...prev, name: value }))}
                placeholder="Enter category name"
                required
              />

              <ModernInput
                label="Description"
                type="textarea"
                value={formData.description}
                onChange={(value) => setFormData(prev => ({ ...prev, description: value }))}
                placeholder="Enter category description (optional)"
                rows={3}
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Category Color
                </label>
                <div className="grid grid-cols-4 gap-3">
                  {COLOR_OPTIONS.map((colorOption) => (
                    <button
                      key={colorOption.value}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, color: colorOption.value }))}
                      className={`relative flex flex-col items-center p-3 rounded-lg border-2 transition-all ${
                        formData.color === colorOption.value
                          ? 'border-gray-900 bg-gray-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className={`w-6 h-6 rounded-full ${colorOption.color} mb-1`} />
                      <span className="text-xs text-gray-600">{colorOption.label}</span>
                      {formData.color === colorOption.value && (
                        <div className="absolute top-1 right-1 w-3 h-3 bg-gray-900 rounded-full" />
                      )}
                    </button>
                  ))}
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
                  <span className="text-sm font-medium text-gray-700">Active Category</span>
                </label>
                <p className="text-xs text-gray-500 mt-1">
                  Inactive categories won't be available for selection
                </p>
              </div>
            </div>

            {/* Footer */}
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
                  {category ? 'Update Category' : 'Create Category'}
                </ModernButton>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}