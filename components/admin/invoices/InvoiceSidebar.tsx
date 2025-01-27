'use client'

import { useState, useEffect } from 'react'
import { X, Save, Trash, Upload, Loader2, Info, FileText, Calendar, Building2, Store, MessageSquare } from 'lucide-react'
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
    dueDate: new Date().toISOString().split('T')[0],
    status: 'pending',
    department: '',
    notes: '',
    fileUrl: '',
    files: [],
    uploadedAt: new Date().toISOString(),
    uploadedBy: 'John Doe'
  }

  const [editedInvoice, setEditedInvoice] = useState<Invoice>(invoice || defaultInvoice)
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [filePreviews, setFilePreviews] = useState<string[]>(invoice?.files || [])
  const [isUploading, setIsUploading] = useState<boolean>(false)
  const [isSaving, setIsSaving] = useState<boolean>(false)
  const [dragActive, setDragActive] = useState<boolean>(false)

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
  const SUPPORTED_FORMATS = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg']

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    const files = Array.from(e.dataTransfer.files)
    await processFiles(files)
  }

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    await processFiles(files)
    e.target.value = ''
  }

  const processFiles = async (files: File[]) => {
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
          className="fixed inset-0 bg-black/30 backdrop-blur-sm transition-opacity z-40"
          onClick={onClose}
        />
      )}

      <div className={`fixed right-0 top-0 h-screen w-[450px] bg-white shadow-2xl
        transform transition-transform duration-300 ease-in-out z-50
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <form onSubmit={handleSubmit} className="h-full flex flex-col">
          {/* Header with gradient */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-5">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-semibold text-white">
                  {invoice ? 'Edit Invoice' : 'Upload Invoice'}
                </h2>
                <p className="text-sm text-blue-100 mt-1">Fill in the information below to {invoice ? 'update' : 'upload'} your invoice</p>
              </div>
              <button 
                type="button"
                className="text-white/80 hover:text-white p-2 hover:bg-white/10 rounded-full transition-colors"
                onClick={onClose}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
            {/* File Upload Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Upload className="h-5 w-5 text-blue-500" />
                  <span className="text-sm font-medium text-gray-700">Upload Files</span>
                </div>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">Max: 5MB/file</span>
              </div>

              <div 
                className={`relative border-2 border-dashed rounded-lg p-6 transition-colors
                  ${dragActive 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-200 hover:border-gray-300 bg-gray-50/50'
                  }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  id="invoice-file-upload"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileChange}
                  className="hidden"
                  multiple
                />

                <div className="text-center">
                  <FileText className="mx-auto h-12 w-12 text-gray-400" />
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => document.getElementById('invoice-file-upload')?.click()}
                      className="text-blue-500 hover:text-blue-600 font-medium text-sm"
                    >
                      Click to upload
                    </button>
                    <span className="text-gray-500 text-sm"> or drag and drop</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">PDF, JPEG, or PNG</p>
                </div>
              </div>

              {/* Compact File Preview */}
              {filePreviews.length > 0 && (
                <div className="space-y-2">
                  {filePreviews.slice(0, 2).map((preview, index) => (
                    <div key={index} className="relative group bg-blue-50 rounded-lg p-2 pr-10">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded bg-white border border-blue-100 flex items-center justify-center">
                          {preview.startsWith('data:image/') ? (
                            <Image
                              src={preview}
                              alt={`File preview ${index + 1}`}
                              width={20}
                              height={20}
                              className="object-cover rounded"
                            />
                          ) : (
                            <FileText className="w-4 h-4 text-blue-400" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {selectedFiles[index]?.name || 'Document'}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFile(index)}
                          className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-gray-400 
                            hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                        >
                          <Trash className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                  {filePreviews.length > 2 && (
                    <div className="text-sm text-gray-500 pl-10">
                      +{filePreviews.length - 2} more files
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Invoice Details */}
            <div className="space-y-5">
              <div className="space-y-1.5">
                <CustomSelect
                  label="Select Vendor"
                  placeholder="Choose a vendor"
                  options={(vendors || []).map(v => ({ value: v.id, label: v.name }))}
                  value={editedInvoice.vendorName}
                  onChange={(value) => setEditedInvoice(prev => ({
                    ...prev,
                    vendorName: value
                  }))}
                  required
                />
              </div>

              <div className="space-y-1.5">
                <CustomSelect
                  label="Select Month"
                  placeholder="Choose invoice month"
                  options={monthOptions}
                  value={editedInvoice.date.substring(0, 7)}
                  onChange={(value) => setEditedInvoice(prev => ({
                    ...prev,
                    date: value + '-01'
                  }))}
                  required
                />
              </div>

              <div className="space-y-1.5">
                <CustomSelect
                  label="Select Department"
                  placeholder="Choose a department"
                  options={departments.map(dept => ({ value: dept, label: dept }))}
                  value={editedInvoice.department}
                  onChange={(value) => setEditedInvoice(prev => ({
                    ...prev,
                    department: value
                  }))}
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-gray-700">Additional Notes</label>
                <textarea
                  value={editedInvoice.notes}
                  onChange={(e) => setEditedInvoice(prev => ({
                    ...prev,
                    notes: e.target.value
                  }))}
                  rows={3}
                  className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm
                    focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400
                    placeholder-gray-400 text-gray-900 transition-colors"
                  placeholder="Add any additional notes..."
                />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="border-t border-gray-200 px-6 py-4">
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-800
                  bg-white border border-gray-300 rounded-lg hover:bg-gray-50
                  focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
                  transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="group h-10 px-5 bg-blue-600 text-white rounded-md flex items-center gap-2 
                  hover:bg-blue-700 active:bg-blue-800
                  transition-all duration-300 sm:w-auto w-full justify-center
                  transform hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/20
                  active:scale-[0.98] active:shadow-md
                  relative overflow-hidden
                  before:absolute before:inset-0 before:bg-blue-400/20 
                  before:translate-x-[-100%] hover:before:translate-x-[100%]
                  before:transition-transform before:duration-700
                  before:pointer-events-none
                  disabled:opacity-50 disabled:cursor-not-allowed
                  disabled:hover:scale-100 disabled:hover:shadow-none"
              >
                <span className="relative flex items-center gap-2">
                  {isSaving ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      <span>Save Changes</span>
                    </>
                  )}
                </span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  )
} 