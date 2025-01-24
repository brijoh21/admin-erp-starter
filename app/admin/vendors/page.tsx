'use client'

import { useState } from 'react'
import { Store, Search, Filter, Plus, MoreVertical, Mail, Phone, DollarSign } from 'lucide-react'

interface Vendor {
  id: string
  name: string
  email: string
  phone: string
  totalInvoices: number
  totalAmount: number
  category: string
  status: 'active' | 'inactive'
}

export default function VendorsPage() {
  const [vendors] = useState<Vendor[]>([
    {
      id: '1',
      name: 'Tech Solutions LLC',
      email: 'contact@techsolutions.com',
      phone: '+971 50 123 4567',
      totalInvoices: 45,
      totalAmount: 125000,
      category: 'IT Services',
      status: 'active'
    },
    {
      id: '2',
      name: 'Office Supplies Co',
      email: 'sales@officesupplies.com',
      phone: '+971 55 234 5678',
      totalInvoices: 32,
      totalAmount: 45000,
      category: 'Office Supplies',
      status: 'active'
    },
    {
      id: '3',
      name: 'Marketing Experts',
      email: 'info@marketingexperts.com',
      phone: '+971 52 345 6789',
      totalInvoices: 28,
      totalAmount: 85000,
      category: 'Marketing',
      status: 'inactive'
    }
  ])

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Vendors</h1>
          <p className="text-gray-500 mt-2">Manage vendor information and invoices</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors">
          <Plus size={20} />
          Add Vendor
        </button>
      </div>

      {/* Controls */}
      <div className="flex gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search vendors..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button className="px-4 py-2 border border-gray-200 rounded-lg flex items-center gap-2 hover:bg-gray-50 transition-colors">
          <Filter size={20} />
          Filter
        </button>
      </div>

      {/* Vendors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vendors.map((vendor) => (
          <div key={vendor.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex items-center">
                <Store size={24} className="text-blue-600 mr-3" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{vendor.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{vendor.category}</p>
                </div>
              </div>
              <button className="text-gray-400 hover:text-gray-500">
                <MoreVertical size={20} />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex items-center text-sm">
                <Mail size={16} className="text-gray-400 mr-2" />
                <span className="text-gray-600">{vendor.email}</span>
              </div>
              <div className="flex items-center text-sm">
                <Phone size={16} className="text-gray-400 mr-2" />
                <span className="text-gray-600">{vendor.phone}</span>
              </div>
              <div className="flex items-center text-sm">
                <DollarSign size={16} className="text-gray-400 mr-2" />
                <span className="text-gray-600">AED {vendor.totalAmount.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">{vendor.totalInvoices} Invoices</span>
                <span className={`
                  px-2 py-1 text-xs font-medium rounded-full
                  ${vendor.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}
                `}>
                  {vendor.status.charAt(0).toUpperCase() + vendor.status.slice(1)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
} 