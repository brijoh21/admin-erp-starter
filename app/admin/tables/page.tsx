'use client'

import { useState, useMemo } from 'react'
import { FiEye, FiEdit, FiTrash2 } from 'react-icons/fi'
import Table from '@/components/common/Table'
import DashboardHeader from '@/components/common/DashboardHeader'
import { Badge } from '@/components/ui/Badge'

// Sample product sales data
const salesData = [
  {
    id: 'SALE-001',
    productName: 'Premium WordPress Theme',
    productRef: 'WP-THEME-001',
    productCode: 'PWT001',
    quantity: 5,
    price: 59.00,
    vatCollected: 45.00,
    paymentMethod: 'stripe',
    totalAmount: 295.00,
    date: '2024-01-15',
    customer: 'John Smith',
    customerEmail: 'john.smith@email.com'
  },
  {
    id: 'SALE-002',
    productName: 'React Dashboard Template',
    productRef: 'RDT-002',
    productCode: 'RDT002',
    quantity: 3,
    price: 59.00,
    vatCollected: 27.00,
    paymentMethod: 'bank',
    totalAmount: 177.00,
    date: '2024-01-14',
    customer: 'Sarah Johnson',
    customerEmail: 'sarah.johnson@email.com'
  },
  {
    id: 'SALE-003',
    productName: 'Mobile App UI Kit',
    productRef: 'MAK-003',
    productCode: 'MAK003',
    quantity: 2,
    price: 59.00,
    vatCollected: 18.00,
    paymentMethod: 'cash',
    totalAmount: 118.00,
    date: '2024-01-13',
    customer: 'Mike Wilson',
    customerEmail: 'mike.wilson@email.com'
  },
  {
    id: 'SALE-004',
    productName: 'E-commerce Template',
    productRef: 'ECT-004',
    productCode: 'ECT004',
    quantity: 1,
    price: 72.00,
    vatCollected: 12.00,
    paymentMethod: 'stripe',
    totalAmount: 72.00,
    date: '2024-01-12',
    customer: 'Emily Davis',
    customerEmail: 'emily.davis@email.com'
  },
  {
    id: 'SALE-005',
    productName: 'Landing Page Builder',
    productRef: 'LPB-005',
    productCode: 'LPB005',
    quantity: 4,
    price: 59.00,
    vatCollected: 36.00,
    paymentMethod: 'bank',
    totalAmount: 236.00,
    date: '2024-01-11',
    customer: 'David Brown',
    customerEmail: 'david.brown@email.com'
  },
  {
    id: 'SALE-006',
    productName: 'Admin Panel Template',
    productRef: 'APT-006',
    productCode: 'APT006',
    quantity: 2,
    price: 72.00,
    vatCollected: 24.00,
    paymentMethod: 'stripe',
    totalAmount: 144.00,
    date: '2024-01-10',
    customer: 'Lisa Anderson',
    customerEmail: 'lisa.anderson@email.com'
  },
  {
    id: 'SALE-007',
    productName: 'Portfolio Website',
    productRef: 'PW-007',
    productCode: 'PW007',
    quantity: 1,
    price: 59.00,
    vatCollected: 9.00,
    paymentMethod: 'cash',
    totalAmount: 59.00,
    date: '2024-01-09',
    customer: 'Tom Miller',
    customerEmail: 'tom.miller@email.com'
  },
  {
    id: 'SALE-008',
    productName: 'Blog Template Pack',
    productRef: 'BTP-008',
    productCode: 'BTP008',
    quantity: 3,
    price: 43.67,
    vatCollected: 21.00,
    paymentMethod: 'bank',
    totalAmount: 131.00,
    date: '2024-01-08',
    customer: 'Anna Garcia',
    customerEmail: 'anna.garcia@email.com'
  },
  {
    id: 'SALE-009',
    productName: 'SaaS Dashboard',
    productRef: 'SD-009',
    productCode: 'SD009',
    quantity: 2,
    price: 90.00,
    vatCollected: 30.00,
    paymentMethod: 'stripe',
    totalAmount: 180.00,
    date: '2024-01-07',
    customer: 'Chris Taylor',
    customerEmail: 'chris.taylor@email.com'
  },
  {
    id: 'SALE-010',
    productName: 'Mobile App Template',
    productRef: 'MAT-010',
    productCode: 'MAT010',
    quantity: 1,
    price: 95.00,
    vatCollected: 15.00,
    paymentMethod: 'bank',
    totalAmount: 95.00,
    date: '2024-01-06',
    customer: 'Rachel White',
    customerEmail: 'rachel.white@email.com'
  },
  {
    id: 'SALE-011',
    productName: 'E-learning Platform',
    productRef: 'ELP-011',
    productCode: 'ELP011',
    quantity: 3,
    price: 67.67,
    vatCollected: 33.00,
    paymentMethod: 'stripe',
    totalAmount: 203.00,
    date: '2024-01-05',
    customer: 'Mark Thompson',
    customerEmail: 'mark.thompson@email.com'
  },
  {
    id: 'SALE-012',
    productName: 'Restaurant Website',
    productRef: 'RW-012',
    productCode: 'RW012',
    quantity: 1,
    price: 36.00,
    vatCollected: 6.00,
    paymentMethod: 'cash',
    totalAmount: 36.00,
    date: '2024-01-04',
    customer: 'Jennifer Lee',
    customerEmail: 'jennifer.lee@email.com'
  },
  {
    id: 'SALE-013',
    productName: 'Fitness App UI',
    productRef: 'FAU-013',
    productCode: 'FAU013',
    quantity: 2,
    price: 59.00,
    vatCollected: 18.00,
    paymentMethod: 'bank',
    totalAmount: 118.00,
    date: '2024-01-03',
    customer: 'Kevin Martinez',
    customerEmail: 'kevin.martinez@email.com'
  },
  {
    id: 'SALE-014',
    productName: 'Real Estate Template',
    productRef: 'RET-014',
    productCode: 'RET014',
    quantity: 1,
    price: 72.00,
    vatCollected: 12.00,
    paymentMethod: 'stripe',
    totalAmount: 72.00,
    date: '2024-01-02',
    customer: 'Amanda Clark',
    customerEmail: 'amanda.clark@email.com'
  },
  {
    id: 'SALE-015',
    productName: 'Corporate Website',
    productRef: 'CW-015',
    productCode: 'CW015',
    quantity: 4,
    price: 72.00,
    vatCollected: 48.00,
    paymentMethod: 'bank',
    totalAmount: 288.00,
    date: '2024-01-01',
    customer: 'Robert Lewis',
    customerEmail: 'robert.lewis@email.com'
  }
]

