'use client'

import { useState } from 'react'
import { Tags, Plus, Filter, Search, Check, X, MoreVertical } from 'lucide-react'
import SearchHeader from '@/components/common/SearchHeader'
import DashboardHeader from '@/components/common/DashboardHeader'
import Table from '@/components/common/Table'
import { useNotifications } from '@/contexts/NotificationsContext'
import { toast } from 'react-hot-toast'

interface Category {
  id: string
  name: string
  description: string
  totalInvoices: number
  totalAmount: number
  status: 'active' | 'inactive'
}

export default function CategoriesPage() {
  const [categories] = useState<Category[]>([
    {
      id: '1',
      name: 'IT Services',
      description: 'Technology and software related expenses',
      totalInvoices: 45,
      totalAmount: 75000,
      status: 'active'
    },
    {
      id: '2',
      name: 'Office Supplies',
      description: 'General office materials and supplies',
      totalInvoices: 32,
      totalAmount: 12500,
      status: 'active'
    },
    {
      id: '3',
      name: 'Marketing',
      description: 'Marketing and advertising expenses',
      totalInvoices: 28,
      totalAmount: 45000,
      status: 'inactive'
    }
  ])

  const [searchQuery, setSearchQuery] = useState('')
  const { addNotification } = useNotifications()

  const handleAddCategory = () => {
    // Add your category creation logic here
    addNotification({
      title: 'New Category Added',
      message: 'A new expense category has been created',
      isRead: false
    })
    toast.success('Category created successfully')
  }

  const columns = [
    {
      header: 'Category',
      accessor: 'name' as const,
      cell: (category: Category) => (
        <div className="flex items-center">
          <div className="h-10 w-10 flex-shrink-0 rounded-lg bg-blue-50 flex items-center justify-center">
            <Tags className="h-5 w-5 text-blue-600" />
          </div>
          <span className="text-sm font-medium text-gray-900 ml-3">{category.name}</span>
        </div>
      )
    },
    {
      header: 'Description',
      accessor: 'description' as const,
      cell: (category: Category) => (
        <span className="text-sm text-gray-600">{category.description}</span>
      )
    },
    {
      header: 'Total Invoices',
      accessor: 'totalInvoices' as const,
      cell: (category: Category) => (
        <span className="text-sm text-gray-900">{category.totalInvoices}</span>
      )
    },
    {
      header: 'Total Amount',
      accessor: 'totalAmount' as const,
      cell: (category: Category) => (
        <span className="text-sm text-gray-900">AED {category.totalAmount.toLocaleString()}</span>
      )
    },
    {
      header: 'Status',
      accessor: 'status' as const,
      cell: (category: Category) => (
        <span className={`
          inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium
          ${category.status === 'active' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}
        `}>
          {category.status === 'active' ? (
            <Check className="w-3.5 h-3.5" />
          ) : (
            <X className="w-3.5 h-3.5" />
          )}
          {category.status.charAt(0).toUpperCase() + category.status.slice(1)}
        </span>
      )
    },
    {
      header: 'Actions',
      accessor: 'actions' as const,
      cell: (category: Category) => (
        <button className="text-gray-400 hover:text-gray-500 rounded-lg p-1 hover:bg-gray-100 transition-colors">
          <MoreVertical className="w-5 h-5" />
        </button>
      )
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader 
        title="Categories" 
        subtitle="Manage invoice categories"
      />
      
      <div className="p-8">
        <SearchHeader
          searchPlaceholder="Search categories..."
          onSearch={setSearchQuery}
          onFilter={() => {}}
          addButton={{
            label: "Add Category",
            onClick: handleAddCategory
          }}
        />

        <Table
          columns={columns}
          data={categories}
        />
      </div>
    </div>
  )
} 