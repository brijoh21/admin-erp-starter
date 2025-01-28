'use client'

import { useState } from 'react'
import { Store, Mail, Phone, MoreVertical, Check, X } from 'lucide-react'
import { toast } from 'react-hot-toast'
import SearchHeader from '@/components/common/SearchHeader'
import BaseSidebar from '@/components/admin/shared/BaseSidebar'
import VendorForm from '@/components/admin/vendors/VendorForm'
import Table from '@/components/common/Table'
import DashboardHeader from '@/components/common/DashboardHeader'

interface Vendor {
  id: string
  name: string
  email: string
  phone: string
  totalInvoices: number
  status: 'active' | 'inactive'
}

export default function VendorsPage() {
  const [vendors, setVendors] = useState<Vendor[]>([
    {
      id: '1',
      name: 'Tech Solutions LLC',
      email: 'contact@techsolutions.com',
      phone: '+971 50 123 4567',
      totalInvoices: 45,
      status: 'active'
    },
    {
      id: '2',
      name: 'Office Supplies Co',
      email: 'sales@officesupplies.com',
      phone: '+971 55 234 5678',
      totalInvoices: 32,
      status: 'active'
    },
    {
      id: '3',
      name: 'Marketing Experts',
      email: 'info@marketingexperts.com',
      phone: '+971 52 345 6789',
      totalInvoices: 28,
      status: 'inactive'
    }
  ])
  const [isOpen, setIsOpen] = useState(false)
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const handleSubmit = async (data: any) => {
    try {
      // Add your API call here
      console.log('Submitting:', data)
      toast.success(selectedVendor ? 'Vendor updated successfully' : 'Vendor created successfully')
      setIsOpen(false)
      setSelectedVendor(null)
    } catch (error) {
      console.error('Error:', error)
      toast.error('Failed to save vendor')
    }
  }

  const columns = [
    {
      header: 'Vendor',
      accessor: 'name' as const,
      cell: (vendor: Vendor) => (
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 flex-shrink-0 rounded-lg bg-blue-50 flex items-center justify-center">
            <Store className="h-5 w-5 text-blue-600" />
          </div>
          <span className="text-sm font-medium text-gray-900">{vendor.name}</span>
        </div>
      )
    },
    {
      header: 'Contact',
      accessor: 'email' as const,
      cell: (vendor: Vendor) => (
        <div className="text-sm text-gray-500">
          <div className="flex items-center gap-2 mb-1">
            <div className="h-6 w-6 rounded-md bg-gray-50 flex items-center justify-center">
              <Mail className="h-3.5 w-3.5 text-gray-500" />
            </div>
            <span>{vendor.email}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-md bg-gray-50 flex items-center justify-center">
              <Phone className="h-3.5 w-3.5 text-gray-500" />
            </div>
            <span>{vendor.phone}</span>
          </div>
        </div>
      )
    },
    {
      header: 'Total Invoices',
      accessor: 'totalInvoices' as const,
      cell: (vendor: Vendor) => (
        <span className="text-sm text-gray-900">{vendor.totalInvoices} Invoices</span>
      )
    },
    {
      header: 'Status',
      accessor: 'status' as const,
      cell: (vendor: Vendor) => (
        vendor.status === 'active' ? (
          <div className="inline-flex items-center gap-1.5 bg-green-50 px-2.5 py-1.5 rounded">
            <Check className="w-3.5 h-3.5 text-green-600" />
            <span className="text-green-700 text-xs font-medium">Active</span>
          </div>
        ) : (
          <div className="inline-flex items-center gap-1.5 bg-red-50 px-2.5 py-1.5 rounded">
            <X className="w-3.5 h-3.5 text-red-600" />
            <span className="text-red-700 text-xs font-medium">Inactive</span>
          </div>
        )
      )
    },
    {
      header: 'Actions',
      accessor: 'actions' as const,
      cell: (vendor: Vendor) => (
        <button 
          onClick={() => {
            setSelectedVendor(vendor)
            setIsOpen(true)
          }}
          className="text-gray-400 hover:text-gray-500 rounded-lg p-1 hover:bg-gray-100 transition-colors"
        >
          <MoreVertical className="w-5 h-5" />
        </button>
      )
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader 
        title="Vendors" 
        subtitle="Manage vendor information and invoices"
      />
      
      <div className="p-8">
        <SearchHeader
          searchPlaceholder="Search vendors..."
          onSearch={setSearchQuery}
          onFilter={() => {}}
          addButton={{
            label: "Add Vendor",
            onClick: () => setIsOpen(true)
          }}
        />

        <Table
          columns={columns}
          data={vendors}
        />

        <BaseSidebar
          isOpen={isOpen}
          onClose={() => {
            setIsOpen(false)
            setSelectedVendor(null)
          }}
          title={selectedVendor ? 'Edit Vendor' : 'Add Vendor'}
          subtitle={selectedVendor 
            ? 'Update the vendor information below' 
            : 'Fill in the information below to create a new vendor'
          }
          onSubmit={handleSubmit}
          submitLabel={selectedVendor ? 'Save Changes' : 'Create Vendor'}
        >
          <VendorForm
            initialData={selectedVendor ? {
              name: selectedVendor.name,
              email: selectedVendor.email,
              phone: selectedVendor.phone,
              status: selectedVendor.status
            } : undefined}
            onSubmit={handleSubmit}
          />
        </BaseSidebar>
      </div>
    </div>
  )
} 