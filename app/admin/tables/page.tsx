'use client'

import { useState } from 'react'
import { MagnifyingGlass, Funnel, Download, Plus, Eye, Pencil, Trash } from 'phosphor-react'
import DashboardHeader from '@/components/common/DashboardHeader'
import DataTable from '@/components/admin/tables/DataTable'

// Sample product sales data
const salesData = [
  {
    id: 'SALE-001',
    productName: 'Premium WordPress Theme',
    productRef: 'WP-THEME-001',
    productCode: 'PWT001',
    quantity: 5,
    vatCollected: 45.00,
    paymentMethod: 'stripe',
    totalAmount: 295.00,
    date: '2024-01-15',
    customer: 'John Smith'
  },
  {
    id: 'SALE-002',
    productName: 'React Dashboard Template',
    productRef: 'RDT-002',
    productCode: 'RDT002',
    quantity: 3,
    vatCollected: 27.00,
    paymentMethod: 'bank',
    totalAmount: 177.00,
    date: '2024-01-14',
    customer: 'Sarah Johnson'
  },
  {
    id: 'SALE-003',
    productName: 'Mobile App UI Kit',
    productRef: 'MAK-003',
    productCode: 'MAK003',
    quantity: 2,
    vatCollected: 18.00,
    paymentMethod: 'cash',
    totalAmount: 118.00,
    date: '2024-01-13',
    customer: 'Mike Wilson'
  },
  {
    id: 'SALE-004',
    productName: 'E-commerce Template',
    productRef: 'ECT-004',
    productCode: 'ECT004',
    quantity: 1,
    vatCollected: 12.00,
    paymentMethod: 'stripe',
    totalAmount: 72.00,
    date: '2024-01-12',
    customer: 'Emily Davis'
  },
  {
    id: 'SALE-005',
    productName: 'Landing Page Builder',
    productRef: 'LPB-005',
    productCode: 'LPB005',
    quantity: 4,
    vatCollected: 36.00,
    paymentMethod: 'bank',
    totalAmount: 236.00,
    date: '2024-01-11',
    customer: 'David Brown'
  },
  {
    id: 'SALE-006',
    productName: 'Admin Panel Template',
    productRef: 'APT-006',
    productCode: 'APT006',
    quantity: 2,
    vatCollected: 24.00,
    paymentMethod: 'stripe',
    totalAmount: 144.00,
    date: '2024-01-10',
    customer: 'Lisa Anderson'
  },
  {
    id: 'SALE-007',
    productName: 'Portfolio Website',
    productRef: 'PW-007',
    productCode: 'PW007',
    quantity: 1,
    vatCollected: 9.00,
    paymentMethod: 'cash',
    totalAmount: 59.00,
    date: '2024-01-09',
    customer: 'Tom Miller'
  },
  {
    id: 'SALE-008',
    productName: 'Blog Template Pack',
    productRef: 'BTP-008',
    productCode: 'BTP008',
    quantity: 3,
    vatCollected: 21.00,
    paymentMethod: 'bank',
    totalAmount: 131.00,
    date: '2024-01-08',
    customer: 'Anna Garcia'
  },
  {
    id: 'SALE-009',
    productName: 'SaaS Dashboard',
    productRef: 'SD-009',
    productCode: 'SD009',
    quantity: 2,
    vatCollected: 30.00,
    paymentMethod: 'stripe',
    totalAmount: 180.00,
    date: '2024-01-07',
    customer: 'Chris Taylor'
  },
  {
    id: 'SALE-010',
    productName: 'Mobile App Template',
    productRef: 'MAT-010',
    productCode: 'MAT010',
    quantity: 1,
    vatCollected: 15.00,
    paymentMethod: 'bank',
    totalAmount: 95.00,
    date: '2024-01-06',
    customer: 'Rachel White'
  },
  {
    id: 'SALE-011',
    productName: 'E-learning Platform',
    productRef: 'ELP-011',
    productCode: 'ELP011',
    quantity: 3,
    vatCollected: 33.00,
    paymentMethod: 'stripe',
    totalAmount: 203.00,
    date: '2024-01-05',
    customer: 'Mark Thompson'
  },
  {
    id: 'SALE-012',
    productName: 'Restaurant Website',
    productRef: 'RW-012',
    productCode: 'RW012',
    quantity: 1,
    vatCollected: 6.00,
    paymentMethod: 'cash',
    totalAmount: 36.00,
    date: '2024-01-04',
    customer: 'Jennifer Lee'
  },
  {
    id: 'SALE-013',
    productName: 'Fitness App UI',
    productRef: 'FAU-013',
    productCode: 'FAU013',
    quantity: 2,
    vatCollected: 18.00,
    paymentMethod: 'bank',
    totalAmount: 118.00,
    date: '2024-01-03',
    customer: 'Kevin Martinez'
  },
  {
    id: 'SALE-014',
    productName: 'Real Estate Template',
    productRef: 'RET-014',
    productCode: 'RET014',
    quantity: 1,
    vatCollected: 12.00,
    paymentMethod: 'stripe',
    totalAmount: 72.00,
    date: '2024-01-02',
    customer: 'Amanda Clark'
  },
  {
    id: 'SALE-015',
    productName: 'Corporate Website',
    productRef: 'CW-015',
    productCode: 'CW015',
    quantity: 4,
    vatCollected: 48.00,
    paymentMethod: 'bank',
    totalAmount: 288.00,
    date: '2024-01-01',
    customer: 'Robert Lewis'
  }
]

