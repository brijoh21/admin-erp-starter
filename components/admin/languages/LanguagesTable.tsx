'use client'

import React, { useState, useEffect } from 'react'
import { Edit, Trash2, Globe, Bot } from 'lucide-react'
import Table from '../../common/Table'
import { Badge } from '../../ui/Badge'
import Switch from '../../ui/Switch'
import { supabase } from '@/lib/supabase'
import { useTranslationProgress } from '@/contexts/TranslationProgressContext'
import ConfirmModal from '../../ui/ConfirmModal'
import { useConfirmModal } from '@/hooks/useConfirmModal'

interface Language {
  id: string
  code: string
  name: string
  native_name: string
  is_active: boolean
  is_default: boolean
  created_at: string
  updated_at: string
  [key: string]: unknown
}

interface LanguagesTableProps {
  onAddLanguage: () => void
  onEditLanguage: (language: Language) => void
}

const getFlagEmoji = (languageCode: string): string => {
  const flagMap: { [key: string]: string } = {
    'en': '🇺🇸', 'fr': '🇫🇷', 'es': '🇪🇸', 'de': '🇩🇪', 'it': '🇮🇹',
    'pt': '🇵🇹', 'ru': '🇷🇺', 'ja': '🇯🇵', 'ko': '🇰🇷', 'ar': '🇸🇦',
    'zh': '🇨🇳', 'nl': '🇳🇱', 'hi': '🇮🇳'
  }
  return flagMap[languageCode] || '🌐'
}

