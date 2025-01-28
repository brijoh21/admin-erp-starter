'use client'

import { useState } from 'react'
import { Search, Plus, ShieldCheck, Save, Pencil } from 'lucide-react'
import SearchHeader from '@/components/common/SearchHeader'
import BaseSidebar from '@/components/admin/shared/BaseSidebar'
import DashboardHeader from '@/components/common/DashboardHeader'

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

  const [selectedRole, setSelectedRole] = useState<Role>(roles[0])
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [editingRole, setEditingRole] = useState<Role | null>(null)

  const handleSubmit = async (data: any) => {
    try {
      if (editingRole) {
        const updatedRoles = roles.map(role => 
          role.id === editingRole.id ? { ...editingRole, ...data } : role
        )
        setRoles(updatedRoles)
      } else {
        const newRole: Role = {
          id: (roles.length + 1).toString(),
          name: data.name,
          description: data.description,
          permissions: Object.fromEntries(
            Object.values(MODULES).flat().map(module => [
              module,
              { read: false, create: false, edit: false, delete: false }
            ])
          )
        }
        setRoles([...roles, newRole])
      }
      setIsOpen(false)
      setEditingRole(null)
    } catch (error) {
      console.error('Error:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader 
        title="Roles & Permissions" 
        subtitle="Manage user roles and their access permissions"
      />
      
      <div className="p-8">
        <SearchHeader
          searchPlaceholder="Search roles..."
          onSearch={setSearchQuery}
          onFilter={() => {}}
          addButton={{
            label: "Create Role",
            onClick: () => setIsOpen(true)
          }}
        />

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
                      ${selectedRole.id === role.id 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 hover:border-blue-500'
                      }
                    `}
                  >
                    <div className="flex items-start gap-3">
                      <ShieldCheck className={`mt-1 ${selectedRole.id === role.id ? 'text-blue-500' : 'text-gray-400'}`} size={20} />
                      <div>
                        <h3 className="font-medium text-gray-900">{role.name}</h3>
                        <p className="text-sm text-gray-500">{role.description}</p>
                      </div>
                    </div>
                  </button>
                  <button
                    onClick={() => {
                      setEditingRole(role)
                      setIsOpen(true)
                    }}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Pencil size={16} className="text-gray-500 hover:text-blue-600" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Permissions Section */}
          <div className="w-2/3 bg-white rounded-lg shadow-sm p-6">
            <div className="bg-gray-50 -mx-6 px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Permissions</h2>
              <p className="text-sm text-gray-500 mt-1">Configure access levels for each module</p>
            </div>

            <div className="mt-6 space-y-8">
              {Object.entries(MODULES).map(([section, modules]) => (
                <div key={section} className="space-y-4">
                  <h3 className="text-sm font-medium text-gray-500">{section}</h3>
                  <div className="space-y-4">
                    {modules.map((module) => (
                      <div key={module} className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
                        <span className="text-sm font-medium text-gray-700 capitalize">{module}</span>
                        <div className="flex items-center gap-4">
                          {['read', 'create', 'edit', 'delete'].map((action) => (
                            <label key={action} className="flex items-center gap-2">
                              <input
                                type="checkbox"
                                checked={selectedRole.permissions[module]?.[action as keyof typeof selectedRole.permissions[typeof module]] || false}
                                onChange={(e) => {
                                  const updatedRole = {
                                    ...selectedRole,
                                    permissions: {
                                      ...selectedRole.permissions,
                                      [module]: {
                                        ...selectedRole.permissions[module],
                                        [action]: e.target.checked
                                      }
                                    }
                                  }
                                  setSelectedRole(updatedRole)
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

        <BaseSidebar
          isOpen={isOpen}
          onClose={() => {
            setIsOpen(false)
            setEditingRole(null)
          }}
          title={editingRole ? 'Edit Role' : 'Create Role'}
          subtitle={editingRole 
            ? 'Update the role information below' 
            : 'Fill in the information below to create a new role'
          }
          onSubmit={handleSubmit}
          submitLabel={editingRole ? 'Save Changes' : 'Create Role'}
        >
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Role Name
              </label>
              <input
                type="text"
                value={editingRole?.name || ''}
                onChange={(e) => {
                  if (editingRole) {
                    setEditingRole({ ...editingRole, name: e.target.value })
                  }
                }}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400
                  placeholder-gray-400 text-gray-900 transition-colors"
                placeholder="Enter role name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={editingRole?.description || ''}
                onChange={(e) => {
                  if (editingRole) {
                    setEditingRole({ ...editingRole, description: e.target.value })
                  }
                }}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm
                  focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400
                  placeholder-gray-400 text-gray-900 transition-colors"
                placeholder="Enter role description"
                rows={3}
              />
            </div>
          </div>
        </BaseSidebar>
      </div>
    </div>
  )
} 