export default function TablesPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterMethod, setFilterMethod] = useState('all')
  const [filteredData, setFilteredData] = useState(salesData)

  const handleSearch = (term: string) => {
    setSearchTerm(term)
    let filtered = salesData

    if (term) {
      filtered = filtered.filter(item =>
        item.productName.toLowerCase().includes(term.toLowerCase()) ||
        item.productRef.toLowerCase().includes(term.toLowerCase()) ||
        item.customer.toLowerCase().includes(term.toLowerCase())
      )
    }

    if (filterMethod !== 'all') {
      filtered = filtered.filter(item => item.paymentMethod === filterMethod)
    }

    setFilteredData(filtered)
  }

  const handleFilter = (method: string) => {
    setFilterMethod(method)
    let filtered = salesData

    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.productRef.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.customer.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (method !== 'all') {
      filtered = filtered.filter(item => item.paymentMethod === method)
    }

    setFilteredData(filtered)
  }

  const handleExport = () => {
    // Export functionality would go here
    console.log('Exporting data...')
  }

  const handleAddNew = () => {
    // Add new sale functionality would go here
    console.log('Adding new sale...')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader
        title="Sales Data Tables"
        subtitle="Manage and view all product sales transactions"
      />

      <div className="p-8">
        {/* Header Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div className="flex flex-col sm:flex-row gap-4 flex-1">
            {/* Search */}
            <div className="relative">
              <MagnifyingGlass 
                size={20} 
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" 
              />
              <input
                type="text"
                placeholder="Search products, references, or customers..."
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10 pr-4 py-2 w-full sm:w-80 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Filter */}
            <div className="relative">
              <Funnel size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <select
                value={filterMethod}
                onChange={(e) => handleFilter(e.target.value)}
                className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
              >
                <option value="all">All Payment Methods</option>
                <option value="stripe">Stripe</option>
                <option value="bank">Bank Transfer</option>
                <option value="cash">Cash</option>
              </select>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Download size={16} />
              Export
            </button>
            <button
              onClick={handleAddNew}
              className="flex items-center gap-2 px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus size={16} />
              Add Sale
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <DataTable data={filteredData} />
        </div>

        {/* Summary Stats */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Sales</p>
                <p className="text-2xl font-bold text-gray-900">
                  {filteredData.length}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="text-green-600 font-bold text-lg">₿</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                <p className="text-2xl font-bold text-gray-900">
                  ${filteredData.reduce((sum, item) => sum + item.totalAmount, 0).toFixed(2)}
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-blue-600 font-bold text-lg">$</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">VAT Collected</p>
                <p className="text-2xl font-bold text-gray-900">
                  ${filteredData.reduce((sum, item) => sum + item.vatCollected, 0).toFixed(2)}
                </p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <span className="text-purple-600 font-bold text-lg">%</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg. Order</p>
                <p className="text-2xl font-bold text-gray-900">
                  ${filteredData.length > 0 ? (filteredData.reduce((sum, item) => sum + item.totalAmount, 0) / filteredData.length).toFixed(2) : '0.00'}
                </p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <span className="text-orange-600 font-bold text-lg">📊</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
