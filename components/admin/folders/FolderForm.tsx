'use client'

import { useState } from 'react'
import { Folder, Users } from 'lucide-react'

interface FolderFormProps {
  initialData?: {
    name: string
    description: string
    department: string
    status: string
  }
  onSubmit: (data: any) => Promise<void>
}

export default function FolderForm({ initialData, onSubmit }: FolderFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    description: initialData?.description || '',
    department: initialData?.department || '',
    status: initialData?.status || 'active'
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      await onSubmit(formData)
    } catch (error) {
      console.error('Error submitting form:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-gray-700">Folder Name</label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Folder className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            className="block w-full pl-10 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm
              focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400
              placeholder-gray-400 text-gray-900 transition-colors"
            placeholder="Enter folder name"
            required
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-gray-700">Description</label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
          className="block w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm
            focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400
            placeholder-gray-400 text-gray-900 transition-colors"
          placeholder="Enter folder description"
          rows={3}
        />
      </div>

      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-gray-700">Department</label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Users className="h-5 w-5 text-gray-400" />
          </div>
          <select
            value={formData.department}
            onChange={(e) => setFormData(prev => ({ ...prev, department: e.target.value }))}
            className="block w-full pl-10 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm
              focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400
              text-gray-900 transition-colors"
            required
          >
            <option value="">Select a department</option>
            <option value="IT">IT</option>
            <option value="Finance">Finance</option>
            <option value="Operations">Operations</option>
            <option value="Marketing">Marketing</option>
            <option value="Sales">Sales</option>
            <option value="HR">HR</option>
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-gray-700">Status</label>
        <select
          value={formData.status}
          onChange={(e) => setFormData(prev => ({ ...prev, status: e.target.value }))}
          className="block w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm
            focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400
            text-gray-900 transition-colors"
        >
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>
    </div>
  )
} 