'use client'

import { useState, useEffect } from 'react'
import AdminPageLayout from '@/components/admin/shared/AdminPageLayout'
import LanguagesTable from '@/components/admin/languages/LanguagesTable'
import AddLanguageSidebar from '@/components/admin/languages/AddLanguageSidebar'

export default function LanguagesPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [editingLanguage, setEditingLanguage] = useState<any>(null)

  const handleAddLanguage = () => {
    setEditingLanguage(null)
    setSidebarOpen(true)
  }

  const handleEditLanguage = (language: any) => {
    setEditingLanguage(language)
    setSidebarOpen(true)
  }

  const handleCloseSidebar = () => {
    setSidebarOpen(false)
    setEditingLanguage(null)
  }

  return (
    <AdminPageLayout
      title="Language Settings"
      subtitle="Manage multi-language support, translate interface elements, and configure regional settings for global operations."
      sidebar={
        sidebarOpen && (
          <AddLanguageSidebar
            language={editingLanguage}
            onClose={handleCloseSidebar}
          />
        )
      }
    >
      <LanguagesTable
        onAddLanguage={handleAddLanguage}
        onEditLanguage={handleEditLanguage}
      />
    </AdminPageLayout>
  )
}
