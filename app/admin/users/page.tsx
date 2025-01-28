'use client'

import { useState } from 'react'
import { Users, Mail, MoreVertical, Check, X } from 'lucide-react'
import { toast } from 'react-hot-toast'
import SearchHeader from '@/components/common/SearchHeader'
import BaseSidebar from '@/components/admin/shared/BaseSidebar'
import UserForm from '@/components/admin/users/UserForm'
import Table from '@/components/common/Table'
import DashboardHeader from '@/components/common/DashboardHeader'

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

  const columns = [
    {
      header: 'Name',
      accessor: 'name' as const,
      cell: (user: User) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
            <Users size={16} className="text-blue-500" />
          </div>
          <span className="font-medium text-gray-900">{user.name}</span>
        </div>
      )
    },
    {
      header: 'Email',
      accessor: 'email' as const,
      cell: (user: User) => (
        <span className="text-gray-600">{user.email}</span>
      )
    },
    {
      header: 'Role',
      accessor: 'role' as const,
      cell: (user: User) => (
        <span className="font-medium text-gray-900">{user.role}</span>
      )
    },
    {
      header: 'Department',
      accessor: 'department' as const,
      cell: (user: User) => (
        <span className="text-gray-600">{user.department}</span>
      )
    },
    {
      header: 'Last Active',
      accessor: 'lastActive' as const,
      cell: (user: User) => (
        <span className="text-gray-600">{user.lastActive}</span>
      )
    },
    {
      header: 'Status',
      accessor: 'status' as const,
      cell: (user: User) => (
        user.status === 'active' ? (
          <div className="inline-flex items-center gap-1.5 bg-green-50 px-2.5 py-1.5 rounded">
            <Check className="w-3.5 h-3.5 text-green-600" />
            <span className="text-green-700 text-xs font-medium">Active</span>
          </div>
        ) : (
          <div className="inline-flex items-center gap-1.5 bg-red-50 px-2.5 py-1.5 rounded">
            <X className="w-3.5 h-3.5 text-red-600" />
            <span className="text-red-700 text-xs font-medium">Inactive</span>
          </div>
        )
      )
    },
    {
      header: 'Actions',
      accessor: 'actions' as const,
      cell: (user: User) => (
        <button 
          onClick={() => {
            setSelectedUser(user)
            setIsOpen(true)
          }}
          className="text-gray-400 hover:text-gray-500 rounded-lg p-1 hover:bg-gray-100 transition-colors"
        >
          <MoreVertical className="w-5 h-5" />
        </button>
      )
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader 
        title="System Users" 
        subtitle="Manage your organization's users"
      />
      
      <div className="p-8">
        <SearchHeader
          searchPlaceholder="Search users..."
          onSearch={setSearchQuery}
          onFilter={() => {}}
          addButton={{
            label: "Add User",
            onClick: () => setIsOpen(true)
          }}
        />

        <Table
          columns={columns}
          data={users}
        />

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
    </div>
  )
} 