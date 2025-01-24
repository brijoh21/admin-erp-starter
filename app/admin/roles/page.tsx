'use client'

import { useState } from 'react'
import { ShieldCheck, Search, Filter, Plus, MoreVertical, Check, X } from 'lucide-react'

interface Permission {
  id: string
  name: string
  description: string
}

interface Role {
  id: string
  name: string
  description: string
  usersCount: number
  permissions: string[]
  status: 'active' | 'inactive'
}

export default function RolesPage() {
  const permissions: Permission[] = [
    { id: 'p1', name: 'View Invoices', description: 'Can view all invoices' },
    { id: 'p2', name: 'Upload Documents', description: 'Can upload new documents' },
    { id: 'p3', name: 'Manage Users', description: 'Can manage system users' },
    { id: 'p4', name: 'Edit Settings', description: 'Can edit system settings' }
  ]

  const [roles] = useState<Role[]>([
    {
      id: '1',
      name: 'Administrator',
      description: 'Full system access',
      usersCount: 3,
      permissions: ['p1', 'p2', 'p3', 'p4'],
      status: 'active'
    },
    {
      id: '2',
      name: 'Manager',
      description: 'Department management access',
      usersCount: 5,
      permissions: ['p1', 'p2'],
      status: 'active'
    },
    {
      id: '3',
      name: 'User',
      description: 'Basic system access',
      usersCount: 12,
      permissions: ['p1'],
      status: 'active'
    }
  ])

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Roles & Permissions</h1>
          <p className="text-gray-500 mt-2">Manage system roles and their permissions</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors">
          <Plus size={20} />
          Add Role
        </button>
      </div>

      {/* Controls */}
      <div className="flex gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search roles..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button className="px-4 py-2 border border-gray-200 rounded-lg flex items-center gap-2 hover:bg-gray-50 transition-colors">
          <Filter size={20} />
          Filter
        </button>
      </div>

      {/* Roles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roles.map((role) => (
          <div key={role.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex items-center">
                <ShieldCheck size={24} className="text-blue-600 mr-3" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{role.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{role.description}</p>
                </div>
              </div>
              <button className="text-gray-400 hover:text-gray-500">
                <MoreVertical size={20} />
              </button>
            </div>

            <div className="mt-4">
              <div className="text-sm text-gray-500 mb-2">
                {role.usersCount} users assigned
              </div>
              
              <div className="space-y-2">
                {permissions.map((permission) => (
                  <div key={permission.id} className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">{permission.name}</span>
                    {role.permissions.includes(permission.id) ? (
                      <Check size={16} className="text-green-500" />
                    ) : (
                      <X size={16} className="text-gray-300" />
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100">
                <span className={`
                  px-2 py-1 text-xs font-medium rounded-full
                  ${role.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}
                `}>
                  {role.status.charAt(0).toUpperCase() + role.status.slice(1)}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
} 