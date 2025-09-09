'use client'

import React, { useState, useEffect } from 'react'
import { Edit, Trash2, Eye, ShoppingCart, Building, Calendar, DollarSign } from 'lucide-react'
import Table from '../../common/Table'
import { Badge } from '../../ui/Badge'

interface PurchaseOrder {
  id: string
  po_number: string
  supplier_id: string | null
  user_id: string
  total_amount: number
  status: string
  order_date: string
  expected_delivery: string | null
  actual_delivery: string | null
  notes: string | null
  created_at: string
  supplier?: {
    name: string
    email: string
    phone: string
  }
}

interface PurchaseOrdersTableProps {
  onAddPurchaseOrder: () => void
  onEditPurchaseOrder: (purchaseOrder: PurchaseOrder) => void
  onDeletePurchaseOrder: (purchaseOrder: PurchaseOrder) => void
  onViewPurchaseOrder: (purchaseOrder: PurchaseOrder) => void
}

export default function PurchaseOrdersTable({ 
  onAddPurchaseOrder, 
  onEditPurchaseOrder, 
  onDeletePurchaseOrder, 
  onViewPurchaseOrder 
}: PurchaseOrdersTableProps) {
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([])
  const [filteredPurchaseOrders, setFilteredPurchaseOrders] = useState<PurchaseOrder[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set())
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(25)

  useEffect(() => {
    fetchPurchaseOrders()
  }, [])

  const fetchPurchaseOrders = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/admin/purchase-orders')
      if (!response.ok) {
        throw new Error('Failed to fetch purchase orders')
      }
      const result = await response.json()
      setPurchaseOrders(result.data || [])
      setFilteredPurchaseOrders(result.data || [])
    } catch (error) {
      console.error('Error fetching purchase orders:', error)
      setError('Failed to load purchase orders')
    } finally {
      setLoading(false)
    }
  }

  // Search functionality
  const handleSearch = (query: string) => {
    setSearchQuery(query)
    const filtered = purchaseOrders.filter(po =>
      po.po_number.toLowerCase().includes(query.toLowerCase()) ||
      (po.supplier?.name && po.supplier.name.toLowerCase().includes(query.toLowerCase())) ||
      po.status.toLowerCase().includes(query.toLowerCase()) ||
      (po.notes && po.notes.toLowerCase().includes(query.toLowerCase()))
    )
    setFilteredPurchaseOrders(filtered)
  }

  // Selection handling
  const handleSelectionChange = (selected: Set<string>) => {
    setSelectedRows(selected)
  }

  // Bulk actions
  const handleBulkDelete = async () => {
    if (selectedRows.size === 0) return
    
    const selectedPOs = filteredPurchaseOrders.filter(po => selectedRows.has(po.id))
    const confirmMessage = `Are you sure you want to delete ${selectedPOs.length} purchase order(s)?`
    
    if (!confirm(confirmMessage)) return

    try {
      // Delete each selected purchase order
      for (const po of selectedPOs) {
        await fetch(`/api/admin/purchase-orders/${po.id}`, {
          method: 'DELETE',
          credentials: 'include'
        })
      }
      
      // Refresh the purchase orders list
      await fetchPurchaseOrders()
      setSelectedRows(new Set())
    } catch (error) {
      console.error('Error deleting purchase orders:', error)
      alert('Failed to delete some purchase orders')
    }
  }

  // Export handlers
  const handleExportCSV = () => {
    // Convert purchase orders to CSV
    const headers = ['PO Number', 'Supplier', 'Status', 'Order Date', 'Expected Delivery', 'Total Amount', 'Notes']
    const csvContent = [
      headers.join(','),
      ...filteredPurchaseOrders.map(po => [
        `"${po.po_number}"`,
        `"${po.supplier?.name || 'No Supplier'}"`,
        po.status,
        new Date(po.order_date).toLocaleDateString(),
        po.expected_delivery ? new Date(po.expected_delivery).toLocaleDateString() : '',
        po.total_amount.toFixed(2),
        `"${po.notes || ''}"`
      ].join(','))
    ].join('\n')
    
    // Download CSV
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `purchase-orders-${new Date().toISOString().split('T')[0]}.csv`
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
  const totalItems = filteredPurchaseOrders.length
  const totalPages = Math.ceil(totalItems / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedPurchaseOrders = filteredPurchaseOrders.slice(startIndex, endIndex)

  // Get status badge variant
  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, 'blue' | 'purple' | 'success' | 'orange' | 'error' | 'pink' | 'info' | 'warning' | 'gray'> = {
      'pending': 'warning',
      'ordered': 'blue',
      'shipped': 'info',
      'delivered': 'success',
      'cancelled': 'error'
    }
    return statusMap[status] || 'gray'
  }

  return (
    <>
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 m-6">
          <p className="text-red-800">{error}</p>
          <button 
            onClick={fetchPurchaseOrders}
            className="mt-2 text-red-600 hover:text-red-800 underline"
          >
            Try again
          </button>
        </div>
      )}

      <Table
        columns={[
          {
            accessor: 'po_number',
            header: 'PO Number',
            cell: (po: PurchaseOrder) => (
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <ShoppingCart className="h-5 w-5 text-orange-600" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium text-gray-900 truncate" title={po.po_number}>
                    {po.po_number}
                  </div>
                  <div className="text-sm text-gray-500 truncate" title={new Date(po.order_date).toLocaleDateString()}>
                    {new Date(po.order_date).toLocaleDateString()}
                  </div>
                </div>
              </div>
            )
          },
          {
            accessor: 'supplier_id',
            header: 'Supplier',
            cell: (po: PurchaseOrder) => (
              <div className="flex items-center gap-2">
                <Building className="h-4 w-4 text-gray-400" />
                <div className="text-sm">
                  {po.supplier?.name ? (
                    <div className="text-gray-900 font-medium">{po.supplier.name}</div>
                  ) : (
                    <Badge variant="gray">No supplier</Badge>
                  )}
                </div>
              </div>
            )
          },
          {
            accessor: 'status',
            header: 'Status',
            cell: (po: PurchaseOrder) => (
              <Badge variant={getStatusBadge(po.status)}>
                {po.status.charAt(0).toUpperCase() + po.status.slice(1)}
              </Badge>
            )
          },
          {
            accessor: 'expected_delivery',
            header: 'Expected Delivery',
            cell: (po: PurchaseOrder) => (
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-gray-400" />
                <div className="text-sm text-gray-600">
                  {po.expected_delivery 
                    ? new Date(po.expected_delivery).toLocaleDateString()
                    : 'Not set'
                  }
                </div>
              </div>
            )
          },
          {
            accessor: 'total_amount',
            header: 'Total Amount',
            cell: (po: PurchaseOrder) => (
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-gray-400" />
                <div className="text-sm font-medium text-gray-900">
                  ${po.total_amount.toFixed(2)}
                </div>
              </div>
            )
          },
          {
            accessor: 'notes',
            header: 'Notes',
            cell: (po: PurchaseOrder) => (
              <div className="text-sm text-gray-600 max-w-xs truncate" title={po.notes || ''}>
                {po.notes || 'No notes'}
              </div>
            )
          }
        ]}
        data={paginatedPurchaseOrders}
        searchValue={searchQuery}
        onSearch={handleSearch}
        showRowSelector={true}
        rowIdAccessor="id"
        onSelectionChange={handleSelectionChange}
        loading={loading}
        showAddButton={true}
        onAdd={onAddPurchaseOrder}
        addButtonLabel="Create Purchase Order"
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
            onClick: onViewPurchaseOrder,
            color: 'text-blue-600 hover:text-blue-900'
          },
          {
            icon: <Edit className="h-4 w-4" />,
            label: 'Edit',
            onClick: onEditPurchaseOrder,
            color: 'text-green-600 hover:text-green-900'
          },
          {
            icon: <Trash2 className="h-4 w-4" />,
            label: 'Delete',
            onClick: onDeletePurchaseOrder,
            color: 'text-red-600 hover:text-red-900'
          }
        ]}
      />
    </>
  )
}
