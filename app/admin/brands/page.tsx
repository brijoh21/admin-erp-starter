'use client'

import { useState } from 'react'
import AdminPageLayout from '@/components/admin/shared/AdminPageLayout'
import BrandsTable from '@/components/admin/brands/BrandsTable'
import AddBrandSidebar from '@/components/admin/brands/AddBrandSidebar'

interface Brand {
  id: string
  name: string
  description: string | null
  logo_url: string | null
  website_url: string | null
  is_active: boolean
  created_at: string
}

export default function BrandsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [editingBrand, setEditingBrand] = useState<Brand | null>(null)

  const handleAddBrand = () => {
    setEditingBrand(null)
    setSidebarOpen(true)
  }

  const handleEditBrand = (brand: Brand) => {
    setEditingBrand(brand)
    setSidebarOpen(true)
  }

  const handleDeleteBrand = (brand: Brand) => {
    console.log('Delete brand:', brand)
  }

  const handleViewBrand = (brand: Brand) => {
    console.log('View brand:', brand)
  }

  const handleCloseSidebar = () => {
    setSidebarOpen(false)
    setEditingBrand(null)
  }

  return (
    <AdminPageLayout
      title="Brands"
      subtitle="Manage product brands and their information"
      sidebar={
        <AddBrandSidebar
          isOpen={sidebarOpen}
          onClose={handleCloseSidebar}
          brand={editingBrand}
        />
      }
    >
      <BrandsTable
        onAddBrand={handleAddBrand}
        onEditBrand={handleEditBrand}
        onDeleteBrand={handleDeleteBrand}
        onViewBrand={handleViewBrand}
      />
    </AdminPageLayout>
  )
}
