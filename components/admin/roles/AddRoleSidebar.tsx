'use client'

import { useState, useEffect } from 'react'
import BaseSidebar from '@/components/admin/shared/BaseSidebar'
import { ModernInput } from '@/components/ui/modern-input'
import { Badge } from '@/components/ui/Badge'
import { supabase } from '@/lib/supabase'
import { Shield, Save, X, Settings, Check } from 'lucide-react'

interface Role {
  id: string
  name: string
  description: string
  permissions: any
  is_active: boolean
  created_at: string
  updated_at: string
}

interface AddRoleSidebarProps {
  role?: Role | null
  onClose: () => void
}

const PERMISSION_CATEGORIES = {
  'Dashboard': ['dashboard'],
  'Products': ['products'],
  'Inventory': ['inventory'],
  'Sales': ['sales', 'pos'],
  'Purchases': ['purchases'],
  'Reports': ['reports'],
  'Users': ['users'],
  'Roles': ['roles'],
  'Settings': ['settings'],
  'Languages': ['languages']
}

export default function AddRoleSidebar({ role, onClose }: AddRoleSidebarProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    is_active: true
  })
  const [permissions, setPermissions] = useState<Record<string, boolean>>({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const isEditing = !!role

  useEffect(() => {
    if (role) {
      setFormData({
        name: role.name,
        description: role.description,
        is_active: role.is_active
      })
      
      // Parse existing permissions
      if (role.permissions && typeof role.permissions === 'object') {
        setPermissions(role.permissions)
      }
    } else {
      // Initialize with default permissions for new roles
      const defaultPermissions: Record<string, boolean> = {}
      Object.values(PERMISSION_CATEGORIES).flat().forEach(permission => {
        defaultPermissions[permission] = false
      })
      setPermissions(defaultPermissions)
    }
  }, [role])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      if (!formData.name || !formData.description) {
        throw new Error('Please fill in all required fields')
      }

      const roleData = {
        name: formData.name,
        description: formData.description,
        permissions: permissions,
        is_active: formData.is_active,
        updated_at: new Date().toISOString()
      }

      if (isEditing) {
        // Update existing role
        const { error } = await supabase
          .from('user_roles')
          .update(roleData)
          .eq('id', role.id)

        if (error) throw error

        alert('Role updated successfully!')
      } else {
        // Create new role
        const { error } = await supabase
          .from('user_roles')
          .insert([roleData])

        if (error) throw error

        alert('Role created successfully!')
      }

      onClose()
    } catch (error: any) {
      console.error('Error saving role:', error)
      setError(error.message || 'Failed to save role')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handlePermissionChange = (permission: string, checked: boolean) => {
    setPermissions(prev => ({
      ...prev,
      [permission]: checked
    }))
  }

  const handleCategoryToggle = (category: string, checked: boolean) => {
    const categoryPermissions = PERMISSION_CATEGORIES[category as keyof typeof PERMISSION_CATEGORIES]
    if (categoryPermissions) {
      setPermissions(prev => {
        const newPermissions = { ...prev }
        categoryPermissions.forEach(permission => {
          newPermissions[permission] = checked
        })
        return newPermissions
      })
    }
  }

  const getCategoryStatus = (category: string) => {
    const categoryPermissions = PERMISSION_CATEGORIES[category as keyof typeof PERMISSION_CATEGORIES]
    if (!categoryPermissions) return 'none'
    
    const checkedCount = categoryPermissions.filter(permission => permissions[permission]).length
    if (checkedCount === 0) return 'none'
    if (checkedCount === categoryPermissions.length) return 'all'
    return 'partial'
  }

  const getRoleBadge = (roleName: string) => {
    const roleConfig: { [key: string]: 'success' | 'info' | 'warning' | 'gray' | 'error' } = {
      'Super Admin': 'error',
      'Admin': 'success',
      'Manager': 'info',
      'Cashier': 'warning',
      'Viewer': 'gray'
    }
    
    return <Badge variant={roleConfig[roleName] || 'gray'}>{roleName}</Badge>
  }

  return (
    <BaseSidebar
      title={isEditing ? 'Edit Role' : 'Add New Role'}
      subtitle={isEditing ? 'Update role information and permissions' : 'Create a new role with specific access permissions'}
      onClose={onClose}
      className="w-[700px]"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800 text-sm">{error}</p>
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Role Name *
            </label>
            <ModernInput
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="e.g., Manager, Cashier, Viewer"
              icon={<Shield className="h-4 w-4" />}
            />
            <div className="mt-2 flex items-center gap-2">
              <Shield className="h-4 w-4 text-gray-400" />
              {getRoleBadge(formData.name)}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              placeholder="Describe the role's purpose and responsibilities"
              rows={3}
              className="w-full px-3 py-2 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Permissions
            </label>
            <div className="space-y-4 max-h-96 overflow-y-auto border border-gray-200 rounded-lg p-4">
              {Object.entries(PERMISSION_CATEGORIES).map(([category, categoryPermissions]) => {
                const categoryStatus = getCategoryStatus(category)
                
                return (
                  <div key={category} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={categoryStatus === 'all'}
                          ref={(input) => {
                            if (input) input.indeterminate = categoryStatus === 'partial'
                          }}
                          onChange={(e) => handleCategoryToggle(category, e.target.checked)}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <label className="text-sm font-medium text-gray-700">
                          {category}
                        </label>
                      </div>
                      <Badge variant={categoryStatus === 'all' ? 'success' : categoryStatus === 'partial' ? 'warning' : 'gray'}>
                        {categoryStatus === 'all' ? 'All' : categoryStatus === 'partial' ? 'Partial' : 'None'}
                      </Badge>
                    </div>
                    
                    <div className="ml-6 space-y-1">
                      {categoryPermissions.map(permission => (
                        <div key={permission} className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            id={permission}
                            checked={permissions[permission] || false}
                            onChange={(e) => handlePermissionChange(permission, e.target.checked)}
                            className="h-3 w-3 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                          />
                          <label htmlFor={permission} className="text-xs text-gray-600 capitalize">
                            {permission.replace('_', ' ')}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Select the specific permissions this role should have access to.
            </p>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="is_active"
                checked={formData.is_active}
                onChange={(e) => handleInputChange('is_active', e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="is_active" className="text-sm font-medium text-gray-700">
                Active Role
              </label>
            </div>
            <Badge variant={formData.is_active ? 'active' : 'inactive'}>
              {formData.is_active ? 'Active' : 'Inactive'}
            </Badge>
          </div>
        </div>

        <div className="flex items-center justify-end space-x-3 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
          >
            <X className="h-4 w-4 mr-2" />
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          >
            <Save className="h-4 w-4 mr-2" />
            {loading ? 'Saving...' : (isEditing ? 'Update Role' : 'Create Role')}
          </button>
        </div>
      </form>
    </BaseSidebar>
  )
}
