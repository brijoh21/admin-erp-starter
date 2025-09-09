'use client'

import { useState } from 'react'
import DashboardHeader from '@/components/admin/DashboardHeader'
import CategoriesTable from '@/components/admin/categories/CategoriesTable'
import AddCategorySidebar from '@/components/admin/categories/AddCategorySidebar'

interface Category {
  id: string
  name: string
  description: string | null
  color: string
  icon: string | null
  is_active: boolean
  created_at: string
}

export default function CategoriesPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)

  const handleAddCategory = () => {
    setEditingCategory(null)
    setSidebarOpen(true)
  }

  const handleEditCategory = (category: Category) => {
    setEditingCategory(category)
    setSidebarOpen(true)
  }

  const handleDeleteCategory = (category: Category) => {
    // Handle delete logic here
    console.log('Delete category:', category)
  }

  const handleViewCategory = (category: Category) => {
    // Handle view logic here
    console.log('View category:', category)
  }

  const handleCloseSidebar = () => {
    setSidebarOpen(false)
    setEditingCategory(null)
  }

  return (
    <div className="h-screen flex flex-col bg-white">
      <DashboardHeader 
        title="Product Categories"
        subtitle="Manage product categories and their properties"
      />
      
      <div className="flex-1 overflow-hidden">
        <CategoriesTable
          onAddCategory={handleAddCategory}
          onEditCategory={handleEditCategory}
          onDeleteCategory={handleDeleteCategory}
          onViewCategory={handleViewCategory}
        />
      </div>

      <AddCategorySidebar
        isOpen={sidebarOpen}
        onClose={handleCloseSidebar}
        category={editingCategory}
      />
    </div>
  )
}
