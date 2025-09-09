'use client'

import React, { useState, useEffect } from 'react'
import { Edit, Trash2, Eye, Archive, Package, MapPin } from 'lucide-react'
import Table from '../../common/Table'
import { Badge } from '../../ui/Badge'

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

interface InventoryTableProps {
  onAddAdjustment: () => void
  onEditInventory: (inventory: InventoryItem) => void
  onDeleteInventory: (inventory: InventoryItem) => void
  onViewInventory: (inventory: InventoryItem) => void
}

export default function InventoryTable({ 
  onAddAdjustment, 
  onEditInventory, 
  onDeleteInventory, 
  onViewInventory 
}: InventoryTableProps) {
  const [inventory, setInventory] = useState<InventoryItem[]>([])
  const [filteredInventory, setFilteredInventory] = useState<InventoryItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set())
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(25)

  useEffect(() => {
    fetchInventory()
  }, [])

  const fetchInventory = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/admin/inventory')
      if (!response.ok) {
        throw new Error('Failed to fetch inventory')
      }
      const result = await response.json()
      setInventory(result.data || [])
      setFilteredInventory(result.data || [])
    } catch (error) {
      console.error('Error fetching inventory:', error)
      setError('Failed to load inventory')
    } finally {
      setLoading(false)
    }
  }

  // Search functionality
  const handleSearch = (query: string) => {
    setSearchQuery(query)
    const filtered = inventory.filter(item =>
      item.location.toLowerCase().includes(query.toLowerCase()) ||
      (item.product?.name && item.product.name.toLowerCase().includes(query.toLowerCase())) ||
      (item.product?.sku && item.product.sku.toLowerCase().includes(query.toLowerCase()))
    )
    setFilteredInventory(filtered)
  }

  // Selection handling
  const handleSelectionChange = (selected: Set<string>) => {
    setSelectedRows(selected)
  }

  // Bulk actions
  const handleBulkDelete = async () => {
    if (selectedRows.size === 0) return
    
    const selectedItems = filteredInventory.filter(i => selectedRows.has(i.id))
    const confirmMessage = `Are you sure you want to delete ${selectedItems.length} inventory record(s)?`
    
    if (!confirm(confirmMessage)) return

    try {
      // Delete each selected inventory record
      for (const item of selectedItems) {
        await fetch(`/api/admin/inventory/${item.id}`, {
          method: 'DELETE',
          credentials: 'include'
        })
      }
      
      // Refresh the inventory list
      await fetchInventory()
      setSelectedRows(new Set())
    } catch (error) {
      console.error('Error deleting inventory:', error)
      alert('Failed to delete some inventory records')
    }
  }

  // Export handlers
  const handleExportCSV = () => {
    // Convert inventory to CSV
    const headers = ['Product', 'SKU', 'Location', 'On Hand', 'Reserved', 'Available', 'Reorder Point', 'Max Stock', 'Last Counted', 'Last Restocked']
    const csvContent = [
      headers.join(','),
      ...filteredInventory.map(item => [
        `"${item.product?.name || 'Unknown Product'}"`,
        item.product?.sku || '',
        `"${item.location}"`,
        item.quantity_on_hand,
        item.quantity_reserved,
        item.quantity_available,
        item.reorder_point,
        item.max_stock_level,
        item.last_counted_at ? new Date(item.last_counted_at).toLocaleDateString() : '',
        item.last_restocked_at ? new Date(item.last_restocked_at).toLocaleDateString() : ''
      ].join(','))
    ].join('\n')
    
    // Download CSV
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `inventory-${new Date().toISOString().split('T')[0]}.csv`
    a.click()
    window.URL.revokeObjectURL(url)
  }

  const handleImportCSV = () => {
    // Create file input
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.csv'
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = (e) => {
          const csvContent = e.target?.result as string
          console.log('CSV content:', csvContent)
          // TODO: Implement CSV parsing and import logic
          alert('CSV import functionality will be implemented')
        }
        reader.readAsText(file)
      }
    }
    input.click()
  }

  // Pagination handlers
  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage)
    setCurrentPage(1) // Reset to first page
  }

  // Calculate pagination values
  const totalItems = filteredInventory.length
  const totalPages = Math.ceil(totalItems / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedInventory = filteredInventory.slice(startIndex, endIndex)

  // Get stock status for an item
  const getStockStatus = (item: InventoryItem) => {
    if (item.quantity_available <= 0) {
      return { variant: 'error' as const, label: 'Out of Stock' }
    } else if (item.quantity_available <= item.reorder_point) {
      return { variant: 'warning' as const, label: 'Low Stock' }
    } else {
      return { variant: 'success' as const, label: 'In Stock' }
    }
  }

  return (
    <>
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 m-6">
          <p className="text-red-800">{error}</p>
          <button 
            onClick={fetchInventory}
            className="mt-2 text-red-600 hover:text-red-800 underline"
          >
            Try again
          </button>
        </div>
      )}

      <Table
        columns={[
          {
            accessor: 'product_id',
            header: 'Product',
            cell: (item: InventoryItem) => (
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Package className="h-5 w-5 text-blue-600" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium text-gray-900 truncate" title={item.product?.name}>
                    {item.product?.name || 'Unknown Product'}
                  </div>
                  {item.product?.sku && (
                    <div className="text-sm text-gray-500 truncate" title={`SKU: ${item.product.sku}`}>
                      SKU: {item.product.sku}
                    </div>
                  )}
                </div>
              </div>
            )
          },
          {
            accessor: 'location',
            header: 'Location',
            cell: (item: InventoryItem) => (
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-gray-400" />
                <span className="text-sm font-medium text-gray-900">{item.location}</span>
              </div>
            )
          },
          {
            accessor: 'quantity_on_hand',
            header: 'On Hand',
            cell: (item: InventoryItem) => (
              <div className="text-sm font-medium text-gray-900">
                {item.quantity_on_hand.toLocaleString()}
              </div>
            )
          },
          {
            accessor: 'quantity_reserved',
            header: 'Reserved',
            cell: (item: InventoryItem) => (
              <div className="text-sm text-gray-600">
                {item.quantity_reserved.toLocaleString()}
              </div>
            )
          },
          {
            accessor: 'quantity_available',
            header: 'Available',
            cell: (item: InventoryItem) => {
              const status = getStockStatus(item)
              return (
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-900">
                    {item.quantity_available.toLocaleString()}
                  </span>
                  <Badge variant={status.variant}>{status.label}</Badge>
                </div>
              )
            }
          },
          {
            accessor: 'reorder_point',
            header: 'Reorder Point',
            cell: (item: InventoryItem) => (
              <div className="text-sm text-gray-600">
                {item.reorder_point.toLocaleString()}
              </div>
            )
          },
          {
            accessor: 'last_counted_at',
            header: 'Last Counted',
            cell: (item: InventoryItem) => (
              <div className="text-sm text-gray-600">
                {item.last_counted_at 
                  ? new Date(item.last_counted_at).toLocaleDateString()
                  : 'Never'
                }
              </div>
            )
          }
        ]}
        data={paginatedInventory}
        searchValue={searchQuery}
        onSearch={handleSearch}
        showRowSelector={true}
        rowIdAccessor="id"
        onSelectionChange={handleSelectionChange}
        loading={loading}
        showAddButton={true}
        onAdd={onAddAdjustment}
        addButtonLabel="Stock Adjustment"
        showSerialNumber={true}
        // Export/Import functionality
        onExportCSV={handleExportCSV}
        showImportButton={true}
        onImportCSV={handleImportCSV}
        customActionButton={selectedRows.size > 0 ? {
          label: `Delete Selected (${selectedRows.size})`,
          onClick: handleBulkDelete,
          actionType: 'checkout' as const,
          icon: <Trash2 className="h-4 w-4" />
        } : undefined}
        pagination={{
          currentPage: currentPage,
          totalPages: totalPages,
          totalItems: totalItems,
          itemsPerPage: itemsPerPage,
          onPageChange: handlePageChange,
          onItemsPerPageChange: handleItemsPerPageChange,
          itemsPerPageOptions: [25, 50, 100, 250, 500]
        }}
        actions={[
          {
            icon: <Eye className="h-4 w-4" />,
            label: 'View Details',
            onClick: onViewInventory,
            color: 'text-blue-600 hover:text-blue-900'
          },
          {
            icon: <Edit className="h-4 w-4" />,
            label: 'Adjust Stock',
            onClick: onEditInventory,
            color: 'text-green-600 hover:text-green-900'
          },
          {
            icon: <Trash2 className="h-4 w-4" />,
            label: 'Delete',
            onClick: onDeleteInventory,
            color: 'text-red-600 hover:text-red-900'
          }
        ]}
      />
    </>
  )
}
