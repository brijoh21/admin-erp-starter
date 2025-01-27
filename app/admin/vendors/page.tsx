'use client'

import { useState } from 'react'
import { Store, Mail, Phone, MoreVertical } from 'lucide-react'
import SearchHeader from '@/components/common/SearchHeader'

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
  const [isLoading, setIsLoading] = useState(true)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="p-8">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Vendors</h1>
            <p className="mt-1 text-sm text-gray-500">Manage vendor information and invoices</p>
          </div>
        </div>

        <SearchHeader
          searchPlaceholder="Search vendors..."
          onSearch={setSearchQuery}
          onFilter={() => {}}
          addButton={{
            label: "Add Vendor",
            onClick: () => setIsFormOpen(true)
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
                    <span className={`
                      px-2 py-1 text-xs font-medium rounded-full
                      ${vendor.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}
                    `}>
                      {vendor.status.charAt(0).toUpperCase() + vendor.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-gray-400 hover:text-gray-500">
                      <MoreVertical size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
} 