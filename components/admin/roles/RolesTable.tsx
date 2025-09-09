'use client'

import { useState, useEffect } from 'react'
import Table from '@/components/common/Table'
import { Badge } from '@/components/ui/Badge'
import { 
  Shield, 
  Users, 
  Eye, 
  Edit, 
  Trash2,
  Plus,
  Calendar,
  CheckCircle,
  XCircle,
  Settings
} from 'lucide-react'
import { supabase } from '@/lib/supabase'

interface Role {
  id: string
  name: string
  description: string
  permissions: any
  is_active: boolean
  created_at: string
  updated_at: string
}

interface RolesTableProps {
  onAddRole: () => void
  onEditRole: (role: Role) => void
}

export default function RolesTable({ onAddRole, onEditRole }: RolesTableProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set())
  const [currentPage, setCurrentPage] = useState(1)
  const [roles, setRoles] = useState<Role[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const itemsPerPage = 25

  const fetchRoles = async () => {
    try {
      setLoading(true)
      setError(null)

      const { data, error } = await supabase
        .from('user_roles')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error

      setRoles(data || [])
    } catch (error: any) {
      console.error('Error fetching roles:', error)
      setError('Failed to load roles. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRoles()
  }, [])

  const handleDeleteRole = async (roleId: string) => {
    if (!confirm('Are you sure you want to delete this role? This action cannot be undone.')) return

    try {
      const { error } = await supabase
        .from('user_roles')
        .delete()
        .eq('id', roleId)

      if (error) throw error

      await fetchRoles()
      console.log('Role deleted successfully')
    } catch (error) {
      console.error('Error deleting role:', error)
      alert('Failed to delete role')
    }
  }

  const handleToggleRoleStatus = async (roleId: string, isActive: boolean) => {
    try {
      const { error } = await supabase
        .from('user_roles')
        .update({ is_active: !isActive })
        .eq('id', roleId)

      if (error) throw error

      await fetchRoles()
      console.log('Role status updated successfully')
    } catch (error) {
      console.error('Error updating role status:', error)
      alert('Failed to update role status')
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

  const getPermissionsCount = (permissions: any) => {
    if (typeof permissions === 'object' && permissions !== null) {
      return Object.keys(permissions).length
    }
    return 0
  }

  // Filter roles based on search query
  const filteredRoles = roles.filter(role =>
    role.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    role.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const totalPages = Math.ceil(filteredRoles.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedRoles = filteredRoles.slice(startIndex, startIndex + itemsPerPage)

  const columns = [
    {
      accessor: 'name' as keyof Role,
      header: 'Role',
      priority: 9,
      cell: (role: Role) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
            <Shield className="h-5 w-5 text-blue-600" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-medium text-gray-900" title={role.name}>
              {role.name}
            </div>
            <div className="text-sm text-gray-500" title={role.description}>
              {role.description}
            </div>
          </div>
        </div>
      )
    },
    {
      accessor: 'permissions' as keyof Role,
      header: 'Permissions',
      priority: 8,
      cell: (role: Role) => (
        <div className="flex items-center gap-2">
          <Settings className="h-4 w-4 text-gray-400" />
          <span className="text-sm text-gray-600">
            {getPermissionsCount(role.permissions)} permissions
          </span>
        </div>
      )
    },
    {
      accessor: 'is_active' as keyof Role,
      header: 'Status',
      priority: 7,
      align: 'center' as const,
      cell: (role: Role) => getStatusBadge(role.is_active)
    },
    {
      accessor: 'created_at' as keyof Role,
      header: 'Created',
      priority: 6,
      hideOnMobile: true,
      cell: (role: Role) => (
        <div className="text-sm text-gray-600">
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            <span>{new Date(role.created_at).toLocaleDateString()}</span>
          </div>
        </div>
      )
    }
  ]

  const tableData = paginatedRoles.map((role, index) => ({ 
    ...role, 
    index,
    isSelected: selectedRows.has(role.id)
  }))

  return (
    <>
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 m-6">
          <p className="text-red-800">{error}</p>
          <button 
            onClick={fetchRoles}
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
        onAdd={onAddRole}
        addButtonLabel="Add Role"
        showSerialNumber={true}
        pagination={{
          currentPage: currentPage,
          totalPages: totalPages,
          totalItems: filteredRoles.length,
          itemsPerPage: itemsPerPage,
          onPageChange: handlePageChange,
          onItemsPerPageChange: handleItemsPerPageChange,
          itemsPerPageOptions: [25, 50, 100]
        }}
        actions={[
          {
            icon: <Eye className="h-4 w-4" />,
            label: 'View Details',
            onClick: (role: Role) => console.log('View role:', role),
            color: 'text-blue-600 hover:text-blue-900'
          },
          {
            icon: <Edit className="h-4 w-4" />,
            label: 'Edit',
            onClick: onEditRole,
            color: 'text-green-600 hover:text-green-900'
          },
          {
            icon: <Trash2 className="h-4 w-4" />,
            label: 'Delete',
            onClick: handleDeleteRole,
            color: 'text-red-600 hover:text-red-900'
          }
        ]}
        emptyMessage="No roles found. Add your first role to get started."
        horizontalScroll={true}
        responsiveBreakpoint="lg"
      />
    </>
  )
}
