'use client'

import { useState } from 'react'
import { Users, Mail } from 'lucide-react'

interface UserFormProps {
  initialData?: {
    name: string
    email: string
    role: string
    department: string
    status: string
  }
  onSubmit: (data: any) => Promise<void>
}

export default function UserForm({ initialData, onSubmit }: UserFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    email: initialData?.email || '',
    role: initialData?.role || '',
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
        <label className="block text-sm font-medium text-gray-700">Full Name</label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Users className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            className="block w-full pl-10 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm
              focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400
              placeholder-gray-400 text-gray-900 transition-colors"
            placeholder="Enter user's full name"
            required
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-gray-700">Email Address</label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Mail className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
            className="block w-full pl-10 px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm
              focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400
              placeholder-gray-400 text-gray-900 transition-colors"
            placeholder="Enter email address"
            required
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-gray-700">Role</label>
        <select
          value={formData.role}
          onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value }))}
          className="block w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm
            focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400
            text-gray-900 transition-colors"
          required
        >
          <option value="">Select a role</option>
          <option value="Admin">Admin</option>
          <option value="Manager">Manager</option>
          <option value="User">User</option>
        </select>
      </div>

      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-gray-700">Department</label>
        <select
          value={formData.department}
          onChange={(e) => setFormData(prev => ({ ...prev, department: e.target.value }))}
          className="block w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm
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