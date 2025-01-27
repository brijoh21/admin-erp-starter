'use client'

import { useState, useEffect } from 'react'
import { X, Save, Trash, Upload, Loader2, Info, FileText } from 'lucide-react'
import Image from 'next/image'
import { toast } from 'sonner'
import { Invoice } from '@/types/invoice'
import CustomSelect from '../common/CustomSelect'

interface InvoiceSidebarProps {
  isOpen: boolean
  onClose: () => void
  invoice?: Invoice
  onSave: (data: Invoice) => Promise<void>
  departments: string[]
  vendors?: Array<{ id: string; name: string }>
}

export default function InvoiceSidebar({
  isOpen,
  onClose,
  invoice,
  onSave,
  departments,
  vendors = []
}: InvoiceSidebarProps) {
  const defaultInvoice: Invoice = {
    invoiceNumber: new Date().getTime().toString(),
    vendorName: '',
    date: new Date().toISOString().split('T')[0],
    status: 'pending',
    department: '',
    notes: '',
    fileUrl: '',
    files: [],
    uploadedAt: new Date().toISOString(),
    uploadedBy: 'John Doe' // This should be replaced with actual logged-in user
  }

  const [editedInvoice, setEditedInvoice] = useState<Invoice>(invoice || defaultInvoice)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [filePreviews, setFilePreviews] = useState<string[]>(invoice?.files || [])
  const [isUploading, setIsUploading] = useState<boolean>(false)
  const [isSaving, setIsSaving] = useState<boolean>(false)

  const monthOptions = Array.from({ length: 12 }, (_, i) => {
    const date = new Date()
    date.setMonth(date.getMonth() + i)
    const value = date.toISOString().split('T')[0].substring(0, 7)
    const label = date.toLocaleString('default', { month: 'long', year: 'numeric' })
    return { value, label }
  })

  useEffect(() => {
    setEditedInvoice(invoice || defaultInvoice)
    setFilePreviews(invoice?.files || [])
  }, [invoice])

  const MAX_FILE_SIZE = 5 * 1024 * 1024
  const SUPPORTED_FORMATS = [
    'application/pdf',
    'image/jpeg',
    'image/png',
    'image/jpg'
  ]

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    const validFiles: File[] = []
    const newPreviews: string[] = []

    for (const file of files) {
      if (file.size > MAX_FILE_SIZE) {
        toast.error(`${file.name}: File size should be less than 5MB`)
        continue
      }

      if (!SUPPORTED_FORMATS.includes(file.type)) {
        toast.error(`${file.name}: Unsupported file format`)
        continue
      }

      validFiles.push(file)

      if (file.type.startsWith('image/')) {
        const preview = await new Promise<string>((resolve) => {
          const reader = new FileReader()
          reader.onloadend = () => resolve(reader.result as string)
          reader.readAsDataURL(file)
        })
        newPreviews.push(preview)
      } else {
        newPreviews.push('/pdf-icon.png')
      }
    }

    setSelectedFiles(prev => [...prev, ...validFiles])
    setFilePreviews(prev => [...prev, ...newPreviews])
    e.target.value = ''
  }

  const removeFile = (index: number) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index))
    setFilePreviews(prev => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (selectedFiles.length === 0) {
      toast.error('Please select at least one file to upload')
      return
    }
    
    setIsSaving(true)

    try {
      const fileUrls: string[] = []
      
      for (const file of selectedFiles) {
        const formData = new FormData()
        formData.append('file', file)
        
        const uploadResponse = await fetch('/api/upload', {
          method: 'POST',
          body: formData
        })

        if (!uploadResponse.ok) {
          throw new Error('Failed to upload file')
        }

        const uploadData = await uploadResponse.json()
        fileUrls.push(uploadData.url)
      }

      const updatedInvoice = {
        ...editedInvoice,
        files: fileUrls
      }

      await onSave(updatedInvoice)
      onClose()
      toast.success(invoice ? 'Invoice updated successfully' : 'Invoice uploaded successfully')
    } catch (error) {
      console.error('Error saving invoice:', error)
      toast.error('Failed to save invoice')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 transition-opacity z-40"
          onClick={onClose}
        />
      )}

      <div className={`fixed right-0 top-0 h-screen w-[400px] bg-gray-50 shadow-2xl
        transform transition-transform duration-300 z-50
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <form onSubmit={handleSubmit} className="h-full flex flex-col">
          {/* Header */}
          <div className="px-6 py-4 bg-white border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-900">
              {invoice ? 'Edit Invoice' : 'Upload Invoice'}
            </h2>
            <button 
              type="button"
              className="text-gray-400 hover:text-gray-500"
              onClick={onClose}
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-6">
            {/* File Upload Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label className="block text-sm font-medium text-gray-700">Invoice Files</label>
                <span className="text-xs text-gray-500">Max size: 5MB per file</span>
              </div>
              
              <div className="bg-white rounded-lg border-2 border-dashed border-gray-300 p-4">
                <div className="text-center p-4">
                  <FileText className="mx-auto h-12 w-12 text-gray-400" />
                  <div className="mt-4 flex flex-col items-center text-sm text-gray-600">
                    <p>Drag and drop your files here or</p>
                    <button
                      type="button"
                      onClick={() => document.getElementById('invoice-file-upload')?.click()}
                      className="mt-2 text-blue-600 hover:text-blue-500 font-medium"
                    >
                      Browse files
                    </button>
                  </div>
                  <p className="mt-2 text-xs text-gray-500">PDF, JPEG, or PNG</p>
                </div>

                <input
                  id="invoice-file-upload"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileChange}
                  className="hidden"
                  multiple
                />
              </div>

              {/* File Preview Grid */}
              {filePreviews.length > 0 && (
                <div className="grid grid-cols-2 gap-4">
                  {filePreviews.map((preview, index) => (
                    <div key={index} className="relative group">
                      <div className="relative w-full h-[100px] rounded-lg overflow-hidden bg-gray-100">
                        {preview.startsWith('data:image/') ? (
                          <Image
                            src={preview}
                            alt={`File preview ${index + 1}`}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center">
                            <FileText className="w-8 h-8 text-gray-400" />
                            <span className="mt-1 text-xs text-gray-600">PDF Document</span>
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFile(index)}
                        className="absolute top-2 right-2 p-1 bg-red-100 rounded-full 
                                 text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Trash className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Invoice Details */}
            <div className="space-y-4">
              <CustomSelect
                label="Vendor"
                placeholder="Select a vendor"
                options={(vendors || []).map(v => ({ value: v.id, label: v.name }))}
                value={editedInvoice.vendorName}
                onChange={(value) => setEditedInvoice(prev => ({
                  ...prev,
                  vendorName: value
                }))}
                required
              />

              <CustomSelect
                label="Invoice Month"
                placeholder="Select month"
                options={monthOptions}
                value={editedInvoice.date.substring(0, 7)}
                onChange={(value) => setEditedInvoice(prev => ({
                  ...prev,
                  date: value + '-01'
                }))}
                required
              />

              <CustomSelect
                label="Department"
                placeholder="Select department"
                options={departments.map(dept => ({ value: dept, label: dept }))}
                value={editedInvoice.department}
                onChange={(value) => setEditedInvoice(prev => ({
                  ...prev,
                  department: value
                }))}
                required
              />

              <div className="space-y-1">
                <label className="block text-sm font-medium text-gray-700">
                  Notes
                </label>
                <textarea
                  value={editedInvoice.notes}
                  onChange={(e) => setEditedInvoice(prev => ({
                    ...prev,
                    notes: e.target.value
                  }))}
                  rows={3}
                  className="w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm 
                           focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                           placeholder-gray-400 text-gray-900"
                  placeholder="Add any additional notes..."
                />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 bg-white border-t border-gray-200 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 
                       rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 
                       focus:ring-offset-2 focus:ring-blue-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving || selectedFiles.length === 0}
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent 
                       rounded-md shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 
                       focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 
                       disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Save Invoice
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </>
  )
} 