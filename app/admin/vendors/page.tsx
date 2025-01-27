'use client'

import { useState } from 'react'
import { Store, Mail, Phone, MoreVertical, Check, X } from 'lucide-react'
import { toast } from 'react-hot-toast'
import SearchHeader from '@/components/common/SearchHeader'
import BaseSidebar from '@/components/admin/shared/BaseSidebar'
import VendorForm from '@/components/admin/vendors/VendorForm'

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

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Vendors</h1>
          <p className="text-gray-500">Manage vendor information and invoices</p>
        </div>
      </div>

      <SearchHeader
        searchPlaceholder="Search vendors..."
        onSearch={setSearchQuery}
        onFilter={() => {}}
        addButton={{
          label: "Add Vendor",
          onClick: () => setIsOpen(true)
        }}
      />

      {/* Vendors Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vendor</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Invoices</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {vendors.map((vendor) => (
              <tr key={vendor.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <Store size={20} className="text-gray-400 mr-2" />
                    <span className="text-sm font-medium text-gray-900">{vendor.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <Mail size={16} />
                      {vendor.email}
                    </div>
                    <div className="flex items-center gap-1 mt-1">
                      <Phone size={16} />
                      {vendor.phone}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {vendor.totalInvoices} Invoices
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {vendor.status === 'active' ? (
                    <div className="inline-flex items-center gap-1.5 bg-green-50 px-2.5 py-1.5 rounded">
                      <Check className="w-3.5 h-3.5 text-green-600" />
                      <span className="text-green-700 text-xs font-medium">
                        Active
                      </span>
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-1.5 bg-red-50 px-2.5 py-1.5 rounded">
                      <X className="w-3.5 h-3.5 text-red-600" />
                      <span className="text-red-700 text-xs font-medium">
                        Inactive
                      </span>
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button 
                    onClick={() => {
                      setSelectedVendor(vendor)
                      setIsOpen(true)
                    }}
                    className="text-gray-400 hover:text-gray-500"
                  >
                    <MoreVertical size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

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
  )
} 