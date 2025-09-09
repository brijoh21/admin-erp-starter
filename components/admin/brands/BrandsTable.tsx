'use client'

import React, { useState, useEffect } from 'react'
import { Edit, Trash2, Eye, Crown, Globe } from 'lucide-react'
import Table from '../../common/Table'
import { Badge } from '../../ui/Badge'

interface Brand {
  id: string
  name: string
  description: string | null
  logo_url: string | null
  website_url: string | null
  is_active: boolean
  created_at: string
}

interface BrandsTableProps {
  onAddBrand: () => void
  onEditBrand: (brand: Brand) => void
  onDeleteBrand: (brand: Brand) => void
  onViewBrand: (brand: Brand) => void
}

export default function BrandsTable({ 
  onAddBrand, 
  onEditBrand, 
  onDeleteBrand, 
  onViewBrand 
}: BrandsTableProps) {
  const [brands, setBrands] = useState<Brand[]>([])
  const [filteredBrands, setFilteredBrands] = useState<Brand[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set())
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(25)

  useEffect(() => {
    fetchBrands()
  }, [])

  const fetchBrands = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/admin/brands')
      if (!response.ok) {
        throw new Error('Failed to fetch brands')
      }
      const result = await response.json()
      setBrands(result.data || [])
      setFilteredBrands(result.data || [])
    } catch (error) {
      console.error('Error fetching brands:', error)
      setError('Failed to load brands')
    } finally {
      setLoading(false)
    }
  }

  // Search functionality
  const handleSearch = (query: string) => {
    setSearchQuery(query)
    const filtered = brands.filter(brand =>
      brand.name.toLowerCase().includes(query.toLowerCase()) ||
      (brand.description && brand.description.toLowerCase().includes(query.toLowerCase())) ||
      (brand.website_url && brand.website_url.toLowerCase().includes(query.toLowerCase()))
    )
    setFilteredBrands(filtered)
  }

  // Selection handling
  const handleSelectionChange = (selected: Set<string>) => {
    setSelectedRows(selected)
  }

  // Bulk actions
  const handleBulkDelete = async () => {
    if (selectedRows.size === 0) return
    
    const selectedBrands = filteredBrands.filter(b => selectedRows.has(b.id))
    const confirmMessage = `Are you sure you want to delete ${selectedBrands.length} brand(s)?`
    
    if (!confirm(confirmMessage)) return

    try {
      // Delete each selected brand
      for (const brand of selectedBrands) {
        await fetch(`/api/admin/brands/${brand.id}`, {
          method: 'DELETE',
          credentials: 'include'
        })
      }
      
      // Refresh the brands list
      await fetchBrands()
      setSelectedRows(new Set())
    } catch (error) {
      console.error('Error deleting brands:', error)
      alert('Failed to delete some brands')
    }
  }

  // Export handlers
  const handleExportCSV = () => {
    // Convert brands to CSV
    const headers = ['Name', 'Description', 'Website', 'Status']
    const csvContent = [
      headers.join(','),
      ...filteredBrands.map(brand => [
        `"${brand.name}"`,
        `"${brand.description || ''}"`,
        brand.website_url || '',
        brand.is_active ? 'Active' : 'Inactive'
      ].join(','))
    ].join('\n')
    
    // Download CSV
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `brands-${new Date().toISOString().split('T')[0]}.csv`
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
  const totalItems = filteredBrands.length
  const totalPages = Math.ceil(totalItems / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedBrands = filteredBrands.slice(startIndex, endIndex)

  return (
    <>
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 m-6">
          <p className="text-red-800">{error}</p>
          <button 
            onClick={fetchBrands}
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
            header: 'Brand',
            cell: (brand: Brand) => (
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Crown className="h-5 w-5 text-amber-600" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium text-gray-900 truncate" title={brand.name}>
                    {brand.name}
                  </div>
                  {brand.description && (
                    <div className="text-sm text-gray-500 truncate" title={brand.description}>
                      {brand.description}
                    </div>
                  )}
                </div>
              </div>
            )
          },
          {
            accessor: 'website_url',
            header: 'Website',
            cell: (brand: Brand) => (
              brand.website_url ? (
                <a 
                  href={brand.website_url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800 text-sm"
                >
                  <Globe className="h-4 w-4" />
                  Visit Site
                </a>
              ) : (
                <span className="text-gray-400 text-sm">No website</span>
              )
            )
          },
          {
            accessor: 'created_at',
            header: 'Created',
            cell: (brand: Brand) => (
              <div className="text-sm text-gray-600">
                {new Date(brand.created_at).toLocaleDateString()}
              </div>
            )
          },
          {
            accessor: 'is_active',
            header: 'Status',
            cell: (brand: Brand) => (
              <Badge variant={brand.is_active ? 'active' : 'inactive'}>
                {brand.is_active ? 'Active' : 'Inactive'}
              </Badge>
            )
          }
        ]}
        data={paginatedBrands}
        searchValue={searchQuery}
        onSearch={handleSearch}
        showRowSelector={true}
        rowIdAccessor="id"
        onSelectionChange={handleSelectionChange}
        loading={loading}
        showAddButton={true}
        onAdd={onAddBrand}
        addButtonLabel="Add Brand"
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
            onClick: onViewBrand,
            color: 'text-blue-600 hover:text-blue-900'
          },
          {
            icon: <Edit className="h-4 w-4" />,
            label: 'Edit',
            onClick: onEditBrand,
            color: 'text-green-600 hover:text-green-900'
          },
          {
            icon: <Trash2 className="h-4 w-4" />,
            label: 'Delete',
            onClick: onDeleteBrand,
            color: 'text-red-600 hover:text-red-900'
          }
        ]}
      />
    </>
  )
}
