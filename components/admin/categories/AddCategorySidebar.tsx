'use client'

import { useState, useEffect } from 'react'
import BaseSidebar from '@/components/admin/shared/BaseSidebar'
import { ModernInput } from '@/components/ui/modern-input'
import { CustomCheckbox } from '@/components/ui/custom-checkbox'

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

  return (
    <BaseSidebar
      isOpen={isOpen}
      onClose={onClose}
      title={category ? 'Edit Category' : 'Add New Category'}
      subtitle={category ? 'Update category information' : 'Create a new product category'}
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
      submitLabel={category ? 'Update Category' : 'Create Category'}
      className="w-[600px]"
    >
      <div className="space-y-6">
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
          <label className="flex items-center gap-3">
            <CustomCheckbox
              checked={formData.is_active}
              onChange={(checked) => setFormData(prev => ({ ...prev, is_active: checked }))}
            />
            <span className="text-sm font-medium text-gray-700">Active Category</span>
          </label>
          <p className="text-xs text-gray-500 mt-1">
            Inactive categories won't be available for selection
          </p>
        </div>
      </div>
    </BaseSidebar>
  )
}