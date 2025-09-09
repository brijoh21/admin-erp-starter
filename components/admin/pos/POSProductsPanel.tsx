'use client'

import React, { useState, useEffect } from 'react'
import { Search, Package, Scan, Filter, User, List, Grid3X3, ShoppingCart, DoorOpen } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import Table from '../../common/Table'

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
}

interface POSProductsPanelProps {
  onAddToCart: (product: Product) => void
  searchQuery: string
  onSearchChange: (query: string) => void
}

export default function POSProductsPanel({ onAddToCart, searchQuery, onSearchChange }: POSProductsPanelProps) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showFilters, setShowFilters] = useState(false)
  const [showCustomerModal, setShowCustomerModal] = useState(false)
  const itemsPerPage = 12

  // Fetch products from API
  const fetchProducts = async () => {
    try {
      setLoading(true)
      
      // Build query parameters
      const params = new URLSearchParams()
      if (searchQuery.trim()) {
        params.append('search', searchQuery.trim())
      }
      
      const response = await fetch(`/api/admin/products/pos${params.toString() ? `?${params.toString()}` : ''}`)
      
      if (!response.ok) {
        throw new Error('Failed to fetch products')
      }
      
      const result = await response.json()
      
      if (result.success) {
        setProducts(result.data || [])
      } else {
        throw new Error(result.error || 'Failed to fetch products')
      }
    } catch (error) {
      console.error('Error fetching products:', error)
      setProducts([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [searchQuery])

  // Handle barcode scan (simulated for now)
  const handleBarcodeScan = () => {
    // This would integrate with a barcode scanner
    alert('Barcode scanner integration coming soon!')
  }

  // Pagination
  const totalPages = Math.ceil(products.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedProducts = products.slice(startIndex, startIndex + itemsPerPage)

  // Get stock status
  const getStockStatus = (product: Product) => {
    if (product.stock_quantity === 0) {
      return { status: 'Out of Stock', color: 'red' as const }
    } else if (product.stock_quantity <= product.min_stock_level) {
      return { status: 'Low Stock', color: 'yellow' as const }
    } else {
      return { status: 'In Stock', color: 'green' as const }
    }
  }

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <div className="text-gray-500">Loading products...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col">
      {/* Search Header */}
      <div className="p-4 border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="flex gap-3">
          {/* Search Input */}
          <div className="flex-1 relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
              <Search size={20} />
            </div>
            <input
              type="text"
              placeholder="Search products by name, SKU, or barcode..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full h-12 pl-12 pr-14 bg-gray-50 border border-gray-200 rounded-lg
                focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400
                text-sm text-gray-900 placeholder-gray-500 font-medium"
            />
            {/* Barcode Scanner Button Inside Search */}
            <button
              onClick={handleBarcodeScan}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1.5 bg-gray-200 hover:bg-gray-300 text-gray-800 hover:text-gray-900 rounded-md transition-colors"
              title="Scan Barcode"
            >
              <Scan size={18} />
            </button>
          </div>

          {/* Toolbar Buttons */}
          <div className="flex gap-2">
            {/* Filter Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`h-12 w-12 rounded-lg flex items-center justify-center transition-colors ${
                showFilters 
                  ? 'bg-gray-300 text-gray-800' 
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
              }`}
              title="Filters"
            >
              <Filter size={20} />
            </button>

            {/* Customer Button */}
            <button
              onClick={() => setShowCustomerModal(true)}
              className="h-12 w-12 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg
                flex items-center justify-center transition-colors"
              title="Customer"
            >
              <User size={20} />
            </button>

            {/* View Mode Toggle */}
            <div className="flex bg-gray-100 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`h-12 w-12 flex items-center justify-center transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
                title="Grid View"
              >
                <Grid3X3 size={20} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`h-12 w-12 flex items-center justify-center transition-colors ${
                  viewMode === 'list'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                }`}
                title="List View"
              >
                <List size={20} />
              </button>
            </div>

            {/* Close Register Button */}
            <button 
              className="h-12 w-12 bg-red-600 hover:bg-red-700 text-white rounded-lg
                flex items-center justify-center transition-colors"
              title="Close Register"
            >
              <DoorOpen size={20} />
            </button>
          </div>
        </div>

        {/* Filters Dropdown */}
        {showFilters && (
          <div className="absolute top-16 left-4 right-4 z-20">
            <div className="bg-white rounded-lg shadow-xl border border-gray-200 p-4 max-w-md">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <select className="w-full h-10 px-3 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400">
                    <option value="">All Categories</option>
                    <option value="electronics">Electronics</option>
                    <option value="clothing">Clothing</option>
                    <option value="food">Food & Beverages</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Stock Status</label>
                  <select className="w-full h-10 px-3 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400">
                    <option value="">All Stock</option>
                    <option value="in-stock">In Stock</option>
                    <option value="low-stock">Low Stock</option>
                    <option value="out-of-stock">Out of Stock</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                  <select className="w-full h-10 px-3 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400">
                    <option value="">All Prices</option>
                    <option value="0-25">$0 - $25</option>
                    <option value="25-100">$25 - $100</option>
                    <option value="100+">$100+</option>
                  </select>
                </div>
                <div className="flex gap-2 pt-2">
                  <button 
                    onClick={() => setShowFilters(false)}
                    className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium text-sm transition-colors"
                  >
                    Clear Filters
                  </button>
                  <button 
                    onClick={() => setShowFilters(false)}
                    className="flex-1 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium text-sm transition-colors"
                  >
                    Apply Filters
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Products Display */}
      <div className="flex-1 overflow-y-auto">
        {paginatedProducts.length === 0 ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <div className="text-gray-500 font-medium">
                {searchQuery ? 'No products found matching your search' : 'No products available'}
              </div>
            </div>
          </div>
        ) : viewMode === 'grid' ? (
          /* Grid View */
          <div className="p-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {paginatedProducts.map((product) => {
                const stockInfo = getStockStatus(product)
                const canAddToCart = product.stock_quantity > 0

                return (
                  <div
                    key={product.id}
                    className={`bg-white border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow ${
                      canAddToCart ? 'cursor-pointer hover:border-blue-300' : 'opacity-60'
                    }`}
                    onClick={() => canAddToCart && onAddToCart(product)}
                  >
                    {/* Product Image Placeholder */}
                    <div className="w-full h-20 bg-gray-100 rounded-lg mb-2 flex items-center justify-center">
                      <Package className="w-6 h-6 text-gray-400" />
                    </div>

                    {/* Product Info */}
                    <div className="space-y-2">
                      <div>
                        <h3 className="font-medium text-gray-900 text-sm truncate leading-tight">
                          {product.name}
                        </h3>
                        <p className="text-xs text-gray-500 mt-1">SKU: {product.sku}</p>
                      </div>

                      {/* Price and Stock Badge */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-base font-semibold text-green-600">
                          ${product.price.toFixed(2)}
                        </div>
                        <div className="text-xs">
                          <Badge variant={stockInfo.color === 'green' ? 'success' : stockInfo.color === 'yellow' ? 'warning' : 'error'} className="text-xs px-2 py-0.5">
                            {stockInfo.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        ) : (
          /* List View using Main Table Component */
          <Table
              columns={[
                {
                  accessor: 'name',
                  header: 'Product',
                  priority: 1,
                  cell: (product: Product) => (
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center mr-3 relative">
                        <Package className="w-5 h-5 text-gray-400" />
                        <div className="absolute -top-1 -right-1">
                          <Badge variant={getStockStatus(product).color} size="sm">
                            {getStockStatus(product).status}
                          </Badge>
                        </div>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900 text-sm">
                          {product.name}
                        </div>
                        {product.barcode && (
                          <div className="text-xs text-gray-500">
                            Barcode: {product.barcode}
                          </div>
                        )}
                      </div>
                    </div>
                  )
                },
                {
                  accessor: 'sku',
                  header: 'SKU',
                  priority: 2,
                  cell: (product: Product) => (
                    <div className="text-sm text-gray-700 font-medium">{product.sku}</div>
                  )
                },
                {
                  accessor: 'brand',
                  header: 'Brand',
                  priority: 3,
                  cell: (product: Product) => (
                    <div className="text-sm text-gray-700">
                      {product.brand?.name || <Badge variant="gray">No brand</Badge>}
                    </div>
                  )
                },
                {
                  accessor: 'price',
                  header: 'Price',
                  priority: 1,
                  align: 'right' as const,
                  cell: (product: Product) => (
                    <div className="text-sm font-semibold text-green-600">${product.price.toFixed(2)}</div>
                  )
                },
                {
                  accessor: 'stock_quantity',
                  header: 'Stock',
                  priority: 3,
                  align: 'center' as const,
                  cell: (product: Product) => (
                    <div className="text-sm text-gray-700 font-medium">{product.stock_quantity}</div>
                  )
                }
              ]}
              data={paginatedProducts}
              searchValue=""
              onSearch={() => {}}
              showRowSelector={false}
              rowIdAccessor="id"
              loading={loading}
              showAddButton={false}
              showSerialNumber={false}
              showExportButtons={false}
              showImportButton={false}
              rowActions={[
                {
                  label: 'Add to Cart',
                  icon: <ShoppingCart className="h-4 w-4" />,
                  onClick: (product: Product) => {
                    if (product.stock_quantity > 0) {
                      onAddToCart(product)
                    }
                  },
                  variant: 'primary' as const,
                  show: (product: Product) => product.stock_quantity > 0
                }
              ]}
              pagination={{
                currentPage: currentPage,
                totalPages: totalPages,
                totalItems: products.length,
                itemsPerPage: itemsPerPage,
                onPageChange: setCurrentPage,
                onItemsPerPageChange: () => {},
                itemsPerPageOptions: [12, 24, 48]
              }}
            />
        )}
      </div>

      {/* Pagination for Grid View Only */}
      {viewMode === 'grid' && totalPages > 1 && (
        <div className="p-4 border-t border-gray-200 bg-white">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500">
              Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, products.length)} of {products.length} products
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 text-sm border border-gray-200 rounded disabled:opacity-50 disabled:cursor-not-allowed
                  hover:bg-gray-50"
              >
                Previous
              </button>
              <span className="px-3 py-1 text-sm bg-blue-50 text-blue-600 rounded">
                {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1 text-sm border border-gray-200 rounded disabled:opacity-50 disabled:cursor-not-allowed
                  hover:bg-gray-50"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