// TypeScript interface for sales data
interface SaleData {
  id: string
  productName: string
  productRef: string
  productCode: string
  quantity: number
  price: number
  vatCollected: number
  paymentMethod: string
  totalAmount: number
  date: string
  customer: string
  customerEmail: string
}

export default function TablesPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)

  // Filter data based on search term
  const filteredData = useMemo(() => {
    if (!searchTerm) return salesData
    return salesData.filter(item =>
      item.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.productRef.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.paymentMethod.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [searchTerm])

  // Paginated data
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    return filteredData.slice(startIndex, startIndex + itemsPerPage)
  }, [filteredData, currentPage, itemsPerPage])

  // Helper function to get initials from customer name
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0).toUpperCase())
      .join('')
      .slice(0, 2)
  }

  // Helper function to get avatar color based on name
  const getAvatarColor = (name: string) => {
    const colors = [
      'bg-blue-500',
      'bg-green-500', 
      'bg-purple-500',
      'bg-red-500',
      'bg-yellow-500',
      'bg-indigo-500',
      'bg-pink-500',
      'bg-teal-500',
      'bg-orange-500',
      'bg-cyan-500'
    ]
    
    // Generate a consistent color based on the name
    let hash = 0
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash)
    }
    
    return colors[Math.abs(hash) % colors.length]
  }

  // Helper function to format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }
    
    const formatted = date.toLocaleDateString('en-GB', options)
    
    // Add ordinal suffix to day
    const day = date.getDate()
    const suffix = day === 1 || day === 21 || day === 31 ? 'st' :
                   day === 2 || day === 22 ? 'nd' :
                   day === 3 || day === 23 ? 'rd' : 'th'
    
    return formatted.replace(/\b(\d{1,2})\b/, `$1${suffix}`)
  }

  // Table columns configuration
  const columns = useMemo(() => [
    {
      accessor: 'productName' as keyof SaleData,
      header: 'Product',
      cell: (item: SaleData) => (
        <div className="flex flex-col">
          <span className="font-medium text-sm text-gray-900">{item.productName}</span>
          <span className="text-xs text-gray-700">{item.productRef}</span>
        </div>
      ),
      sortable: true
    },
    {
      accessor: 'customer' as keyof SaleData,
      header: 'Customer',
      cell: (item: SaleData) => (
        <div className="flex items-center space-x-3">
          <div className={`w-10 h-10 ${getAvatarColor(item.customer)} rounded-full flex items-center justify-center text-white text-xs font-medium`}>
            {getInitials(item.customer)}
          </div>
          <div className="flex flex-col">
            <span className="font-medium text-sm text-gray-900">{item.customer}</span>
            <span className="text-xs text-gray-700">{item.customerEmail}</span>
          </div>
        </div>
      ),
      sortable: true
    },
    {
      accessor: 'quantity' as keyof SaleData,
      header: 'Qty',
      cell: (item: SaleData) => (
        <span className="text-center text-sm text-gray-900">{item.quantity}</span>
      ),
      sortable: true
    },
    {
      accessor: 'price' as keyof SaleData,
      header: 'Price',
      cell: (item: SaleData) => (
        <span className="font-medium text-sm text-gray-900">${item.price?.toFixed(2) || '0.00'}</span>
      ),
      sortable: true
    },
    {
      accessor: 'vatCollected' as keyof SaleData,
      header: 'VAT',
      cell: (item: SaleData) => (
        <span className="text-right text-sm text-gray-900">${item.vatCollected.toFixed(2)}</span>
      ),
      sortable: true
    },
    {
      accessor: 'totalAmount' as keyof SaleData,
      header: 'Total',
      cell: (item: SaleData) => (
        <span className="font-semibold text-sm text-gray-900">${item.totalAmount.toFixed(2)}</span>
      ),
      sortable: true
    },
    {
      accessor: 'date' as keyof SaleData,
      header: 'Date',
      cell: (item: SaleData) => (
        <span className="text-xs text-gray-900">{formatDate(item.date)}</span>
      ),
      sortable: true
    },
    {
      accessor: 'paymentMethod' as keyof SaleData,
      header: 'Payment',
      cell: (item: SaleData) => (
        <Badge 
          variant={
            item.paymentMethod === 'stripe' ? 'blue' :
            item.paymentMethod === 'bank' ? 'success' :
            'warning'
          }
        >
          {item.paymentMethod.charAt(0).toUpperCase() + item.paymentMethod.slice(1)}
        </Badge>
      ),
      sortable: true
    }
  ], [])

  // Row actions
  const actions = useMemo(() => [
    {
      icon: <FiEye size={16} className="hover:scale-110 transition-transform" />,
      label: 'View',
      onClick: (row: SaleData) => {
        console.log('View sale:', row.id)
      },
      color: 'text-blue-600 hover:text-blue-700'
    },
    {
      icon: <FiEdit size={16} className="hover:scale-110 transition-transform" />,
      label: 'Edit',
      onClick: (row: SaleData) => {
        console.log('Edit sale:', row.id)
      },
      color: 'text-green-600 hover:text-green-700'
    },
    {
      icon: <FiTrash2 size={16} className="hover:scale-110 transition-transform" />,
      label: 'Delete',
      onClick: (row: SaleData) => {
        console.log('Delete sale:', row.id)
      },
      color: 'text-red-600 hover:text-red-700'
    }
  ], [])

  // Pagination configuration
  const pagination = {
    currentPage,
    totalPages: Math.ceil(filteredData.length / itemsPerPage),
    totalItems: filteredData.length,
    itemsPerPage,
    onPageChange: setCurrentPage
  }

  const handleSearch = (query: string) => {
    setSearchTerm(query)
    setCurrentPage(1) // Reset to first page when searching
  }

  const handleAddNew = () => {
    console.log('Adding new sale...')
  }

  const handleExportExcel = () => {
    console.log('Exporting to Excel...')
  }

  const handleExportCSV = () => {
    console.log('Exporting to CSV...')
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Sticky Dashboard Header */}
      <div className="sticky top-0 z-40 bg-white shadow-sm">
        <DashboardHeader 
          title="Sales Data" 
          subtitle="Manage your product sales and transactions" 
        />
      </div>
      
      {/* Main Table Container */}
      <div className="flex-1 flex flex-col relative overflow-hidden">
        <Table<SaleData>
          columns={columns}
          data={paginatedData}
          searchPlaceholder="Search products, references, or customers..."
          searchValue={searchTerm}
          onSearch={handleSearch}
          addButtonLabel="Add Sale"
          onAdd={handleAddNew}
          onExportExcel={handleExportExcel}
          onExportCSV={handleExportCSV}
          pagination={pagination}
          actions={actions}
          showRowSelector={true}
          showSerialNumber={true}
          rowIdAccessor="id"
          itemsPerPageOptions={[10, 25, 50, 100]}
          onItemsPerPageChange={setItemsPerPage}
          showItemsPerPageFilter={true}
          className="h-full"
        />
      </div>
    </div>
  )
}
