'use client'

import { useState, useEffect } from 'react'
import AdminPageLayout from '@/components/admin/shared/AdminPageLayout'
import RolesTable from '@/components/admin/roles/RolesTable'
import AddRoleSidebar from '@/components/admin/roles/AddRoleSidebar'

export default function RolesPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [editingRole, setEditingRole] = useState<any>(null)

  const handleAddRole = () => {
    setEditingRole(null)
    setSidebarOpen(true)
  }

  const handleEditRole = (role: any) => {
    setEditingRole(role)
    setSidebarOpen(true)
  }

  const handleCloseSidebar = () => {
    setSidebarOpen(false)
    setEditingRole(null)
  }

  return (
    <AdminPageLayout
      title="Role Management"
      subtitle="Manage user roles, define permissions, and control access levels for different system functions."
      sidebar={
        sidebarOpen && (
          <AddRoleSidebar
            role={editingRole}
            onClose={handleCloseSidebar}
          />
        )
      }
    >
      <RolesTable
        onAddRole={handleAddRole}
        onEditRole={handleEditRole}
      />
    </AdminPageLayout>
  )
}
