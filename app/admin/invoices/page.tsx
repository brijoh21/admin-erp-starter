'use client'

import { useState, useEffect } from 'react'
import { FileText, MoreVertical, Download, Eye } from 'lucide-react'
import InvoiceSidebar from '@/components/admin/invoices/InvoiceSidebar'
import SearchHeader from '@/components/common/SearchHeader'
import { Invoice } from '@/types/invoice'
import { toast } from 'react-hot-toast'
import { format } from 'date-fns'

// Sample data - Replace with actual data from your API
const sampleDepartments = [
  'Finance',
  'Operations',
  'IT',
  'Marketing',
  'Sales'
]

const sampleInvoices: Invoice[] = [
  {
    id: '1',
    invoiceNumber: 'INV-2024-001',
    vendorName: 'Dubai Supplies LLC',
    date: '2024-01-15',
    dueDate: '2024-02-15',
    status: 'pending' as const,
    department: 'IT',
    notes: '',
    fileUrl: '',
    files: [],
    uploadedAt: '2024-01-27 6:05 PM',
    uploadedBy: 'John Doe'
  }
]

export default function InvoicesPage() {
  const [isUploadSidebarOpen, setIsUploadSidebarOpen] = useState(false)
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | undefined>(undefined)
  const [invoices, setInvoices] = useState<Invoice[]>(sampleInvoices)
  const [vendors, setVendors] = useState<Array<{ id: string; name: string }>>([])
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    // Fetch vendors from the API
    const fetchVendors = async () => {
      try {
        const response = await fetch('/api/vendors?type=dropdown')
        if (!response.ok) throw new Error('Failed to fetch vendors')
        const data = await response.json()
        console.log('Fetched vendors:', data)
        setVendors(data)
      } catch (error) {
        console.error('Error fetching vendors:', error)
        toast.error('Failed to load vendors')
      }
    }

    fetchVendors()
  }, [])

  const handleSaveInvoice = async (data: Invoice) => {
    try {
      // Add upload timestamp and user info
      const updatedData = {
        ...data,
        uploadedAt: new Date().toISOString(),
        uploadedBy: 'John Doe' // Replace with actual logged-in user
      }

      if (data.id) {
        // Update existing invoice
        setInvoices(prev => prev.map(inv => inv.id === data.id ? updatedData : inv))
      } else {
        // Add new invoice with generated ID
        const newInvoice = {
          ...updatedData,
          id: Math.random().toString(36).substr(2, 9)
        }
        setInvoices(prev => [...prev, newInvoice])
      }
    } catch (error) {
      console.error('Error saving invoice:', error)
      throw error
    }
  }

  const formatDateTime = (dateString: string) => {
    return format(new Date(dateString), 'MMM d, yyyy h:mm a')
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">All Invoices</h1>
            <p className="text-gray-500 mt-2">Manage and track all invoices</p>
          </div>
        </div>

        <SearchHeader
          searchPlaceholder="Search invoices..."
          onSearch={setSearchQuery}
          onFilter={() => {}}
          addButton={{
            label: "Upload Invoice",
            onClick: () => {
              setSelectedInvoice(undefined)
              setIsUploadSidebarOpen(true)
            }
          }}
        />
      </div>

      {/* Invoices Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Invoice</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vendor</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Invoice Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Uploaded</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Uploaded By</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {invoices.map((invoice) => (
              <tr key={invoice.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <FileText className="w-5 h-5 text-gray-400 mr-2" />
                    <div>
                      <div className="text-sm font-medium text-gray-900">{invoice.invoiceNumber}</div>
                      <div className="text-sm text-gray-500">{invoice.department}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{invoice.vendorName}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {format(new Date(invoice.date), 'MMM d, yyyy')}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {formatDateTime(invoice.uploadedAt)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {invoice.uploadedBy}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {invoice.status === 'pending' ? (
                    <div className="inline-flex items-center gap-1.5 bg-orange-50 px-2.5 py-1.5 rounded">
                      <div className="animate-spin">
                        <svg className="w-3 h-3 text-orange-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                      </div>
                      <span className="text-orange-700 text-xs font-medium">
                        Pending
                      </span>
                    </div>
                  ) : invoice.status === 'approved' ? (
                    <span className="bg-green-100 text-green-800 px-2.5 py-1.5 text-xs font-medium rounded-full">
                      Approved
                    </span>
                  ) : (
                    <span className="bg-gray-100 text-gray-800 px-2.5 py-1.5 text-xs font-medium rounded-full">
                      {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex items-center justify-end gap-2">
                    <button 
                      onClick={() => window.open(invoice.fileUrl, '_blank')}
                      className="text-gray-400 hover:text-gray-500"
                      title="View Invoice"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => {
                        setSelectedInvoice(invoice)
                        setIsUploadSidebarOpen(true)
                      }}
                      className="text-gray-400 hover:text-gray-500"
                      title="Edit Invoice"
                    >
                      <MoreVertical className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={() => window.open(invoice.fileUrl, '_blank')}
                      className="text-gray-400 hover:text-gray-500"
                      title="Download Invoice"
                    >
                      <Download className="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Upload/Edit Invoice Sidebar */}
      <InvoiceSidebar
        isOpen={isUploadSidebarOpen}
        onClose={() => {
          setIsUploadSidebarOpen(false)
          setSelectedInvoice(undefined)
        }}
        invoice={selectedInvoice}
        onSave={handleSaveInvoice}
        departments={sampleDepartments}
        vendors={vendors}
      />
    </div>
  )
} 