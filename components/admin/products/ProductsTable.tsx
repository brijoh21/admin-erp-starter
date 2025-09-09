'use client'

import React, { useState, useEffect } from 'react'
import { Edit, Trash2, Eye, Package } from 'lucide-react'
import Table from '../../common/Table'
import { Badge } from '../../ui/Badge'
// Database operations moved to API routes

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
  brand_id: string | null
  is_active: boolean
  created_at: string
  brand?: {
    name: string
  }
  [key: string]: unknown // Add index signature
}

interface ProductsTableProps {
  onAddProduct: () => void
  onEditProduct: (product: Product) => void
  onDeleteProduct: (product: Product) => void
  onViewProduct: (product: Product) => void
}

export default function ProductsTable({ 
  onAddProduct, 
  onEditProduct, 
  onDeleteProduct, 
  onViewProduct 
}: ProductsTableProps) {
  const [products, setProducts] = useState<Product[]>([])
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set())
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(25)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const response = await fetch('/api/admin/products', {
        credentials: 'include'
      })
      
      if (!response.ok) {
        throw new Error('Failed to fetch products')
      }
      
      const data = await response.json()
      
      if (data.success) {
        setProducts(data.data)
        setFilteredProducts(data.data)
      } else {
        throw new Error(data.error || 'Failed to load products')
      }
    } catch (error) {
      console.error('Error fetching products:', error)
      setError('Failed to load products')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteProduct = async (product: Product) => {
    if (!confirm(`Are you sure you want to delete "${product.name}"? This will also delete all versions and licenses.`)) {
      return
    }

    try {
      const response = await fetch(`/api/admin/products/${product.id}`, {
        method: 'DELETE',
        credentials: 'include'
      })
      
      if (!response.ok) {
        throw new Error('Failed to delete product')
      }
      
      const data = await response.json()
      
      if (data.success) {
        // Refresh the products list
        await fetchProducts()
        // Call the parent handler for any additional logic
        onDeleteProduct(product)
      } else {
        throw new Error(data.error || 'Failed to delete product')
      }
    } catch (error) {
      console.error('Error deleting product:', error)
      alert('Failed to delete product')
    }
  }

  // Search functionality
  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (!query.trim()) {
      setFilteredProducts(products)
      return
    }

    const filtered = products.filter(product =>
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.sku.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase()) ||
      (product.supplier && product.supplier.toLowerCase().includes(query.toLowerCase()))
    )
    setFilteredProducts(filtered)
  }

  // Selection handling
  const handleSelectionChange = (selected: Set<string>) => {
    setSelectedRows(selected)
  }

  // Bulk actions
  const handleBulkDelete = async () => {
    if (selectedRows.size === 0) return
    
    const selectedProducts = filteredProducts.filter(p => selectedRows.has(p.id))
    const confirmMessage = `Are you sure you want to delete ${selectedProducts.length} product(s)? This will also delete all versions and licenses.`
    
    if (!confirm(confirmMessage)) return

    try {
      // Delete each selected product
      for (const product of selectedProducts) {
        await fetch(`/api/admin/products/${product.id}`, {
          method: 'DELETE',
          credentials: 'include'
        })
      }
      
      // Refresh the products list
      await fetchProducts()
      setSelectedRows(new Set())
    } catch (error) {
      console.error('Error deleting products:', error)
      alert('Failed to delete some products')
    }
  }

  // Export handlers
  const handleExportCSV = () => {
    // Convert products to CSV
    const headers = ['Name', 'SKU', 'Category', 'Price', 'Cost Price', 'Stock', 'Min Stock', 'Expiry Date', 'Supplier', 'Status']
    const csvContent = [
      headers.join(','),
      ...filteredProducts.map(product => [
        `"${product.name}"`,
        product.sku,
        `"${product.category}"`,
        product.price,
        product.cost_price,
        product.stock_quantity,
        product.min_stock_level,
        product.expiry_date || '',
        `"${product.supplier || ''}"`,
        product.is_active ? 'Active' : 'Inactive'
      ].join(','))
    ].join('\n')
    
    // Download CSV
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `products-${new Date().toISOString().split('T')[0]}.csv`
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
  const totalItems = filteredProducts.length
  const totalPages = Math.ceil(totalItems / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedProducts = filteredProducts.slice(startIndex, endIndex)

  return (
    <>
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 m-6">
          <p className="text-red-800">{error}</p>
          <button 
            onClick={fetchProducts}
            className="mt-2 text-red-600 hover:text-red-800 underline"
          >
            Try again
          </button>
        </div>
      )}

      <Table<Product>
        columns={[
          {
            accessor: 'name',
            header: 'Product',
            priority: 9, // High priority
            cell: (product: Product) => (
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Package className="h-5 w-5 text-blue-600" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium text-gray-900 truncate" title={product.name}>
                    {product.name}
                  </div>
                  <div className="text-sm text-gray-500 truncate" title={`SKU: ${product.sku}`}>
                    SKU: {product.sku}
                  </div>
                </div>
              </div>
            )
          },
          {
            accessor: 'barcode',
            header: 'Barcode',
            priority: 7,
            cell: (product: Product) => (
              <div className="text-sm">
                {product.barcode ? (
                  <div className="text-gray-900 font-mono text-xs bg-gray-50 px-2 py-1 rounded border whitespace-nowrap">
                    {product.barcode}
                  </div>
                ) : (
                  <Badge variant="gray">No barcode</Badge>
                )}
              </div>
            )
          },
          {
            accessor: 'price',
            header: 'Price',
            align: 'right' as const,
            priority: 8,
            cell: (product: Product) => (
              <div className="text-sm">
                <div className="font-semibold text-gray-900">${product.price.toFixed(2)}</div>
                <div className="text-xs text-gray-500">Cost: ${product.cost_price.toFixed(2)}</div>
              </div>
            )
          },
          {
            accessor: 'stock_quantity',
            header: 'Stock',
            align: 'center' as const,
            priority: 6,
            cell: (product: Product) => {
              const isLowStock = product.stock_quantity <= product.min_stock_level
              return (
                <div className="text-center">
                  <div className={`text-lg font-semibold ${isLowStock ? 'text-red-600' : 'text-gray-900'}`}>
                    {product.stock_quantity}
                  </div>
                  <div className="text-xs text-gray-500">Min: {product.min_stock_level}</div>
                  {isLowStock && (
                    <div className="text-xs text-red-500 font-medium">Low Stock</div>
                  )}
                </div>
              )
            }
          },
          {
            accessor: 'expiry_date',
            header: 'Expiry',
            priority: 5,
            cell: (product: Product) => {
              if (!product.expiry_date) {
                return (
                  <div className="text-sm">
                    <Badge variant="gray">No expiry</Badge>
                  </div>
                )
              }
              
              const expiryDate = new Date(product.expiry_date)
              const today = new Date()
              const daysUntilExpiry = Math.ceil((expiryDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
              
              const isExpired = daysUntilExpiry < 0
              const isExpiringSoon = daysUntilExpiry >= 0 && daysUntilExpiry <= 30
              
              return (
                <div className="text-sm">
                  <div className="text-gray-900 font-medium mb-1 whitespace-nowrap">
                    {expiryDate.toLocaleDateString()}
                  </div>
                  {isExpired && <Badge variant="error">Expired</Badge>}
                  {isExpiringSoon && !isExpired && <Badge variant="warning">Expires soon</Badge>}
                  {!isExpired && !isExpiringSoon && <Badge variant="success">Good</Badge>}
                </div>
              )
            }
          },
          {
            accessor: 'category',
            header: 'Category',
            priority: 7,
            cell: (product: Product) => {
              const getCategoryColor = (category: string) => {
                const colorMap: Record<string, 'blue' | 'purple' | 'success' | 'orange' | 'error' | 'pink' | 'info' | 'warning' | 'gray'> = {
                  'Electronics': 'blue',
                  'Clothing': 'purple', 
                  'Food & Beverages': 'success',
                  'Books': 'orange',
                  'Sports': 'error',
                  'Home & Garden': 'pink',
                  'Health & Beauty': 'info',
                  'Toys': 'warning'
                }
                return colorMap[category] || 'blue'
              }
              
              return (
                <div className="text-sm">
                  <Badge variant={getCategoryColor(product.category)}>{product.category}</Badge>
                </div>
              )
            }
          },
          {
            accessor: 'brand_id',
            header: 'Brand',
            priority: 4,
            hideOnMobile: true,
            cell: (product: Product) => (
              <div className="text-sm">
                {product.brand?.name ? (
                  <div className="text-gray-900 font-medium">{product.brand.name}</div>
                ) : (
                  <Badge variant="gray">No brand</Badge>
                )}
              </div>
            )
          },
          {
            accessor: 'supplier',
            header: 'Supplier',
            hideOnMobile: true,
            priority: 3,
            cell: (product: Product) => (
              <div className="text-sm">
                {product.supplier ? (
                  <div className="text-gray-900 font-medium">{product.supplier}</div>
                ) : (
                  <Badge variant="gray">No supplier</Badge>
                )}
              </div>
            )
          },
          {
            accessor: 'is_active',
            header: 'Status',
            priority: 4,
            align: 'center' as const,
            cell: (product: Product) => (
              <Badge variant={product.is_active ? 'active' : 'inactive'}>
                {product.is_active ? 'Active' : 'Inactive'}
              </Badge>
            )
          }
        ]}
        data={paginatedProducts}
        searchValue={searchQuery}
        onSearch={handleSearch}
        showRowSelector={true}
        rowIdAccessor="id"
        onSelectionChange={handleSelectionChange}
        loading={loading}
        showAddButton={true}
        onAdd={onAddProduct}
        addButtonLabel="Add Product"
        showSerialNumber={true}
        // Export/Import functionality
        showExportButtons={false} // We'll show individual buttons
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
            onClick: onViewProduct,
            color: 'text-blue-600 hover:text-blue-900'
          },
          {
            icon: <Edit className="h-4 w-4" />,
            label: 'Edit',
            onClick: onEditProduct,
            color: 'text-green-600 hover:text-green-900'
          },
          {
            icon: <Trash2 className="h-4 w-4" />,
            label: 'Delete',
            onClick: handleDeleteProduct,
            color: 'text-red-600 hover:text-red-900'
          }
        ]}
        emptyMessage="No products available. Add your first inventory product to get started."
        horizontalScroll={true}
        responsiveBreakpoint="lg"
      />
    </>
  )
}