export default function LanguagesTable({ onAddLanguage, onEditLanguage }: LanguagesTableProps) {
  const [languages, setLanguages] = useState<Language[]>([])
  const [filteredLanguages, setFilteredLanguages] = useState<Language[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set())
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(25)
  const { startTranslation } = useTranslationProgress()
  const confirmModal = useConfirmModal()

  useEffect(() => {
    fetchLanguages()
  }, [])

  useEffect(() => {
    handleSearch(searchQuery)
  }, [searchQuery, languages])

  const fetchLanguages = async () => {
    try {
      setLoading(true)
      setError(null)
      
      const { data, error } = await supabase
        .from('languages')
        .select('*')
        .order('name')

      if (error) throw error
      setLanguages(data || [])
      setFilteredLanguages(data || [])
    } catch (error) {
      console.error('Error fetching languages:', error)
      setError('Failed to load languages')
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (!query.trim()) {
      setFilteredLanguages(languages)
    } else {
      const filtered = languages.filter(lang =>
        lang.name.toLowerCase().includes(query.toLowerCase()) ||
        lang.code.toLowerCase().includes(query.toLowerCase()) ||
        lang.native_name.toLowerCase().includes(query.toLowerCase())
      )
      setFilteredLanguages(filtered)
    }
    setCurrentPage(1)
  }

  const handleLanguageToggle = async (languageId: string, isActive: boolean) => {
    try {
      const { error } = await supabase
        .from('languages')
        .update({ is_active: isActive })
        .eq('id', languageId)

      if (error) throw error
      await fetchLanguages()
    } catch (error) {
      console.error('Error updating language status:', error)
    }
  }

  const handleDefaultToggle = async (languageId: string, isDefault: boolean) => {
    try {
      if (isDefault) {
        // First, remove default from all other languages
        await supabase
          .from('languages')
          .update({ is_default: false })
          .neq('id', languageId)
      }
      
      // Set this language as default
      const { error } = await supabase
        .from('languages')
        .update({ is_default: isDefault })
        .eq('id', languageId)

      if (error) throw error
      await fetchLanguages()
    } catch (error) {
      console.error('Error updating default language:', error)
    }
  }

  const handleDeleteLanguage = async (language: Language) => {
    const confirmed = await confirmModal.confirm({
      title: 'Delete Language',
      message: `Are you sure you want to delete "${language.name}"? This will also delete all translations for this language and cannot be undone.`,
      confirmText: 'Delete',
      cancelText: 'Cancel',
      type: 'danger'
    })

    if (!confirmed) return

    try {
      const { error } = await supabase
        .from('languages')
        .delete()
        .eq('id', language.id)

      if (error) throw error
      await fetchLanguages()
    } catch (error) {
      console.error('Error deleting language:', error)
    }
  }

  const handleAITranslate = async (language: Language) => {
    const confirmed = await confirmModal.confirm({
      title: 'AI Translation',
      message: `Are you sure you want to AI translate all missing translations to ${language.name}? This may take several minutes and will process in batches of 25.`,
      confirmText: 'Start Translation',
      cancelText: 'Cancel',
      type: 'info'
    })

    if (!confirmed) return

    try {
      setError(null)
      
      // Call our AI translation API
      const response = await fetch('/api/admin/translations/ai-translate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          targetLanguageCode: language.code,
          targetLanguageName: language.name
        })
      })

      if (!response.ok) {
        let errorMessage = 'Failed to start AI translation'
        try {
          const errorData = await response.json()
          errorMessage = errorData.error || errorData.details || errorMessage
        } catch (parseError) {
          // If response is not JSON (e.g., HTML error page)
          const errorText = await response.text()
          console.error('Non-JSON error response:', errorText)
          errorMessage = `Server error (${response.status}): ${errorText.substring(0, 100)}...`
        }
        throw new Error(errorMessage)
      }

      let result
      try {
        result = await response.json()
      } catch (parseError) {
        console.error('Failed to parse JSON response:', parseError)
        const responseText = await response.text()
        console.error('Response text:', responseText)
        throw new Error('Invalid response format from server')
      }
      
            // Start tracking progress in the context
            if (result.totalTranslations > 0) {
              startTranslation(language.code, language.name, result.totalTranslations)
            }
      
      // Show success modal with available APIs info
      const apiInfo = result.availableAPIs ? ` Available APIs: ${result.availableAPIs.join(', ')}.` : ''
      await confirmModal.confirm({
        title: 'Translation Started',
        message: `AI translation started! Processing ${result.totalTranslations} translations in batches.${apiInfo} Check the progress bar in the header for real-time updates.`,
        confirmText: 'Got it',
        type: 'success'
      })
      
    } catch (error) {
      console.error('Error starting AI translation:', error)
      setError(error instanceof Error ? error.message : 'Failed to start AI translation')
    }
  }

  const handleSelectionChange = (selected: Set<string>) => {
    setSelectedRows(selected)
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
  }

  const handleItemsPerPageChange = (newItemsPerPage: number) => {
    setItemsPerPage(newItemsPerPage)
    setCurrentPage(1)
  }

  // Calculate pagination values
  const totalItems = filteredLanguages.length
  const totalPages = Math.ceil(totalItems / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const paginatedLanguages = filteredLanguages.slice(startIndex, endIndex)

  return (
    <>
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 m-6">
          <p className="text-red-800">{error}</p>
          <button 
            onClick={fetchLanguages}
            className="mt-2 text-red-600 hover:text-red-800 underline"
          >
            Try again
          </button>
        </div>
      )}

      <Table<Language>
        columns={[
          {
            accessor: 'name',
            header: 'Language',
            priority: 9,
            cell: (language: Language) => (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">{getFlagEmoji(language.code)}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium text-gray-900" title={language.name}>
                    {language.name}
                  </div>
                  <div className="text-sm text-gray-500" title={language.native_name}>
                    {language.native_name}
                  </div>
                </div>
              </div>
            )
          },
          {
            accessor: 'code',
            header: 'Code',
            priority: 8,
            cell: (language: Language) => (
              <div className="text-sm font-mono text-blue-600 bg-blue-50 px-2 py-1 rounded">
                {language.code}
              </div>
            )
          },
          {
            accessor: 'is_active',
            header: 'Status',
            priority: 7,
            align: 'center' as const,
            cell: (language: Language) => (
              <div className="flex items-center justify-center gap-2">
                <Switch
                  checked={language.is_active}
                  onChange={(checked) => handleLanguageToggle(language.id, checked)}
                  size="sm"
                  color="green"
                />
                <Badge variant={language.is_active ? 'active' : 'inactive'}>
                  {language.is_active ? 'Active' : 'Inactive'}
                </Badge>
                <div 
                  className="cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={() => !language.is_default && handleDefaultToggle(language.id, true)}
                >
                  <Badge variant={language.is_default ? 'purple' : 'gray'}>
                    Default
                  </Badge>
                </div>
              </div>
            )
          },
          {
            accessor: 'created_at',
            header: 'Created',
            priority: 6,
            hideOnMobile: true,
            cell: (language: Language) => (
              <div className="text-sm text-gray-600">
                {new Date(language.created_at).toLocaleDateString()}
              </div>
            )
          }
        ]}
        data={paginatedLanguages}
        loading={loading}
        searchPlaceholder="Search languages..."
        onSearch={handleSearch}
        addButtonLabel="Add Language"
        onAdd={onAddLanguage}
        onSelectionChange={handleSelectionChange}
        actions={[
          {
            icon: <Edit className="h-4 w-4" />,
            label: 'Edit',
            onClick: onEditLanguage
          },
          {
            icon: <Bot className="h-4 w-4" />,
            label: 'AI Translate',
            onClick: handleAITranslate,
            color: 'purple'
          },
          {
            icon: <Trash2 className="h-4 w-4" />,
            label: 'Delete',
            onClick: handleDeleteLanguage
          }
        ]}
        pagination={{
          currentPage,
          totalPages,
          totalItems,
          itemsPerPage,
          onPageChange: handlePageChange
        }}
        onItemsPerPageChange={handleItemsPerPageChange}
        emptyMessage="No languages found."
        horizontalScroll={true}
        itemsPerPageOptions={[10, 25, 50, 100]}
        showRowSelector={true}
        showSerialNumber={true}
        rowIdAccessor="id"
      />
      
      <ConfirmModal
        isOpen={confirmModal.isOpen}
        onClose={confirmModal.handleCancel}
        onConfirm={confirmModal.handleConfirm}
        title={confirmModal.options.title}
        message={confirmModal.options.message}
        confirmText={confirmModal.options.confirmText}
        cancelText={confirmModal.options.cancelText}
        type={confirmModal.options.type}
        loading={confirmModal.loading}
      />
    </>
  )
}