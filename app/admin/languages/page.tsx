'use client'

import React, { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import AdminPageLayout from '@/components/admin/shared/AdminPageLayout'
import { Languages, Globe } from 'lucide-react'

// Dynamically import components to avoid SSR issues
const TranslationsTable = dynamic(() => import('@/components/admin/languages/TranslationsTable'), {
  ssr: false,
  loading: () => <div className="flex items-center justify-center h-64">Loading translations...</div>
})

const AddLanguageSidebar = dynamic(() => import('@/components/admin/languages/AddLanguageSidebar'), {
  ssr: false
})
const LanguagesTable = dynamic(() => import('@/components/admin/languages/LanguagesTable'), {
  ssr: false,
  loading: () => <div className="flex items-center justify-center h-64">Loading languages...</div>
})

interface Product {
  id: string
  name: string
  sku: string
  barcode: string | null
  description: string | null
  price: number
  cost_price: number
  stock_quantity: number
  min_stock_level: number
  expiry_date: string | null
  category: string
  supplier: string | null
  brand_id: string | null
  is_active: boolean
  created_at: string
  brand?: {
    name: string
  }
  [key: string]: unknown // Add index signature
}

export default function LanguagesPage() {
  const [activeTab, setActiveTab] = useState<'translations' | 'languages'>('translations')
  const [isAddSidebarOpen, setIsAddSidebarOpen] = useState(false)
  const [editingLanguage, setEditingLanguage] = useState<any | null>(null)
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  const [isMounted, setIsMounted] = useState(false)
  const [translationCount, setTranslationCount] = useState(152) // Default count
  const [languageCount, setLanguageCount] = useState(4) // Default count

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const handleAddLanguage = () => {
    setEditingLanguage(null)
    setIsAddSidebarOpen(true)
  }

  const handleEditLanguage = (language: any) => {
    setEditingLanguage(language)
    setIsAddSidebarOpen(true)
  }

  const handleLanguageAdded = () => {
    setIsAddSidebarOpen(false)
    setEditingLanguage(null)
    setRefreshTrigger(prev => prev + 1)
  }

  const handleCloseSidebar = () => {
    setIsAddSidebarOpen(false)
    setEditingLanguage(null)
  }

  if (!isMounted) {
    return (
      <AdminPageLayout
        title="Internationalization & Translations" 
        subtitle="Manage multi-language support, translate interface elements, and configure regional settings for global operations."
      >
        <div className="flex-1 flex items-center justify-center">
          <div className="text-gray-500">Loading...</div>
        </div>
      </AdminPageLayout>
    )
  }

  return (
    <AdminPageLayout
      title="Internationalization & Translations" 
      subtitle="Manage multi-language support, translate interface elements, and configure regional settings for global operations."
      hasExtraHeader={true}
      sidebar={
        <AddLanguageSidebar
          isOpen={isAddSidebarOpen}
          onClose={handleCloseSidebar}
          onLanguageAdded={handleLanguageAdded}
          language={editingLanguage || undefined}
        />
      }
    >
      {/* Tabs below header */}
      <div className="bg-white border-b border-gray-200 flex-shrink-0">
        <div className="flex overflow-x-auto scrollbar-hide -mb-px px-6">
          <button
            onClick={() => setActiveTab('translations')}
            className={`flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-all duration-200 whitespace-nowrap flex-shrink-0 ${
              activeTab === 'translations'
                ? 'border-purple-500 text-purple-600 bg-purple-50'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <Languages size={16} className={activeTab === 'translations' ? 'text-purple-600' : 'text-gray-500'} />
            <span>Translations</span>
            <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
              activeTab === 'translations'
                ? 'bg-purple-100 text-purple-700'
                : 'bg-gray-100 text-gray-600'
            }`}>
              {translationCount} keys
            </span>
          </button>
          <button
            onClick={() => setActiveTab('languages')}
            className={`flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-all duration-200 whitespace-nowrap flex-shrink-0 ${
              activeTab === 'languages'
                ? 'border-purple-500 text-purple-600 bg-purple-50'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <Globe size={16} className={activeTab === 'languages' ? 'text-purple-600' : 'text-gray-500'} />
            <span>Languages</span>
            <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
              activeTab === 'languages'
                ? 'bg-purple-100 text-purple-700'
                : 'bg-gray-100 text-gray-600'
            }`}>
              {languageCount}
            </span>
          </button>
        </div>
      </div>

      {/* Table content - now properly managed by AdminPageLayout */}
      <div className="flex-1 overflow-hidden">
        {activeTab === 'translations' ? (
          <TranslationsTable />
        ) : (
          <LanguagesTable
            onAddLanguage={handleAddLanguage}
            onEditLanguage={handleEditLanguage}
          />
        )}
      </div>
    </AdminPageLayout>
  )
}
