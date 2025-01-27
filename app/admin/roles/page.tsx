'use client'

import { useState } from 'react'
import { Search, Plus, ShieldCheck, Save, Pencil, Filter } from 'lucide-react'
import FormSidebar from '@/components/admin/shared/FormSidebar'
import React from 'react'

interface Role {
  id: string
  name: string
  description: string
  permissions: {
    [key: string]: {
      read: boolean
      create: boolean
      edit: boolean
      delete: boolean
    }
  }
}

// Define available modules
const MODULES = {
  'MAIN': ['dashboard', 'invoices'],
  'RECORDS': ['departments', 'folders', 'vendors'],
  'MANAGEMENT': ['users', 'roles']
}

export default function RolesPage() {
  const [roles, setRoles] = useState<Role[]>([
    {
      id: '1',
      name: 'Admin',
      description: 'Full system access',
      permissions: {
        dashboard: { read: true, create: true, edit: true, delete: true },
        invoices: { read: true, create: true, edit: true, delete: true },
        departments: { read: true, create: true, edit: true, delete: true },
        folders: { read: true, create: true, edit: true, delete: true },
        vendors: { read: true, create: true, edit: true, delete: true },
        users: { read: true, create: true, edit: true, delete: true },
        roles: { read: true, create: true, edit: true, delete: true }
      }
    },
    {
      id: '2',
      name: 'Manager',
      description: 'Limited system access',
      permissions: {
        dashboard: { read: true, create: false, edit: false, delete: false },
        invoices: { read: true, create: true, edit: true, delete: false },
        departments: { read: true, create: false, edit: false, delete: false },
        folders: { read: true, create: true, edit: true, delete: false },
        vendors: { read: true, create: true, edit: true, delete: false },
        users: { read: false, create: false, edit: false, delete: false },
        roles: { read: false, create: false, edit: false, delete: false }
      }
    }
  ])

  const [selectedRole, setSelectedRole] = useState<Role | null>(null)
  const [isCreateSidebarOpen, setIsCreateSidebarOpen] = useState(false)
  const [newRole, setNewRole] = useState({
    name: '',
    description: '',
    permissions: Object.fromEntries(
      Object.values(MODULES).flat().map(module => [
        module,
        { read: false, create: false, edit: false, delete: false }
      ])
    )
  })

  const [isEditMode, setIsEditMode] = useState(false)
  const [editingRole, setEditingRole] = useState<Role | null>(null)

  const handleCreateRole = () => {
    if (!newRole.name) return

    const role: Role = {
      id: (roles.length + 1).toString(),
      ...newRole
    }

    setRoles([...roles, role])
    setNewRole({
      name: '',
      description: '',
      permissions: Object.fromEntries(
        Object.values(MODULES).flat().map(module => [
          module,
          { read: false, create: false, edit: false, delete: false }
        ])
      )
    })
    setIsCreateSidebarOpen(false)
  }

  const handleEditRole = () => {
    if (!editingRole?.name) return

    const updatedRoles = roles.map(role => 
      role.id === editingRole.id ? editingRole : role
    )
    setRoles(updatedRoles)
    setEditingRole(null)
    setIsCreateSidebarOpen(false)
    setIsEditMode(false)
  }

  const startEditing = (role: Role) => {
    setEditingRole(role)
    setIsEditMode(true)
    setIsCreateSidebarOpen(true)
  }

  return (
    <div className="p-8">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Roles & Permissions</h1>
            <p className="mt-1 text-sm text-gray-500">Manage user roles and access permissions</p>
          </div>
        </div>

        <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search roles..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200">
            <Filter className="h-5 w-5" />
            <span>Filter</span>
          </button>
          <button
            onClick={() => {
              setSelectedRole(null)
              setIsCreateSidebarOpen(true)
            }}
            className="flex items-center gap-2 px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            <Plus className="h-5 w-5" />
            <span>Create Role</span>
          </button>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Roles List */}
        <div className="w-1/3">
          <div className="space-y-2">
            {roles.map((role) => (
              <div key={role.id} className="relative group">
                <button
                  onClick={() => setSelectedRole(role)}
                  className={`
                    w-full p-4 rounded-lg border text-left
                    ${selectedRole?.id === role.id 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-200 hover:border-blue-500'
                    }
                  `}
                >
                  <div className="flex items-start gap-3">
                    <ShieldCheck className={`mt-1 ${selectedRole?.id === role.id ? 'text-blue-500' : 'text-gray-400'}`} size={20} />
                    <div>
                      <h3 className="font-medium text-gray-900">{role.name}</h3>
                      <p className="text-sm text-gray-500">{role.description}</p>
                    </div>
                  </div>
                </button>
                <button
                  onClick={() => startEditing(role)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Pencil size={16} className="text-gray-500 hover:text-blue-600" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Permissions Table */}
        <div className="flex-1 bg-white rounded-lg border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Permissions for {selectedRole?.name}</h2>
            <p className="text-sm text-gray-500 mt-1">{selectedRole?.description}</p>
          </div>
          
          <div className="p-6">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left pb-4 font-semibold text-gray-900 w-1/3">Module</th>
                  <th className="text-center pb-4 font-semibold text-gray-900 w-1/6">Read</th>
                  <th className="text-center pb-4 font-semibold text-gray-900 w-1/6">Create</th>
                  <th className="text-center pb-4 font-semibold text-gray-900 w-1/6">Edit</th>
                  <th className="text-center pb-4 font-semibold text-gray-900 w-1/6">Delete</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(MODULES).map(([section, modules]) => (
                  <React.Fragment key={section}>
                    <tr>
                      <td colSpan={5} className="pt-6 pb-2">
                        <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wider">{section}</h3>
                      </td>
                    </tr>
                    {modules.map(module => (
                      <tr key={module} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 pl-4 text-gray-900 font-medium capitalize">{module}</td>
                        {['read', 'create', 'edit', 'delete'].map((action) => (
                          <td key={action} className="py-4">
                            <div className="flex items-center justify-center">
                              <input
                                type="checkbox"
                                checked={selectedRole?.permissions[module][action as keyof typeof selectedRole.permissions[typeof module]]}
                                className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-not-allowed"
                                disabled
                              />
                            </div>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Create/Edit Role Sidebar */}
      <FormSidebar
        isOpen={isCreateSidebarOpen}
        onClose={() => {
          setIsCreateSidebarOpen(false)
          setIsEditMode(false)
          setEditingRole(null)
        }}
        title={isEditMode ? "Edit Role" : "Create New Role"}
      >
        <div className="flex flex-col h-full">
          <div className="flex-1 space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">
                Role Name
              </label>
              <input
                type="text"
                value={isEditMode ? editingRole?.name : newRole.name}
                onChange={(e) => {
                  if (isEditMode && editingRole) {
                    setEditingRole({ ...editingRole, name: e.target.value })
                  } else {
                    setNewRole({ ...newRole, name: e.target.value })
                  }
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder-gray-500"
                placeholder="Enter role name"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">
                Description
              </label>
              <textarea
                value={isEditMode ? editingRole?.description : newRole.description}
                onChange={(e) => {
                  if (isEditMode && editingRole) {
                    setEditingRole({ ...editingRole, description: e.target.value })
                  } else {
                    setNewRole({ ...newRole, description: e.target.value })
                  }
                }}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 placeholder-gray-500"
                placeholder="Enter role description"
                rows={3}
              />
            </div>

            <div className="flex-1 overflow-y-auto">
              <h3 className="font-bold text-gray-900 mb-4">Permissions</h3>
              <div className="space-y-6">
                {Object.entries(MODULES).map(([section, modules]) => (
                  <div key={section} className="bg-white rounded-lg">
                    <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">{section}</h4>
                    <div className="space-y-4">
                      {modules.map(module => (
                        <div key={module} className="bg-gray-50 rounded-lg p-4">
                          <div className="flex items-center mb-3">
                            <span className="text-base font-semibold text-gray-900 capitalize">{module}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            {['read', 'create', 'edit', 'delete'].map((action) => (
                              <label key={action} className="flex items-center gap-1.5 hover:bg-gray-100 p-1.5 rounded transition-colors">
                                <input
                                  type="checkbox"
                                  checked={isEditMode 
                                    ? editingRole?.permissions[module][action as keyof typeof editingRole.permissions[typeof module]]
                                    : newRole.permissions[module][action as keyof typeof newRole.permissions[typeof module]]
                                  }
                                  onChange={(e) => {
                                    if (isEditMode && editingRole) {
                                      setEditingRole({
                                        ...editingRole,
                                        permissions: {
                                          ...editingRole.permissions,
                                          [module]: {
                                            ...editingRole.permissions[module],
                                            [action]: e.target.checked
                                          }
                                        }
                                      })
                                    } else {
                                      setNewRole({
                                        ...newRole,
                                        permissions: {
                                          ...newRole.permissions,
                                          [module]: {
                                            ...newRole.permissions[module],
                                            [action]: e.target.checked
                                          }
                                        }
                                      })
                                    }
                                  }}
                                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                />
                                <span className="text-xs font-medium text-gray-800 capitalize">{action}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="sticky bottom-0 bg-white border-t border-gray-200 pt-4 pb-4 mt-8">
            <div className="flex justify-end gap-3">
              <button
                onClick={() => {
                  setIsCreateSidebarOpen(false)
                  setIsEditMode(false)
                  setEditingRole(null)
                }}
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-800"
              >
                Cancel
              </button>
              <button
                onClick={isEditMode ? handleEditRole : handleCreateRole}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
              >
                <Save size={18} />
                {isEditMode ? 'Save Changes' : 'Create Role'}
              </button>
            </div>
          </div>
        </div>
      </FormSidebar>
    </div>
  )
} 