'use client'

import { useState } from 'react'
import { Eye, Pencil, Trash, CaretDown, CaretUp } from 'phosphor-react'

interface SaleData {
  id: string
  productName: string
  productRef: string
  productCode: string
  quantity: number
  vatCollected: number
  paymentMethod: 'stripe' | 'bank' | 'cash'
  totalAmount: number
  date: string
  customer: string
}

interface DataTableProps {
  data: SaleData[]
}

const PaymentMethodBadge = ({ method }: { method: 'stripe' | 'bank' | 'cash' }) => {
  const getBadgeStyle = (method: string) => {
    switch (method) {
      case 'stripe':
        return 'bg-purple-100 text-purple-800 border-purple-200'
      case 'bank':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'cash':
        return 'bg-green-100 text-green-800 border-green-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getMethodLabel = (method: string) => {
    switch (method) {
      case 'stripe':
        return 'Stripe'
      case 'bank':
        return 'Bank Transfer'
      case 'cash':
        return 'Cash'
      default:
        return method
    }
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getBadgeStyle(method)}`}>
      {getMethodLabel(method)}
    </span>
  )
}

const ActionButton = ({ icon: Icon, onClick, className = '', tooltip }: { 
  icon: any, 
  onClick: () => void, 
  className?: string,
  tooltip: string 
}) => (
  <button
    onClick={onClick}
    className={`p-2 rounded-lg transition-colors ${className}`}
    title={tooltip}
  >
    <Icon size={16} />
  </button>
)

export default function DataTable({ data }: DataTableProps) {
  const [sortField, setSortField] = useState<keyof SaleData | null>(null)
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')
  const [selectedRows, setSelectedRows] = useState<string[]>([])

  const handleSort = (field: keyof SaleData) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc')
    } else {
      setSortField(field)
      setSortDirection('asc')
    }
  }

  const sortedData = [...data].sort((a, b) => {
    if (!sortField) return 0

    const aValue = a[sortField]
    const bValue = b[sortField]

    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return sortDirection === 'asc' 
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue)
    }

    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return sortDirection === 'asc' ? aValue - bValue : bValue - aValue
    }

    return 0
  })

  const handleSelectRow = (id: string) => {
    setSelectedRows(prev => 
      prev.includes(id) 
        ? prev.filter(rowId => rowId !== id)
        : [...prev, id]
    )
  }

  const handleSelectAll = () => {
    if (selectedRows.length === data.length) {
      setSelectedRows([])
    } else {
      setSelectedRows(data.map(item => item.id))
    }
  }

  const handleView = (id: string) => {
    console.log('View sale:', id)
  }

  const handleEdit = (id: string) => {
    console.log('Edit sale:', id)
  }

  const handleDelete = (id: string) => {
    console.log('Delete sale:', id)
  }

  const SortIcon = ({ field }: { field: keyof SaleData }) => {
    if (sortField !== field) {
      return <CaretDown size={16} className="text-gray-400" />
    }
    return sortDirection === 'asc' 
      ? <CaretUp size={16} className="text-blue-600" />
      : <CaretDown size={16} className="text-blue-600" />
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-6 py-4 text-left">
              <input
                type="checkbox"
                checked={selectedRows.length === data.length && data.length > 0}
                onChange={handleSelectAll}
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
            </th>
            <th 
              className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-700"
              onClick={() => handleSort('id')}
            >
              <div className="flex items-center gap-2">
                Sale ID
                <SortIcon field="id" />
              </div>
            </th>
            <th 
              className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-700"
              onClick={() => handleSort('productName')}
            >
              <div className="flex items-center gap-2">
                Product
                <SortIcon field="productName" />
              </div>
            </th>
            <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Reference
            </th>
            <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Code
            </th>
            <th 
              className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-700"
              onClick={() => handleSort('quantity')}
            >
              <div className="flex items-center gap-2">
                Qty
                <SortIcon field="quantity" />
              </div>
            </th>
            <th 
              className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-700"
              onClick={() => handleSort('vatCollected')}
            >
              <div className="flex items-center gap-2">
                VAT
                <SortIcon field="vatCollected" />
              </div>
            </th>
            <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Payment
            </th>
            <th 
              className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-700"
              onClick={() => handleSort('totalAmount')}
            >
              <div className="flex items-center gap-2">
                Total
                <SortIcon field="totalAmount" />
              </div>
            </th>
            <th 
              className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-700"
              onClick={() => handleSort('date')}
            >
              <div className="flex items-center gap-2">
                Date
                <SortIcon field="date" />
              </div>
            </th>
            <th 
              className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:text-gray-700"
              onClick={() => handleSort('customer')}
            >
              <div className="flex items-center gap-2">
                Customer
                <SortIcon field="customer" />
              </div>
            </th>
            <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {sortedData.map((item) => (
            <tr 
              key={item.id} 
              className={`hover:bg-gray-50 transition-colors ${
                selectedRows.includes(item.id) ? 'bg-blue-50' : ''
              }`}
            >
              <td className="px-6 py-4">
                <input
                  type="checkbox"
                  checked={selectedRows.includes(item.id)}
                  onChange={() => handleSelectRow(item.id)}
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-medium text-gray-900">{item.id}</div>
              </td>
              <td className="px-6 py-4">
                <div className="text-sm font-medium text-gray-900 max-w-xs truncate">
                  {item.productName}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-600">{item.productRef}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-600">{item.productCode}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-900">{item.quantity}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-900">${item.vatCollected.toFixed(2)}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <PaymentMethodBadge method={item.paymentMethod} />
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-semibold text-gray-900">
                  ${item.totalAmount.toFixed(2)}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-600">
                  {new Date(item.date).toLocaleDateString()}
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="text-sm text-gray-900 max-w-xs truncate">
                  {item.customer}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center gap-1">
                  <ActionButton
                    icon={Eye}
                    onClick={() => handleView(item.id)}
                    className="text-gray-600 hover:text-blue-600 hover:bg-blue-50"
                    tooltip="View details"
                  />
                  <ActionButton
                    icon={Pencil}
                    onClick={() => handleEdit(item.id)}
                    className="text-gray-600 hover:text-green-600 hover:bg-green-50"
                    tooltip="Edit sale"
                  />
                  <ActionButton
                    icon={Trash}
                    onClick={() => handleDelete(item.id)}
                    className="text-gray-600 hover:text-red-600 hover:bg-red-50"
                    tooltip="Delete sale"
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {data.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-500 text-lg">No sales data found</div>
          <div className="text-gray-400 text-sm mt-2">
            Try adjusting your search or filter criteria
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-700">
            Showing {data.length} of {data.length} sales
            {selectedRows.length > 0 && (
              <span className="ml-2 text-blue-600">
                ({selectedRows.length} selected)
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-700">
            <span>Rows per page:</span>
            <select className="border border-gray-300 rounded px-2 py-1">
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
              <option value="100">100</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  )
}
