'use client'

import { useState, useEffect } from 'react'
import BaseSidebar from '@/components/admin/shared/BaseSidebar'
import { ModernInput } from '@/components/ui/modern-input'
import { Badge } from '@/components/ui/Badge'
import { supabase } from '@/lib/supabase'
import { User, Save, X, Mail, Phone, Shield } from 'lucide-react'

interface User {
  id: string
  email: string
  name: string
  phone?: string
  role: string
  is_active: boolean
  is_super_admin: boolean
  created_at: string
  updated_at: string
}

interface UserRole {
  id: string
  name: string
  description: string
  permissions: any
  is_active: boolean
}

interface AddUserSidebarProps {
  user?: User | null
  onClose: () => void
}

export default function AddUserSidebar({ user, onClose }: AddUserSidebarProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'viewer',
    password: '',
    confirmPassword: '',
    is_active: true,
    is_super_admin: false
  })
  const [roles, setRoles] = useState<UserRole[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const isEditing = !!user

  useEffect(() => {
    fetchRoles()
    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
        phone: user.phone || '',
        role: user.role,
        password: '',
        confirmPassword: '',
        is_active: user.is_active,
        is_super_admin: user.is_super_admin
      })
    }
  }, [user])

  const fetchRoles = async () => {
    try {
      const { data, error } = await supabase
        .from('user_roles')
        .select('*')
        .eq('is_active', true)
        .order('name')

      if (error) throw error
      setRoles(data || [])
    } catch (error) {
      console.error('Error fetching roles:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      if (!formData.name || !formData.email) {
        throw new Error('Please fill in all required fields')
      }

      if (!isEditing && (!formData.password || !formData.confirmPassword)) {
        throw new Error('Password is required for new users')
      }

      if (!isEditing && formData.password !== formData.confirmPassword) {
        throw new Error('Passwords do not match')
      }

      if (isEditing) {
        // Update existing user
        const updateData: any = {
          name: formData.name,
          email: formData.email,
          phone: formData.phone || null,
          role: formData.role,
          is_active: formData.is_active,
          is_super_admin: formData.is_super_admin,
          updated_at: new Date().toISOString()
        }

        // Only update password if provided
        if (formData.password) {
          if (formData.password !== formData.confirmPassword) {
            throw new Error('Passwords do not match')
          }
          updateData.password_hash = formData.password // In real app, hash this
        }

        const { error } = await supabase
          .from('users')
          .update(updateData)
          .eq('id', user.id)

        if (error) throw error

        alert('User updated successfully!')
      } else {
        // Create new user
        const { error } = await supabase
          .from('users')
          .insert([{
            name: formData.name,
            email: formData.email,
            phone: formData.phone || null,
            password_hash: formData.password, // In real app, hash this
            role: formData.role,
            is_active: formData.is_active,
            is_super_admin: formData.is_super_admin
          }])

        if (error) throw error

        alert('User created successfully!')
      }

      onClose()
    } catch (error: any) {
      console.error('Error saving user:', error)
      setError(error.message || 'Failed to save user')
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
      title={isEditing ? 'Edit User' : 'Add New User'}
      subtitle={isEditing ? 'Update user information and permissions' : 'Create a new system user with appropriate access levels'}
      onClose={onClose}
      className="w-[600px]"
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
              Full Name *
            </label>
            <ModernInput
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="Enter full name"
              icon={<User className="h-4 w-4" />}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address *
            </label>
            <ModernInput
              type="email"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              placeholder="Enter email address"
              icon={<Mail className="h-4 w-4" />}
              disabled={isEditing}
            />
            {isEditing && (
              <p className="text-xs text-gray-500 mt-1">
                Email cannot be changed after user creation.
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number
            </label>
            <ModernInput
              type="tel"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              placeholder="Enter phone number"
              icon={<Phone className="h-4 w-4" />}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Role *
            </label>
            <select
              value={formData.role}
              onChange={(e) => handleInputChange('role', e.target.value)}
              className="w-full px-3 py-2 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {roles.map((role) => (
                <option key={role.id} value={role.name.toLowerCase()}>
                  {role.name}
                </option>
              ))}
            </select>
            <div className="mt-2 flex items-center gap-2">
              <Shield className="h-4 w-4 text-gray-400" />
              {getRoleBadge(formData.role)}
            </div>
          </div>

          {!isEditing && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password *
                </label>
                <ModernInput
                  type="password"
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  placeholder="Enter password"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confirm Password *
                </label>
                <ModernInput
                  type="password"
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                  placeholder="Confirm password"
                />
              </div>
            </>
          )}

          {isEditing && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                New Password (leave blank to keep current)
              </label>
              <ModernInput
                type="password"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                placeholder="Enter new password"
              />
            </div>
          )}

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
                Active User
              </label>
            </div>
            <Badge variant={formData.is_active ? 'active' : 'inactive'}>
              {formData.is_active ? 'Active' : 'Inactive'}
            </Badge>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="is_super_admin"
                checked={formData.is_super_admin}
                onChange={(e) => handleInputChange('is_super_admin', e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="is_super_admin" className="text-sm font-medium text-gray-700">
                Super Admin
              </label>
            </div>
            <Badge variant={formData.is_super_admin ? 'error' : 'gray'}>
              {formData.is_super_admin ? 'Super Admin' : 'Regular User'}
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
            {loading ? 'Saving...' : (isEditing ? 'Update User' : 'Create User')}
          </button>
        </div>
      </form>
    </BaseSidebar>
  )
}
