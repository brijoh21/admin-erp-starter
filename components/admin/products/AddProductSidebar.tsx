'use client'

import React, { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { ModernInput, ModernButton } from '@/components/ui/modern-input'

interface Category {
  id: string
  name: string
  color: string
}

interface AddProductSidebarProps {
  isOpen: boolean
  onClose: () => void
  onProductAdded: () => void
}


export default function AddProductSidebar({ isOpen, onClose, onProductAdded }: AddProductSidebarProps) {
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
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
  
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const generateSku = (name: string) => {
    return name
      .toUpperCase()
      .replace(/[^A-Z0-9\s]/g, '')
      .replace(/\s+/g, '')
      .substring(0, 8)
      + Math.random().toString(36).substring(2, 6).toUpperCase()
  }

  const handleNameChange = (value: string) => {
    setFormData(prev => ({
      ...prev,
      name: value,
      sku: prev.sku || generateSku(value)
    }))
  }


  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required'
    }

    if (!formData.sku.trim()) {
      newErrors.sku = 'SKU is required'
    }

    if (!formData.category.trim()) {
      newErrors.category = 'Category is required'
    }

    if (!formData.price || parseFloat(formData.price) <= 0) {
      newErrors.price = 'Valid price is required'
    }

    if (!formData.cost_price || parseFloat(formData.cost_price) <= 0) {
      newErrors.cost_price = 'Valid cost price is required'
    }

    if (parseFloat(formData.cost_price) > parseFloat(formData.price)) {
      newErrors.cost_price = 'Cost price cannot be higher than selling price'
    }

    if (!formData.stock_quantity || parseInt(formData.stock_quantity) < 0) {
      newErrors.stock_quantity = 'Valid stock quantity is required'
    }

    if (!formData.min_stock_level || parseInt(formData.min_stock_level) < 0) {
      newErrors.min_stock_level = 'Valid minimum stock level is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/admin/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(formData)
      })
      
      if (!response.ok) {
        throw new Error('Failed to create product')
      }
      
      const data = await response.json()
      
      if (data.success) {
        // Reset form
        setFormData({
          name: '',
          slug: '',
          doc_url: '',
          repo_provider: 'github',
          repo_slug: '',
          repo_branch: 'main',
          is_active: true
        })
        setGithubInfo(null)
        setErrors({})
        
        onProductAdded()
        onClose()
      } else {
        throw new Error(data.error || 'Failed to create product')
      }
      
    } catch (error) {
      console.error('Error creating product:', error)
      alert('Failed to create product. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/30 backdrop-blur-sm transition-opacity z-40"
        onClick={onClose}
      />

      <div className="fixed right-0 top-0 h-screen bg-white shadow-2xl w-[480px] transform transition-transform duration-300 ease-in-out z-50">
        <form onSubmit={handleSubmit} className="h-full flex flex-col">
          {/* Header with light grey background */}
          <div className="bg-gray-50 px-6 py-5 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Package className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Add New Product</h2>
                  <p className="text-sm text-gray-500">Create a new product for your platform</p>
                </div>
              </div>
              <button 
                type="button"
                className="text-gray-400 hover:text-gray-600 p-2 hover:bg-gray-100 rounded-lg transition-colors"
                onClick={onClose}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
            {/* Product Name */}
            <div>
              <ModernInput
                label="Product Name"
                value={formData.name}
                onChange={(value) => handleNameChange(value)}
                placeholder="e.g., QR Menu SaaS"
                required
                error={errors.name}
              />
            </div>

            {/* Product Slug */}
            <div>
              <ModernInput
                label="Product Slug"
                value={formData.slug}
                onChange={(value) => handleInputChange('slug', value)}
                placeholder="e.g., qr-menu-saas"
                required
                error={errors.slug}
                infoText="URL-friendly identifier for your product"
              />
            </div>

            {/* Documentation URL */}
            <div>
              <ModernInput
                label="Documentation URL"
                value={formData.doc_url}
                onChange={(value) => handleInputChange('doc_url', value)}
                placeholder="https://docs.example.com/your-product"
                type="url"
                infoText="Link to your product documentation"
              />
            </div>

            {/* Repository Provider */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Repository Provider
              </label>
              <select
                value={formData.repo_provider}
                onChange={(e) => handleInputChange('repo_provider', e.target.value)}
                className="w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all duration-200"
              >
                <option value="github">GitHub</option>
                <option value="gitlab">GitLab</option>
              </select>
            </div>

            {/* Repository Slug */}
            <div>
              <ModernInput
                label="Repository Slug"
                value={formData.repo_slug}
                onChange={(value) => {
                  handleInputChange('repo_slug', value)
                  if (formData.repo_provider === 'github') {
                    validateGitHubRepo(value)
                  }
                }}
                placeholder="username/repository-name"
                required
                error={errors.repo_slug}
                infoText="GitHub repository in format 'owner/repo'"
                icon={formData.repo_provider === 'github' ? <Github className="h-4 w-4" /> : undefined}
              />
              
              {/* GitHub Validation */}
              {formData.repo_provider === 'github' && formData.repo_slug && (
                <div className="mt-2">
                  {validatingRepo ? (
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <div className="w-4 h-4 border-2 border-green-500 border-t-transparent rounded-full animate-spin" />
                      Validating repository...
                    </div>
                  ) : githubInfo ? (
                    <div className={`flex items-center gap-2 text-sm ${
                      githubInfo.exists && githubInfo.isPublic ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {githubInfo.exists && githubInfo.isPublic ? (
                        <CheckCircle className="h-4 w-4" />
                      ) : (
                        <AlertCircle className="h-4 w-4" />
                      )}
                      {githubInfo.exists && githubInfo.isPublic ? (
                        <span>Repository is valid and public</span>
                      ) : (
                        <span>Repository not found or not public</span>
                      )}
                    </div>
                  ) : null}
                </div>
              )}
            </div>

            {/* Repository Branch */}
            <div>
              <ModernInput
                label="Repository Branch"
                value={formData.repo_branch}
                onChange={(value) => handleInputChange('repo_branch', value)}
                placeholder="main"
                required
                infoText="Branch to use for installations"
              />
            </div>

            {/* Active Status */}
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="is_active"
                checked={formData.is_active}
                onChange={(e) => handleInputChange('is_active', e.target.checked)}
                className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
              />
              <label htmlFor="is_active" className="text-sm font-medium text-gray-700">
                Product is active
              </label>
            </div>
          </div>

          {/* Sticky Footer */}
          <div className="border-t border-gray-200 px-6 py-4 bg-white">
            <div className="flex items-center justify-end gap-3">
              <CancelButton onClick={onClose} />
              <SaveButton 
                type="submit"
                disabled={loading}
                loading={loading}
              >
                Create Product
              </SaveButton>
            </div>
          </div>
        </form>
      </div>
    </>
  )
}
