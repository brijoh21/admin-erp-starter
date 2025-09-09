'use client'

import { useState, useEffect } from 'react'
import AdminPageLayout from '@/components/admin/shared/AdminPageLayout'
import UsersTable from '@/components/admin/users/UsersTable'
import AddUserSidebar from '@/components/admin/users/AddUserSidebar'

export default function UsersPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<any>(null)

  const handleAddUser = () => {
    setEditingUser(null)
    setSidebarOpen(true)
  }

  const handleEditUser = (user: any) => {
    setEditingUser(user)
    setSidebarOpen(true)
  }

  const handleCloseSidebar = () => {
    setSidebarOpen(false)
    setEditingUser(null)
  }

  return (
    <AdminPageLayout
      title="User Management"
      subtitle="Manage system users, assign roles, and control access permissions for your admin panel."
      sidebar={
        sidebarOpen && (
          <AddUserSidebar
            user={editingUser}
            onClose={handleCloseSidebar}
          />
        )
      }
    >
      <UsersTable
        onAddUser={handleAddUser}
        onEditUser={handleEditUser}
      />
    </AdminPageLayout>
  )
}
