'use client'

import { useState } from 'react'
import { Users, Mail, MoreVertical, Check, X } from 'lucide-react'
import { toast } from 'react-hot-toast'
import SearchHeader from '@/components/common/SearchHeader'
import BaseSidebar from '@/components/admin/shared/BaseSidebar'
import UserForm from '@/components/admin/users/UserForm'

interface User {
  id: string
  name: string
  email: string
  role: string
  department: string
  lastActive: string
  status: 'active' | 'inactive'
}

interface Role {
  id: string
  name: string
}

export default function SystemUsersPage() {
  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      role: 'Admin',
      department: 'IT',
      lastActive: '2024-02-20',
      status: 'active'
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane@example.com',
      role: 'Manager',
      department: 'Finance',
      lastActive: '2024-02-19',
      status: 'active'
    }
  ])

  const [isOpen, setIsOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  // Sample roles data - in production, this would be fetched from the roles API
  const [roles] = useState<Role[]>([
    { id: '1', name: 'Admin' },
    { id: '2', name: 'Manager' }
  ])

  const handleSubmit = async (data: any) => {
    try {
      // Add your API call here
      console.log('Submitting:', data)
      toast.success(selectedUser ? 'User updated successfully' : 'User created successfully')
      setIsOpen(false)
      setSelectedUser(null)
    } catch (error) {
      console.error('Error:', error)
      toast.error('Failed to save user')
    }
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">System Users</h1>
          <p className="text-gray-500">Manage system users and their roles</p>
        </div>
      </div>

      <SearchHeader
        searchPlaceholder="Search users..."
        onSearch={setSearchQuery}
        onFilter={() => {}}
        addButton={{
          label: "Add User",
          onClick: () => setIsOpen(true)
        }}
      />

      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Active</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                      <Users size={16} className="text-blue-500" />
                    </div>
                    <span className="font-medium text-gray-900">{user.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-600">{user.email}</td>
                <td className="px-6 py-4">
                  <span className="font-medium text-gray-900">{user.role}</span>
                </td>
                <td className="px-6 py-4 text-gray-600">{user.department}</td>
                <td className="px-6 py-4 text-gray-600">{user.lastActive}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {user.status === 'active' ? (
                    <div className="inline-flex items-center gap-1.5 bg-green-50 px-2.5 py-1.5 rounded">
                      <Check className="w-3.5 h-3.5 text-green-600" />
                      <span className="text-green-700 text-xs font-medium">
                        Active
                      </span>
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-1.5 bg-red-50 px-2.5 py-1.5 rounded">
                      <X className="w-3.5 h-3.5 text-red-600" />
                      <span className="text-red-700 text-xs font-medium">
                        Inactive
                      </span>
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => {
                      setSelectedUser(user)
                      setIsOpen(true)
                    }}
                    className="text-gray-400 hover:text-gray-500"
                  >
                    <MoreVertical size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <BaseSidebar
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false)
          setSelectedUser(null)
        }}
        title={selectedUser ? 'Edit User' : 'Add User'}
        subtitle={selectedUser 
          ? 'Update the user information below' 
          : 'Fill in the information below to create a new user'
        }
        onSubmit={handleSubmit}
        submitLabel={selectedUser ? 'Save Changes' : 'Create User'}
      >
        <UserForm
          initialData={selectedUser ? {
            name: selectedUser.name,
            email: selectedUser.email,
            role: selectedUser.role,
            department: selectedUser.department,
            status: selectedUser.status
          } : undefined}
          onSubmit={handleSubmit}
        />
      </BaseSidebar>
    </div>
  )
} 