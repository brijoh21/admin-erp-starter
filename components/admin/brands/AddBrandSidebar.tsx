'use client'

import React, { useState, useEffect } from 'react'
import { Crown } from 'lucide-react'
import BaseSidebar from '@/components/admin/shared/BaseSidebar'
import { ModernInput } from '@/components/ui/modern-input'
import { CustomCheckbox } from '@/components/ui/custom-checkbox'

interface Brand {
  id: string
  name: string
  description: string | null
  logo_url: string | null
  website_url: string | null
  is_active: boolean
  created_at: string
}

interface AddBrandSidebarProps {
  isOpen: boolean
  onClose: () => void
  brand?: Brand | null
}

export default function AddBrandSidebar({ isOpen, onClose, brand }: AddBrandSidebarProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    logo_url: '',
    website_url: '',
    is_active: true
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (brand) {
      setFormData({
        name: brand.name,
        description: brand.description || '',
        logo_url: brand.logo_url || '',
        website_url: brand.website_url || '',
        is_active: brand.is_active
      })
    } else {
      setFormData({
        name: '',
        description: '',
        logo_url: '',
        website_url: '',
        is_active: true
      })
    }
    setError('')
  }, [brand, isOpen])

  const validateForm = () => {
    if (!formData.name.trim()) {
      setError('Brand name is required')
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
      const url = brand ? `/api/admin/brands/${brand.id}` : '/api/admin/brands'
      const method = brand ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to save brand')
      }

      // Reset form and close sidebar
      setFormData({
        name: '',
        description: '',
        logo_url: '',
        website_url: '',
        is_active: true
      })
      onClose()
      
      // Trigger page refresh
      window.location.reload()
    } catch (error) {
      console.error('Error saving brand:', error)
      setError(error instanceof Error ? error.message : 'Failed to save brand')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    setFormData({
      name: '',
      description: '',
      logo_url: '',
      website_url: '',
      is_active: true
    })
    setError('')
    onClose()
  }

  return (
    <BaseSidebar
      isOpen={isOpen}
      onClose={handleClose}
      title={brand ? 'Edit Brand' : 'Add New Brand'}
      subtitle={brand ? 'Update brand information' : 'Create a new brand for your products'}
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
      submitLabel={brand ? 'Update Brand' : 'Create Brand'}
      className="w-[600px]"
      icon={<Crown className="h-5 w-5 text-amber-600" />}
    >
      <div className="space-y-6">
        {error && (
          <div className="rounded-lg bg-red-50 border border-red-200 p-4">
            <p className="text-sm text-red-800">{error}</p>
          </div>
        )}

        <ModernInput
          label="Brand Name"
          type="text"
          value={formData.name}
          onChange={(value) => setFormData(prev => ({ ...prev, name: value }))}
          placeholder="Enter brand name"
          required
        />

        <ModernInput
          label="Description"
          type="textarea"
          value={formData.description}
          onChange={(value) => setFormData(prev => ({ ...prev, description: value }))}
          placeholder="Brand description (optional)"
          rows={3}
        />

        <ModernInput
          label="Logo URL"
          type="url"
          value={formData.logo_url}
          onChange={(value) => setFormData(prev => ({ ...prev, logo_url: value }))}
          placeholder="https://example.com/logo.png (optional)"
        />

        <ModernInput
          label="Website URL"
          type="url"
          value={formData.website_url}
          onChange={(value) => setFormData(prev => ({ ...prev, website_url: value }))}
          placeholder="https://brand-website.com (optional)"
        />

        <div>
          <label className="flex items-center gap-3">
            <CustomCheckbox
              checked={formData.is_active}
              onChange={(checked) => setFormData(prev => ({ ...prev, is_active: checked }))}
            />
            <span className="text-sm font-medium text-gray-700">Active Brand</span>
          </label>
          <p className="text-xs text-gray-500 mt-1">
            Inactive brands won't be available for product selection
          </p>
        </div>
      </div>
    </BaseSidebar>
  )
}
