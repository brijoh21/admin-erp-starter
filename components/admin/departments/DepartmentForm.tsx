'use client'

import { useState } from 'react'
import { Building2, Users } from 'lucide-react'

interface DepartmentFormProps {
  initialData?: {
    name: string
    description: string
    manager: string
    status: string
  }
  onSubmit: (data: any) => Promise<void>
}

export default function DepartmentForm({ initialData, onSubmit }: DepartmentFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    description: initialData?.description || '',
    manager: initialData?.manager || '',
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
        <label className="block text-sm font-medium text-gray-700">Department Name</label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Building2 className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            className="block w-full pl-10 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm
              focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400
              placeholder-gray-400 text-gray-900 transition-colors"
            placeholder="Enter department name"
            required
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-gray-700">Description</label>
        <textarea
          value={formData.description}
          onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
          rows={3}
          className="block w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm
            focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400
            placeholder-gray-400 text-gray-900 transition-colors"
          placeholder="Enter department description"
        />
      </div>

      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-gray-700">Department Manager</label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Users className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            value={formData.manager}
            onChange={(e) => setFormData(prev => ({ ...prev, manager: e.target.value }))}
            className="block w-full pl-10 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm
              focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400
              placeholder-gray-400 text-gray-900 transition-colors"
            placeholder="Enter manager name"
          />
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