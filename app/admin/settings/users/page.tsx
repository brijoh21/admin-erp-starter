'use client'

import { useState, useEffect } from 'react'
import { useSidebar } from '@/contexts/SidebarContext'
import { Search, Plus, Filter, Edit, Trash } from 'lucide-react'
import { Button } from '@/components/common/button'
import { toast } from 'react-hot-toast'
import Swal from 'sweetalert2'
import CreateUserSidebar from '@/components/admin/users/CreateUserSidebar'

interface SystemUser {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  role: string
  status: string
}

export default function SystemUsersPage() {
  const { isCollapsed } = useSidebar()
  const [searchQuery, setSearchQuery] = useState('')
  const [users, setUsers] = useState<SystemUser[]>([])
  const [showSidebar, setShowSidebar] = useState(false)
  const [editingUser, setEditingUser] = useState<SystemUser | null>(null)

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const response = await fetch('/api/system-users')
      const data = await response.json()
      if (data.success) {
        setUsers(data.data)
      }
    } catch (error) {
      console.error('Error fetching users:', error)
      toast.error('Failed to fetch users')
    }
  }

  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    })

    if (result.isConfirmed) {
      try {
        const response = await fetch(`/api/system-users/${id}`, {
          method: 'DELETE'
        })
        const data = await response.json()
        if (data.success) {
          toast.success('User deleted!')
          fetchUsers()
        } else {
          throw new Error(data.error)
        }
      } catch (error) {
        console.error('Error:', error)
        toast.error('Failed to delete user')
      }
    }
  }

  return (
    <div className={`
      min-h-screen bg-gray-50
      transition-all duration-300
      ${isCollapsed ? 'ml-[80px]' : 'ml-[280px]'}
    `}>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">System Users</h1>
            <p className="text-gray-500">Manage system users and their access</p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:flex-initial">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search users..."
                  className="h-10 pl-10 pr-4 border rounded-lg w-full"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button variant="outline" size="icon" className="h-10 w-10">
                <Filter className="w-4 h-4" />
              </Button>
            </div>
            <Button 
              className="h-10 bg-blue-600 hover:bg-blue-700"
              onClick={() => setShowSidebar(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add New User
            </Button>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">SL</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Name</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Email</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Phone</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Role</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Status</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map((user, index) => (
                <tr key={user.id}>
                  <td className="px-4 py-3">{index + 1}</td>
                  <td className="px-4 py-3">{`${user.firstName} ${user.lastName}`}</td>
                  <td className="px-4 py-3">{user.email}</td>
                  <td className="px-4 py-3">{user.phone}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 rounded-full text-xs bg-purple-100 text-purple-800">
                      {user.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      user.status === 'active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setEditingUser(user)
                          setShowSidebar(true)
                        }}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(user.id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <CreateUserSidebar
        isOpen={showSidebar}
        onClose={() => {
          setShowSidebar(false)
          setEditingUser(null)
        }}
        onSuccess={fetchUsers}
        editingUser={editingUser}
      />
    </div>
  )
}
 