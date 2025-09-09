'use client'

import React, { useState, useEffect, useRef } from 'react'
import { Badge } from '../../ui/Badge'
import { CustomCheckbox } from '../../ui/custom-checkbox'
import { Eye, Edit, Trash2, Bot } from 'lucide-react'
import { CaretDown } from 'phosphor-react'
import { supabase } from '@/lib/supabase'

type TranslationRow = {
  translation_key: string
  context: string
  description: string
  [key: string]: string | undefined // For dynamic language values (e.g., en_value, ar_value, etc.)
}

interface Language {
  id: string
  code: string
  name: string
  native_name: string
  is_active: boolean
  is_default: boolean
}

// Items Per Page Dropdown Component
interface ItemsPerPageDropdownProps {
  currentItemsPerPage: number
  options: number[]
  onItemsPerPageChange?: (itemsPerPage: number) => void
}

function ItemsPerPageDropdown({ 
  currentItemsPerPage, 
  options, 
  onItemsPerPageChange 
}: ItemsPerPageDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleOptionSelect = (option: number) => {
    onItemsPerPageChange?.(option)
    setIsOpen(false)
  }

  return (
    <div className="relative" ref={dropdownRef}>
    <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-gray-700 whitespace-nowrap">Rows per page:</span>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 rounded-lg hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 min-w-[80px] justify-between"
        >
          <span className="text-sm font-medium text-gray-900">{currentItemsPerPage}</span>
          <CaretDown size={14} className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Dropdown menu */}
      {isOpen && (
        <div className="absolute bottom-full right-0 mb-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 w-full">
          {options.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => handleOptionSelect(option)}
              className={`
                w-full px-4 py-2 text-left text-sm hover:bg-blue-50 transition-colors text-gray-700
                ${option === currentItemsPerPage ? 'bg-blue-100 text-blue-700 font-medium' : ''}
                first:rounded-t-lg last:rounded-b-lg
              `}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default function TranslationsTable() {
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(25)
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set())
  const [editingTranslationId, setEditingTranslationId] = useState<string | null>(null)
  const [editingCell, setEditingCell] = useState<{rowId: string, field: string} | null>(null)
  const [editValues, setEditValues] = useState<Record<string, string>>({})
  const [translations, setTranslations] = useState<TranslationRow[]>([])
  const [languages, setLanguages] = useState<Language[]>([])
  const [loading, setLoading] = useState(true)

  // Fetch translations and languages from database
  useEffect(() => {
    fetchTranslations()
    fetchLanguages()
  }, [])

  // Refresh data when languages change (activated/deactivated)
  useEffect(() => {
    const interval = setInterval(() => {
      fetchLanguages()
    }, 5000) // Check for language changes every 5 seconds

    return () => clearInterval(interval)
  }, [])

  const fetchLanguages = async () => {
    try {
      const { data, error } = await supabase
        .from('languages')
        .select('*')
        .eq('is_active', true)
        .order('is_default', { ascending: false })
        .order('name')

      if (error) throw error
      setLanguages(data || [])
    } catch (error) {
      console.error('Error fetching languages:', error)
    }
  }

  const fetchTranslations = async () => {
    try {
      setLoading(true)
      
      // Get all translations and group them by translation_key
      const { data, error } = await supabase
        .from('translations')
        .select('*')
        .order('translation_key')

      if (error) throw error

      // Group translations by translation_key
      const translationMap = new Map<string, TranslationRow>()
      
      data?.forEach((translation) => {
        const key = translation.translation_key
        
        if (!translationMap.has(key)) {
          translationMap.set(key, {
            translation_key: key,
            context: translation.context || 'general',
            description: translation.description || ''
          })
        }
        
        const row = translationMap.get(key)!
        row[`${translation.language_code}_value`] = translation.translation_value
      })

      setTranslations(Array.from(translationMap.values()))
    } catch (error) {
      console.error('Error fetching translations:', error)
    } finally {
      setLoading(false)
    }
  }

  const totalItems = translations.length
  const totalPages = Math.ceil(totalItems / itemsPerPage)
  const start = (currentPage - 1) * itemsPerPage
  const pageRows = translations.slice(start, start + itemsPerPage)

  // Individual cell editing
  const handleCellEdit = (translationKey: string, field: string) => {
    const translation = translations.find(t => t.translation_key === translationKey)
    if (translation) {
      setEditingCell({ rowId: translationKey, field })
      setEditingTranslationId(null) // Clear full row editing
      setEditValues({
        [field]: (translation as any)[`${field}_value`] || ''
      })
    }
  }

  // Full row editing (from edit button)
  const handleEditTranslation = (translationKey: string) => {
    setEditingTranslationId(translationKey)
    setEditingCell(null) // Clear individual cell editing
    const translation = translations.find(t => t.translation_key === translationKey)
    if (translation) {
      const editableValues: Record<string, string> = {}
      // Get all non-default languages for editing
      languages.forEach(lang => {
        if (!lang.is_default) {
          editableValues[lang.code] = translation[`${lang.code}_value`] || ''
        }
      })
      setEditValues(editableValues)
    }
  }

  const handleInputBlur = async (translationKey: string, field?: string) => {
    if (editingCell && field) {
      // Save individual cell to database
      await saveTranslationToDatabase(translationKey, field, editValues[field] || '')
      setEditingCell(null)
      setEditValues({})
      fetchTranslations() // Refresh data
    } else if (editingTranslationId) {
      // Save full row
      await handleSaveTranslation(translationKey)
    }
  }

  const saveTranslationToDatabase = async (translationKey: string, languageCode: string, value: string) => {
    try {
      const { error } = await supabase
        .from('translations')
        .upsert({
          language_code: languageCode,
          translation_key: translationKey,
          translation_value: value,
          updated_at: new Date().toISOString()
        }, {
          onConflict: 'language_code,translation_key'
        })

      if (error) throw error
    } catch (error) {
      console.error('Error saving translation:', error)
      alert('Failed to save translation')
    }
  }

  const handleSaveTranslation = async (translationKey: string) => {
    try {
      // Save all non-default language values
      const nonDefaultLanguages = languages.filter(lang => !lang.is_default)
      
      for (const lang of nonDefaultLanguages) {
        const value = editValues[lang.code] || ''
        if (value.trim()) {
          await supabase
            .from('translations')
            .upsert({
              language_code: lang.code,
              translation_key: translationKey,
              translation_value: value.trim(),
              updated_at: new Date().toISOString()
            }, {
              onConflict: 'language_code,translation_key'
            })
        }
      }
      
      setEditingTranslationId(null)
      setEditValues({})
      fetchTranslations() // Refresh data
    } catch (error) {
      console.error('Error saving translation:', error)
      alert('Failed to save translation')
    }
  }

  const handleRowSelect = (translationKey: string, checked: boolean) => {
    const newSelected = new Set(selectedRows)
    if (checked) {
      newSelected.add(translationKey)
    } else {
      newSelected.delete(translationKey)
    }
    setSelectedRows(newSelected)
  }

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      const allIds = new Set(pageRows.map(row => row.translation_key))
      setSelectedRows(allIds)
    } else {
      setSelectedRows(new Set())
    }
  }

  const isAllSelected = pageRows.length > 0 && selectedRows.size === pageRows.length
  const isPartiallySelected = selectedRows.size > 0 && selectedRows.size < pageRows.length

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading translations...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col bg-white w-full max-w-full overflow-hidden">
      {/* Search Header */}
      <div className="bg-gradient-to-r from-white via-gray-50/80 to-white p-5 border-b border-gray-200/60 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search translations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-[320px] pl-10 pr-4 py-2.5 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Table Container */}
      <div className="flex-1 overflow-hidden w-full relative">
        <div className="h-full overflow-auto w-full max-w-full pb-20">
          <table className="w-full" style={{ minWidth: '1200px' }}>
            <thead className="sticky top-0 z-10 bg-white">
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-4 py-4 border-r border-gray-200 text-xs font-semibold uppercase tracking-wider text-left text-gray-700" style={{ width: '80px' }}>
                  <div className="flex items-center gap-2">
                    <CustomCheckbox
                      id="select-all"
                      checked={isAllSelected}
                      indeterminate={isPartiallySelected}
                      onChange={handleSelectAll}
                    />
                    <span>SL</span>
                  </div>
                </th>
                <th className="px-4 py-4 border-r border-gray-200 text-xs font-semibold uppercase tracking-wider text-left text-gray-700" style={{ width: '300px' }}>
                  Translation Key
                </th>
                {/* Dynamic language columns */}
                {languages.map((language) => {
                  const flagEmoji = language.code === 'en' ? '🇺🇸' : 
                                   language.code === 'ar' ? '🇸🇦' : 
                                   language.code === 'fr' ? '🇫🇷' : 
                                   language.code === 'ru' ? '🇷🇺' : 
                                   language.code === 'es' ? '🇪🇸' : 
                                   language.code === 'de' ? '🇩🇪' : '🌐'
                  return (
                    <th 
                      key={language.code} 
                      className="px-4 py-4 border-r border-gray-200 text-xs font-semibold uppercase tracking-wider text-left text-gray-700" 
                      style={{ minWidth: '200px' }}
                    >
                      {flagEmoji} {language.name} {language.is_default && '(Default)'}
                    </th>
                  )
                })}
                <th className="px-4 py-4 text-xs font-semibold uppercase tracking-wider text-left text-gray-700" style={{ width: '120px' }}>
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {pageRows.map((row, rowIndex) => {
                const isEditing = editingTranslationId === row.translation_key
                const rowNumber = (currentPage - 1) * itemsPerPage + rowIndex + 1
                
                return (
                  <tr
                    key={row.translation_key}
                    className="transition-all duration-300 group border-b border-gray-100 hover:bg-gray-50"
                    style={{ minHeight: '60px' }}
                  >
                    {/* SL Column */}
                    <td className="px-4 py-4 whitespace-nowrap border-r border-gray-100">
                      <div className="flex items-center gap-3">
                        <CustomCheckbox
                          id={`checkbox-${row.translation_key}`}
                          checked={selectedRows.has(row.translation_key)}
                          onChange={(checked) => handleRowSelect(row.translation_key, checked)}
                        />
                        <span className="text-sm font-medium text-gray-700">
                          {rowNumber}
                        </span>
                      </div>
                    </td>

                    {/* Translation Key Column */}
                    <td className="px-4 py-4 whitespace-nowrap border-r border-gray-100">
                      <div className="space-y-1">
                        <div className="text-sm font-mono text-blue-600 bg-blue-50 px-2 py-1 rounded">
                          {row.translation_key}
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={row.context === 'navigation' ? 'info' : row.context === 'buttons' ? 'success' : 'gray'}>
                            {row.context}
                          </Badge>
                        </div>
                      </div>
                    </td>

                    {/* Dynamic Language Columns */}
                    {languages.map((language) => {
                      const fieldKey = `${language.code}_value`
                      const fieldValue = row[fieldKey] || ''
                      const isDefaultLanguage = language.is_default
                      const placeholderText = `Enter ${language.name} translation`
                      const notTranslatedText = language.code === 'ar' ? 'غير مترجم' :
                                               language.code === 'fr' ? 'Non traduit' :
                                               language.code === 'ru' ? 'Не переведено' :
                                               language.code === 'es' ? 'Sin traducir' :
                                               language.code === 'de' ? 'Nicht übersetzt' :
                                               'Not translated'

                      return (
                        <td key={language.code} className="px-4 py-4 border-r border-gray-100">
                          {isDefaultLanguage ? (
                            // Default language is read-only
                            <div className="text-sm text-gray-500 italic">
                              {fieldValue} {isDefaultLanguage && '(Default)'}
                            </div>
                          ) : (
                            // Non-default languages are editable
                            (isEditing || (editingCell?.rowId === row.translation_key && editingCell?.field === language.code)) ? (
                              <input
                                type="text"
                                value={editValues[language.code] || ''}
                                onChange={(e) => setEditValues(prev => ({ 
                                  ...prev, 
                                  [language.code]: e.target.value 
                                }))}
                                onBlur={() => handleInputBlur(row.translation_key, language.code)}
                                placeholder={placeholderText}
                                autoFocus
                                className="w-full px-3 py-3 text-sm text-gray-900 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200"
                              />
                            ) : (
                              <div 
                                className="text-sm text-gray-900 cursor-pointer hover:bg-gray-50 p-1 rounded"
                                onClick={() => handleCellEdit(row.translation_key, language.code)}
                              >
                                {fieldValue || <span className="text-gray-400 italic">{notTranslatedText}</span>}
                              </div>
                            )
                          )}
                        </td>
                      )
                    })}

                    {/* Actions Column */}
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEditTranslation(row.translation_key)}
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200 bg-gray-50 border border-gray-200"
                          title="Edit Translation"
                        >
                          <Edit size={16} className="text-gray-600 hover:text-blue-600 transition-colors duration-200" />
                        </button>
                        <button
                          className="p-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg transition-all duration-200 shadow-sm hover:shadow-lg transform hover:scale-105 active:scale-95"
                          title="AI Translate"
                        >
                          <Bot size={16} className="text-white drop-shadow-sm" />
                        </button>
                        <button
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200 bg-gray-50 border border-gray-200"
                          title="View Details"
                        >
                          <Eye size={16} className="text-gray-600 hover:text-green-600 transition-colors duration-200" />
                        </button>
                        <button
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200 bg-gray-50 border border-gray-200"
                          title="Delete"
                        >
                          <Trash2 size={16} className="text-gray-600 hover:text-red-600 transition-colors duration-200" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Sticky Bottom Pagination */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 flex items-center justify-between z-30 shadow-lg h-16">
          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-700 font-normal">
              Showing <span className="font-medium text-blue-600">{((currentPage - 1) * itemsPerPage) + 1}</span> to{' '}
              <span className="font-medium text-blue-600">
                {Math.min(currentPage * itemsPerPage, totalItems)}
              </span>{' '}
              of <span className="font-medium text-blue-600">{totalItems}</span> results
            </div>
            
            {/* Items per page selector */}
            <ItemsPerPageDropdown
              currentItemsPerPage={itemsPerPage}
              options={[10, 25, 50, 100]}
              onItemsPerPageChange={(newItemsPerPage) => {
                setItemsPerPage(newItemsPerPage)
                setCurrentPage(1)
              }}
            />
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))}
              disabled={currentPage === 1}
              className="relative inline-flex items-center px-3 py-1.5 rounded-lg border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-blue-50 hover:text-blue-600 disabled:opacity-50 transition-all duration-200"
            >
              ←
            </button>
            
            <div className="text-sm font-medium text-gray-900">
              {currentPage}
            </div>
            
            <button
              onClick={() => setCurrentPage(Math.min(currentPage + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="relative inline-flex items-center px-3 py-1.5 rounded-lg border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-blue-50 hover:text-blue-600 disabled:opacity-50 transition-all duration-200"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}