'use client'

import React, { useState, useEffect } from 'react'
import { Edit, Trash2, Eye, Grid3X3 } from 'lucide-react'
import Table from '../../common/Table'
import { Badge } from '../../ui/Badge'

interface Category {
  id: string
  name: string
  description: string | null
  color: string
  icon: string | null
  is_active: boolean
  created_at: string
}

interface CategoriesTableProps {
  onAddCategory: () => void
  onEditCategory: (category: Category) => void
  onDeleteCategory: (category: Category) => void
  onViewCategory: (category: Category) => void
}

export default function CategoriesTable({ 
  onAddCategory, 
  onEditCategory, 
  onDeleteCategory, 
  onViewCategory 
}: CategoriesTableProps) {
  const [categories, setCategories] = useState<Category[]>([])
  const [filteredCategories, setFilteredCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set())

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const response = await fetch('/api/admin/categories', {
        credentials: 'include'
      })
      
      if (!response.ok) {
        throw new Error('Failed to fetch categories')
      }
      
      const data = await response.json()
      
      if (data.success) {
        setCategories(data.categories)
        setFilteredCategories(data.categories)
      } else {
        throw new Error(data.error || 'Failed to load categories')
      }
    } catch (error) {
      console.error('Error fetching categories:', error)
      setError('Failed to load categories')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteCategory = async (category: Category) => {
    if (!confirm(`Are you sure you want to delete "${category.name}"?`)) {
      return
    }

    try {
      const response = await fetch(`/api/admin/categories/${category.id}`, {
        method: 'DELETE',
        credentials: 'include'
      })
      
      if (!response.ok) {
        throw new Error('Failed to delete category')
      }
      
      const data = await response.json()
      
      if (data.success) {
        await fetchCategories()
        onDeleteCategory(category)
      } else {
        throw new Error(data.error || 'Failed to delete category')
      }
    } catch (error) {
      console.error('Error deleting category:', error)
      alert('Failed to delete category')
    }
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (!query.trim()) {
      setFilteredCategories(categories)
      return
    }

    const filtered = categories.filter(category =>
      category.name.toLowerCase().includes(query.toLowerCase()) ||
      (category.description && category.description.toLowerCase().includes(query.toLowerCase()))
    )
    setFilteredCategories(filtered)
  }

  const handleSelectionChange = (selected: Set<string>) => {
    setSelectedRows(selected)
  }

  const handleBulkDelete = async () => {
    if (selectedRows.size === 0) return
    
    const selectedCategories = filteredCategories.filter(c => selectedRows.has(c.id))
    const confirmMessage = `Are you sure you want to delete ${selectedCategories.length} categor${selectedCategories.length === 1 ? 'y' : 'ies'}?`
    
    if (!confirm(confirmMessage)) return

    try {
      for (const category of selectedCategories) {
        await fetch(`/api/admin/categories/${category.id}`, {
          method: 'DELETE',
          credentials: 'include'
        })
      }
      
      await fetchCategories()
      setSelectedRows(new Set())
    } catch (error) {
      console.error('Error deleting categories:', error)
      alert('Failed to delete some categories')
    }
  }

  return (
    <>
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 m-6">
          <p className="text-red-800">{error}</p>
          <button 
            onClick={fetchCategories}
            className="mt-2 text-red-600 hover:text-red-800 underline"
          >
            Try again
          </button>
        </div>
      )}

      <Table
        columns={[
          {
            accessor: 'name',
            header: 'Category',
            cell: (category: Category) => (
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-${category.color}-100`}>
                  <Grid3X3 className={`h-5 w-5 text-${category.color}-600`} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium text-gray-900 truncate" title={category.name}>
                    {category.name}
                  </div>
                  {category.description && (
                    <div className="text-sm text-gray-500 truncate" title={category.description}>
                      {category.description}
                    </div>
                  )}
                </div>
              </div>
            )
          },
          {
            accessor: 'color',
            header: 'Color',
            cell: (category: Category) => (
              <div className="flex items-center gap-2">
                <div className={`w-6 h-6 rounded-full bg-${category.color}-500 border-2 border-white shadow`}></div>
                <span className="text-sm text-gray-600 capitalize">{category.color}</span>
              </div>
            )
          },
          {
            accessor: 'is_active',
            header: 'Status',
            cell: (category: Category) => (
              <Badge variant={category.is_active ? 'active' : 'inactive'}>
                {category.is_active ? 'Active' : 'Inactive'}
              </Badge>
            )
          },
          {
            accessor: 'created_at',
            header: 'Created',
            cell: (category: Category) => (
              <div className="text-sm text-gray-900">
                {new Date(category.created_at).toLocaleDateString()}
              </div>
            )
          }
        ]}
        data={filteredCategories}
        searchValue={searchQuery}
        onSearch={handleSearch}
        showRowSelector={true}
        rowIdAccessor="id"
        onSelectionChange={handleSelectionChange}
        loading={loading}
        showAddButton={true}
        onAdd={onAddCategory}
        addButtonLabel="Add Category"
        showSerialNumber={true}
        customActionButton={selectedRows.size > 0 ? {
          label: `Delete Selected (${selectedRows.size})`,
          onClick: handleBulkDelete,
          actionType: 'checkout' as const,
          icon: <Trash2 className="h-4 w-4" />
        } : undefined}
        pagination={{
          currentPage: 1,
          totalPages: 1,
          totalItems: filteredCategories.length,
          itemsPerPage: 25,
          onPageChange: () => {}
        }}
        actions={[
          {
            icon: <Eye className="h-4 w-4" />,
            label: 'View Details',
            onClick: onViewCategory,
            color: 'text-blue-600 hover:text-blue-900'
          },
          {
            icon: <Edit className="h-4 w-4" />,
            label: 'Edit',
            onClick: onEditCategory,
            color: 'text-green-600 hover:text-green-900'
          },
          {
            icon: <Trash2 className="h-4 w-4" />,
            label: 'Delete',
            onClick: handleDeleteCategory,
            color: 'text-red-600 hover:text-red-900'
          }
        ]}
        emptyMessage="No categories available. Add your first product category to get started."
      />
    </>
  )
}
