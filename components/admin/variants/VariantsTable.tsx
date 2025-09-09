'use client'

import React, { useState, useEffect } from 'react'
import { Edit, Trash2, Eye, Settings } from 'lucide-react'
import Table from '../../common/Table'
import { Badge } from '../../ui/Badge'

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
  product?: {
    name: string
  }
}

interface VariantsTableProps {
  onAddVariant: () => void
  onEditVariant: (variant: Variant) => void
  onDeleteVariant: (variant: Variant) => void
  onViewVariant: (variant: Variant) => void
}

export default function VariantsTable({ 
  onAddVariant, 
  onEditVariant, 
  onDeleteVariant, 
  onViewVariant 
}: VariantsTableProps) {
  const [variants, setVariants] = useState<Variant[]>([])
  const [filteredVariants, setFilteredVariants] = useState<Variant[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set())

  useEffect(() => {
    fetchVariants()
  }, [])

  const fetchVariants = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const response = await fetch('/api/admin/variants', {
        credentials: 'include'
      })
      
      if (!response.ok) {
        throw new Error('Failed to fetch variants')
      }
      
      const data = await response.json()
      
      if (data.success) {
        setVariants(data.variants)
        setFilteredVariants(data.variants)
      } else {
        throw new Error(data.error || 'Failed to load variants')
      }
    } catch (error) {
      console.error('Error fetching variants:', error)
      setError('Failed to load variants')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteVariant = async (variant: Variant) => {
    if (!confirm(`Are you sure you want to delete "${variant.name}"?`)) {
      return
    }

    try {
      const response = await fetch(`/api/admin/variants/${variant.id}`, {
        method: 'DELETE',
        credentials: 'include'
      })
      
      if (!response.ok) {
        throw new Error('Failed to delete variant')
      }
      
      const data = await response.json()
      
      if (data.success) {
        await fetchVariants()
        onDeleteVariant(variant)
      } else {
        throw new Error(data.error || 'Failed to delete variant')
      }
    } catch (error) {
      console.error('Error deleting variant:', error)
      alert('Failed to delete variant')
    }
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (!query.trim()) {
      setFilteredVariants(variants)
      return
    }

    const filtered = variants.filter(variant =>
      variant.name.toLowerCase().includes(query.toLowerCase()) ||
      variant.sku.toLowerCase().includes(query.toLowerCase()) ||
      (variant.product?.name && variant.product.name.toLowerCase().includes(query.toLowerCase()))
    )
    setFilteredVariants(filtered)
  }

  const handleSelectionChange = (selected: Set<string>) => {
    setSelectedRows(selected)
  }

  const handleBulkDelete = async () => {
    if (selectedRows.size === 0) return
    
    const selectedVariants = filteredVariants.filter(v => selectedRows.has(v.id))
    const confirmMessage = `Are you sure you want to delete ${selectedVariants.length} variant${selectedVariants.length === 1 ? '' : 's'}?`
    
    if (!confirm(confirmMessage)) return

    try {
      for (const variant of selectedVariants) {
        await fetch(`/api/admin/variants/${variant.id}`, {
          method: 'DELETE',
          credentials: 'include'
        })
      }
      
      await fetchVariants()
      setSelectedRows(new Set())
    } catch (error) {
      console.error('Error deleting variants:', error)
      alert('Failed to delete some variants')
    }
  }

  return (
    <>
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 m-6">
          <p className="text-red-800">{error}</p>
          <button 
            onClick={fetchVariants}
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
            header: 'Variant',
            cell: (variant: Variant) => (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Settings className="h-5 w-5 text-indigo-600" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium text-gray-900 truncate" title={variant.name}>
                    {variant.name}
                  </div>
                  <div className="text-sm text-gray-500 truncate" title={`SKU: ${variant.sku}`}>
                    SKU: {variant.sku}
                  </div>
                  {variant.product && (
                    <div className="text-xs text-gray-400 truncate" title={`Product: ${variant.product.name}`}>
                      Product: {variant.product.name}
                    </div>
                  )}
                </div>
              </div>
            )
          },
          {
            accessor: 'price',
            header: 'Price',
            cell: (variant: Variant) => (
              <div className="text-sm">
                <div className="font-semibold text-gray-900">${variant.price.toFixed(2)}</div>
                <div className="text-xs text-gray-500">Cost: ${variant.cost_price.toFixed(2)}</div>
              </div>
            )
          },
          {
            accessor: 'stock_quantity',
            header: 'Stock',
            cell: (variant: Variant) => {
              const isLowStock = variant.stock_quantity <= variant.min_stock_level
              return (
                <div className="text-center">
                  <div className={`text-lg font-semibold ${isLowStock ? 'text-red-600' : 'text-gray-900'}`}>
                    {variant.stock_quantity}
                  </div>
                  <div className="text-xs text-gray-500">Min: {variant.min_stock_level}</div>
                  {isLowStock && (
                    <div className="text-xs text-red-500 font-medium">Low Stock</div>
                  )}
                </div>
              )
            }
          },
          {
            accessor: 'attributes',
            header: 'Attributes',
            cell: (variant: Variant) => (
              <div className="text-sm">
                {Object.keys(variant.attributes).length > 0 ? (
                  <div className="flex flex-wrap gap-1">
                    {Object.entries(variant.attributes).slice(0, 2).map(([key, value]) => (
                      <Badge key={key} variant="info">
                        {key}: {String(value)}
                      </Badge>
                    ))}
                    {Object.keys(variant.attributes).length > 2 && (
                      <Badge variant="gray">
                        +{Object.keys(variant.attributes).length - 2} more
                      </Badge>
                    )}
                  </div>
                ) : (
                  <Badge variant="gray">No attributes</Badge>
                )}
              </div>
            )
          },
          {
            accessor: 'is_active',
            header: 'Status',
            cell: (variant: Variant) => (
              <Badge variant={variant.is_active ? 'active' : 'inactive'}>
                {variant.is_active ? 'Active' : 'Inactive'}
              </Badge>
            )
          }
        ]}
        data={filteredVariants}
        searchValue={searchQuery}
        onSearch={handleSearch}
        showRowSelector={true}
        rowIdAccessor="id"
        onSelectionChange={handleSelectionChange}
        loading={loading}
        showAddButton={true}
        onAdd={onAddVariant}
        addButtonLabel="Add Variant"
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
          totalItems: filteredVariants.length,
          itemsPerPage: 25,
          onPageChange: () => {}
        }}
        actions={[
          {
            icon: <Eye className="h-4 w-4" />,
            label: 'View Details',
            onClick: onViewVariant,
            color: 'text-blue-600 hover:text-blue-900'
          },
          {
            icon: <Edit className="h-4 w-4" />,
            label: 'Edit',
            onClick: onEditVariant,
            color: 'text-green-600 hover:text-green-900'
          },
          {
            icon: <Trash2 className="h-4 w-4" />,
            label: 'Delete',
            onClick: handleDeleteVariant,
            color: 'text-red-600 hover:text-red-900'
          }
        ]}
        emptyMessage="No variants available. Add your first product variant to get started."
      />
    </>
  )
}
