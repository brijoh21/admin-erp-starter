'use client'

import { useState, useEffect } from 'react'
import Table from '@/components/common/Table'
import { Badge } from '@/components/ui/Badge'
import { 
  User, 
  Mail, 
  Phone, 
  Shield, 
  Eye, 
  Edit, 
  Trash2,
  UserPlus,
  Calendar,
  CheckCircle,
  XCircle
} from 'lucide-react'
import { supabase } from '@/lib/supabase'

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
  last_sign_in_at?: string
}

interface UsersTableProps {
  onAddUser: () => void
  onEditUser: (user: User) => void
}

export default function UsersTable({ onAddUser, onEditUser }: UsersTableProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set())
  const [currentPage, setCurrentPage] = useState(1)
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const itemsPerPage = 25

  const fetchUsers = async () => {
    try {
      setLoading(true)
      setError(null)

      const { data, error } = await supabase
        .from('users')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error

      setUsers(data || [])
    } catch (error: any) {
      console.error('Error fetching users:', error)
      setError('Failed to load users. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const handleDeleteUser = async (userId: string) => {
    if (!confirm('Are you sure you want to delete this user? This action cannot be undone.')) return

    try {
      const { error } = await supabase
        .from('users')
        .delete()
        .eq('id', userId)

      if (error) throw error

      await fetchUsers()
      console.log('User deleted successfully')
    } catch (error) {
      console.error('Error deleting user:', error)
      alert('Failed to delete user')
    }
  }

  const handleToggleUserStatus = async (userId: string, isActive: boolean) => {
    try {
      const { error } = await supabase
        .from('users')
        .update({ is_active: !isActive })
        .eq('id', userId)

      if (error) throw error

      await fetchUsers()
      console.log('User status updated successfully')
    } catch (error) {
      console.error('Error updating user status:', error)
      alert('Failed to update user status')
    }
  }

  const handleSelectionChange = (selected: Set<string>) => {
    setSelectedRows(selected)
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  const handleItemsPerPageChange = (itemsPerPage: number) => {
    setCurrentPage(1)
  }

  const getRoleBadge = (role: string, isSuperAdmin: boolean) => {
    if (isSuperAdmin) {
      return <Badge variant="error">Super Admin</Badge>
    }
    
    const roleConfig: { [key: string]: 'success' | 'info' | 'warning' | 'gray' } = {
      'admin': 'success',
      'manager': 'info',
      'cashier': 'warning',
      'viewer': 'gray'
    }
    
    return <Badge variant={roleConfig[role] || 'gray'}>{role}</Badge>
  }

  const getStatusBadge = (isActive: boolean) => {
    return (
      <div className="flex items-center gap-2">
        <Badge variant={isActive ? 'active' : 'inactive'}>
          {isActive ? 'Active' : 'Inactive'}
        </Badge>
        {isActive ? (
          <CheckCircle className="h-4 w-4 text-green-500" />
        ) : (
          <XCircle className="h-4 w-4 text-red-500" />
        )}
      </div>
    )
  }

  // Filter users based on search query
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (user.phone && user.phone.includes(searchQuery))
  )

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedUsers = filteredUsers.slice(startIndex, startIndex + itemsPerPage)

  const columns = [
    {
      accessor: 'name' as keyof User,
      header: 'User',
      priority: 9,
      cell: (user: User) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <User className="h-5 w-5 text-blue-600" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-medium text-gray-900" title={user.name}>
              {user.name}
            </div>
            <div className="text-sm text-gray-500" title={user.email}>
              {user.email}
            </div>
          </div>
        </div>
      )
    },
    {
      accessor: 'role' as keyof User,
      header: 'Role',
      priority: 8,
      cell: (user: User) => (
        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4 text-gray-400" />
          {getRoleBadge(user.role, user.is_super_admin)}
        </div>
      )
    },
    {
      accessor: 'is_active' as keyof User,
      header: 'Status',
      priority: 7,
      align: 'center' as const,
      cell: (user: User) => getStatusBadge(user.is_active)
    },
    {
      accessor: 'phone' as keyof User,
      header: 'Contact',
      priority: 6,
      hideOnMobile: true,
      cell: (user: User) => (
        <div className="space-y-1">
          <div className="flex items-center gap-1 text-sm text-gray-600">
            <Mail className="h-3 w-3" />
            <span className="truncate max-w-[150px]" title={user.email}>
              {user.email}
            </span>
          </div>
          {user.phone && (
            <div className="flex items-center gap-1 text-sm text-gray-600">
              <Phone className="h-3 w-3" />
              <span>{user.phone}</span>
            </div>
          )}
        </div>
      )
    },
    {
      accessor: 'last_sign_in_at' as keyof User,
      header: 'Last Login',
      priority: 5,
      hideOnMobile: true,
      cell: (user: User) => (
        <div className="text-sm text-gray-600">
          {user.last_sign_in_at ? (
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>{new Date(user.last_sign_in_at).toLocaleDateString()}</span>
            </div>
          ) : (
            <span className="text-gray-400">Never</span>
          )}
        </div>
      )
    },
    {
      accessor: 'created_at' as keyof User,
      header: 'Created',
      priority: 4,
      hideOnMobile: true,
      cell: (user: User) => (
        <div className="text-sm text-gray-600">
          {new Date(user.created_at).toLocaleDateString()}
        </div>
      )
    }
  ]

  const tableData = paginatedUsers.map((user, index) => ({ 
    ...user, 
    index,
    isSelected: selectedRows.has(user.id)
  }))

  return (
    <>
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 m-6">
          <p className="text-red-800">{error}</p>
          <button 
            onClick={fetchUsers}
            className="mt-2 text-red-600 hover:text-red-800 underline"
          >
            Try again
          </button>
        </div>
      )}

      <Table
        columns={columns}
        data={tableData}
        searchValue={searchQuery}
        onSearch={setSearchQuery}
        showRowSelector={true}
        rowIdAccessor="id"
        onSelectionChange={handleSelectionChange}
        loading={loading}
        showAddButton={true}
        onAdd={onAddUser}
        addButtonLabel="Add User"
        showSerialNumber={true}
        pagination={{
          currentPage: currentPage,
          totalPages: totalPages,
          totalItems: filteredUsers.length,
          itemsPerPage: itemsPerPage,
          onPageChange: handlePageChange,
          onItemsPerPageChange: handleItemsPerPageChange,
          itemsPerPageOptions: [25, 50, 100]
        }}
        actions={[
          {
            icon: <Eye className="h-4 w-4" />,
            label: 'View Details',
            onClick: (user: User) => console.log('View user:', user),
            color: 'text-blue-600 hover:text-blue-900'
          },
          {
            icon: <Edit className="h-4 w-4" />,
            label: 'Edit',
            onClick: onEditUser,
            color: 'text-green-600 hover:text-green-900'
          },
          {
            icon: <Trash2 className="h-4 w-4" />,
            label: 'Delete',
            onClick: handleDeleteUser,
            color: 'text-red-600 hover:text-red-900'
          }
        ]}
        emptyMessage="No users found. Add your first system user to get started."
        horizontalScroll={true}
        responsiveBreakpoint="lg"
      />
    </>
  )
}
