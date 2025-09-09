'use client'

import { useState, useEffect } from 'react'
import Table from '@/components/common/Table'
import { Badge } from '@/components/ui/Badge'
import { 
  Globe, 
  Languages as Translate, 
  Plus, 
  Pencil, 
  Trash2, 
  Eye, 
  Edit,
  Bot,
  CheckCircle,
  XCircle,
  AlertCircle,
  Settings,
  Navigation,
  MousePointer,
  FileText,
  MessageSquare,
  Activity
} from 'lucide-react'
import { supabase } from '@/lib/supabase'

interface Translation {
  id: string
  language_code: string
  translation_key: string
  translation_value: string
  context: string
  description: string
  created_at: string
  updated_at: string
  [key: string]: any // For dynamic language values
}

interface Language {
  id: string
  code: string
  name: string
  native_name: string
  is_active: boolean
  is_default: boolean
  created_at: string
  updated_at: string
}

// Function to get flag emoji for language codes
const getFlagEmoji = (languageCode: string): string => {
  const flagMap: { [key: string]: string } = {
    'en': '🇺🇸', // English (US)
    'fr': '🇫🇷', // French
    'es': '🇪🇸', // Spanish  
    'de': '🇩🇪', // German
    'it': '🇮🇹', // Italian
    'pt': '🇵🇹', // Portuguese
    'ru': '🇷🇺', // Russian
    'ja': '🇯🇵', // Japanese
    'ko': '🇰🇷', // Korean
    'ar': '🇸🇦', // Arabic (Saudi Arabia)
    'zh': '🇨🇳', // Chinese
    'nl': '🇳🇱', // Dutch
    'hi': '🇮🇳'  // Hindi (India)
  }
  return flagMap[languageCode] || '🌐'
}

const getContextBadge = (context: string) => {
  const contextConfig = {
    'navigation': { variant: 'info' as const, icon: <Navigation size={14} /> },
    'buttons': { variant: 'success' as const, icon: <MousePointer size={14} /> },
    'forms': { variant: 'new' as const, icon: <FileText size={14} /> },
    'messages': { variant: 'error' as const, icon: <MessageSquare size={14} /> },
    'pages': { variant: 'inactive' as const, icon: <Globe size={14} /> },
    'status': { variant: 'pending' as const, icon: <Activity size={14} /> }
  }

  const config = contextConfig[context as keyof typeof contextConfig] || 
                 { variant: 'info' as const, icon: <Settings size={14} /> }

  return (
    <Badge variant={config.variant} icon={config.icon}>
      {context}
    </Badge>
  )
}

const getCompletionBadge = (englishValue?: string, frenchValue?: string) => {
  const hasEnglish = !!englishValue
  const hasFrench = !!frenchValue

  if (hasEnglish && hasFrench) {
    return (
      <Badge variant="success" icon={<CheckCircle size={14} />}>
        Complete
      </Badge>
    )
  } else if (hasEnglish || hasFrench) {
    return (
      <Badge variant="warning" icon={<AlertCircle size={14} />}>
        Partial
      </Badge>
    )
  } else {
    return (
      <Badge variant="error" icon={<XCircle size={14} />}>
        Missing
      </Badge>
    )
  }
}

interface LanguagesTableProps {
  onAddLanguage: () => void
  onEditLanguage: (language: Language) => void
}

export default function LanguagesTable({ onAddLanguage, onEditLanguage }: LanguagesTableProps) {
  const [activeTab, setActiveTab] = useState('languages')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set())
  const [currentPage, setCurrentPage] = useState(1)
  const [translations, setTranslations] = useState<Translation[]>([])
  const [languages, setLanguages] = useState<Language[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const itemsPerPage = 25

  const languageTabs = [
    { id: 'translations', label: 'Translations', icon: Translate },
    { id: 'languages', label: 'Languages', icon: Globe }
  ]

  const loadData = async () => {
    try {
      setError(null)
      await fetchLanguages()
      if (activeTab === 'translations') {
        await fetchTranslations()
      }
    } catch (err) {
      setError('Failed to load data. Please try again.')
      console.error('Error loading data:', err)
    }
  }

  useEffect(() => {
    loadData()
  }, [activeTab])

  useEffect(() => {
    if (languages.length > 0 && activeTab === 'translations') {
      fetchTranslations()
    }
  }, [languages.length])

  const fetchLanguages = async () => {
    try {
      const { data, error } = await supabase
        .from('languages')
        .select('*')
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
      
      // Get all translation keys with their values for all languages
      const { data: allTranslations, error } = await supabase
        .from('translations')
        .select('*')
        .order('translation_key')

      if (error) throw error

      // Group translations by key
      const translationMap = new Map<string, Translation>()
      
      allTranslations?.forEach(translation => {
        const key = translation.translation_key
        if (!translationMap.has(key)) {
          translationMap.set(key, {
            id: key,
            language_code: 'multi',
            translation_key: key,
            translation_value: '',
            context: translation.context || 'general',
            description: translation.description || '',
            created_at: translation.created_at,
            updated_at: translation.updated_at
          })
        }

        const groupedTranslation = translationMap.get(key)!
        // Add all language values dynamically
        languages.forEach(lang => {
          if (translation.language_code === lang.code) {
            (groupedTranslation as any)[`${lang.code}_value`] = translation.translation_value
          }
        })
      })

      setTranslations(Array.from(translationMap.values()))
    } catch (error) {
      console.error('Error fetching translations:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteLanguage = async (languageId: string) => {
    if (!confirm('Are you sure you want to delete this language? This will also delete all translations for this language.')) return

    try {
      const { error } = await supabase
        .from('languages')
        .delete()
        .eq('id', languageId)

      if (error) throw error

      await fetchLanguages()
      console.log('Language deleted successfully')
    } catch (error) {
      console.error('Error deleting language:', error)
      alert('Failed to delete language')
    }
  }

  const handleDeleteTranslation = async (translationKey: string) => {
    if (!confirm('Are you sure you want to delete this translation? This will remove it from all languages.')) return

    try {
      const { error } = await supabase
        .from('translations')
        .delete()
        .eq('translation_key', translationKey)

      if (error) throw error

      fetchTranslations()
    } catch (error) {
      console.error('Error deleting translation:', error)
      alert('Failed to delete translation')
    }
  }

  const handleLanguageToggle = async (languageId: string, isActive: boolean) => {
    try {
      const { error } = await supabase
        .from('languages')
        .update({ is_active: isActive })
        .eq('id', languageId)

      if (error) throw error

      await fetchLanguages()
      
      // If switching to translations tab, refetch to reflect changes
      if (activeTab === 'translations') {
        await fetchTranslations()
      }
      
      console.log('Language status updated successfully')
    } catch (error) {
      console.error('Error updating language status:', error)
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

  // Filter and paginate based on active tab
  const getFilteredData = () => {
    if (activeTab === 'translations') {
      return translations.filter(t =>
        t.translation_key.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.context.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.description?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    } else {
      return languages.filter(l =>
        l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        l.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        l.native_name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }
  }

  const filteredData = getFilteredData()
  const totalPages = Math.ceil(filteredData.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage)

  // Language columns
  const languageColumns = [
    {
      accessor: 'name' as keyof Language,
      header: 'Language',
      priority: 9,
      cell: (language: Language) => (
        <div className="flex items-center gap-3">
          <span className="text-xl">{getFlagEmoji(language.code)}</span>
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
      accessor: 'code' as keyof Language,
      header: 'Code',
      priority: 8,
      cell: (language: Language) => (
        <div className="text-sm font-mono text-blue-600 bg-blue-50 px-2 py-1 rounded">
          {language.code}
        </div>
      )
    },
    {
      accessor: 'is_active' as keyof Language,
      header: 'Status',
      priority: 7,
      align: 'center' as const,
      cell: (language: Language) => (
        <div className="flex items-center justify-center gap-2">
          <Badge variant={language.is_active ? 'active' : 'inactive'}>
            {language.is_active ? 'Active' : 'Inactive'}
          </Badge>
          {language.is_default && (
            <Badge variant="success">Default</Badge>
          )}
        </div>
      )
    },
    {
      accessor: 'created_at' as keyof Language,
      header: 'Created',
      priority: 6,
      hideOnMobile: true,
      cell: (language: Language) => (
        <div className="text-sm text-gray-600">
          {new Date(language.created_at).toLocaleDateString()}
        </div>
      )
    }
  ]

  // Translation columns - dynamically generate based on active languages
  const translationColumns = [
    {
      accessor: 'translation_key' as keyof Translation,
      header: 'Translation Key',
      priority: 9,
      cell: (translation: Translation) => (
        <div className="space-y-1">
          <div className="text-sm font-semibold text-gray-900">
            {translation.translation_key}
          </div>
          <div className="flex items-center gap-2 min-h-[24px] flex-wrap">
            {getContextBadge(translation.context)}
            <div className="flex-shrink-0">
              {getCompletionBadge(
                translation[`en_value`], 
                translation[`fr_value`]
              )}
            </div>
          </div>
        </div>
      )
    },
    // Dynamically add columns for each active language
    ...languages.filter(lang => lang.is_active).map(language => ({
      accessor: `${language.code}_value` as keyof Translation,
      header: (
        <div className="flex items-center gap-2">
          <span className="text-lg">{getFlagEmoji(language.code)}</span>
          <span className="font-medium">{language.name}</span>
        </div>
      ),
      priority: 8,
      cell: (translation: Translation) => {
        const value = (translation as any)[`${language.code}_value`] || ''
        
        return (
          <div className="min-h-[40px] flex items-center">
            <div className="text-sm text-gray-900 min-h-[24px] overflow-hidden">
              {value ? (
                <span className="block truncate">{value}</span>
              ) : (
                <span className="text-gray-400 italic text-xs">Not translated</span>
              )}
            </div>
          </div>
        )
      }
    })),
    {
      accessor: 'context' as keyof Translation,
      header: 'Context',
      priority: 7,
      hideOnMobile: true,
      cell: (translation: Translation) => (
        <div className="text-sm">
          {getContextBadge(translation.context)}
        </div>
      )
    },
    {
      accessor: 'description' as keyof Translation,
      header: 'Description',
      priority: 6,
      hideOnMobile: true,
      cell: (translation: Translation) => (
        <div className="text-sm text-gray-600 max-w-xs truncate" title={translation.description}>
          {translation.description || 'No description'}
        </div>
      )
    }
  ]

  const currentColumns = activeTab === 'translations' ? translationColumns : languageColumns
  const tableData = paginatedData.map((item, index) => ({ 
    ...item, 
    index,
    isSelected: selectedRows.has(activeTab === 'translations' ? (item as Translation).translation_key : (item as Language).id)
  }))

  return (
    <>
      {/* Language Tabs */}
      <div className="border-b border-gray-200 bg-white">
        <div className="relative">
          <div className="flex overflow-x-auto scrollbar-hide -mb-px px-6" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {languageTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id)
                  setCurrentPage(1)
                  setSelectedRows(new Set())
                }}
                className={`flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-all duration-200 whitespace-nowrap flex-shrink-0 ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600 bg-blue-50'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon size={18} className={activeTab === tab.id ? 'text-blue-600' : 'text-gray-400'} />
                <span>{tab.label}</span>
                <span className={`ml-1 px-2 py-0.5 text-xs rounded-full ${
                  activeTab === tab.id ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'
                }`}>
                  {tab.id === 'translations' ? translations.length : languages.length}
                </span>
              </button>
            ))}
          </div>
          {/* Scroll indicators */}
          <div className="absolute top-0 right-0 h-full w-12 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 m-6">
          <p className="text-red-800">{error}</p>
          <button 
            onClick={loadData}
            className="mt-2 text-red-600 hover:text-red-800 underline"
          >
            Try again
          </button>
        </div>
      )}

      <Table
        columns={currentColumns}
        data={tableData}
        searchValue={searchQuery}
        onSearch={setSearchQuery}
        showRowSelector={true}
        rowIdAccessor={activeTab === 'translations' ? 'translation_key' : 'id'}
        onSelectionChange={handleSelectionChange}
        loading={loading}
        showAddButton={true}
        onAdd={activeTab === 'languages' ? onAddLanguage : undefined}
        addButtonLabel={activeTab === 'languages' ? 'Add Language' : undefined}
        showSerialNumber={true}
        pagination={{
          currentPage: currentPage,
          totalPages: totalPages,
          totalItems: filteredData.length,
          itemsPerPage: itemsPerPage,
          onPageChange: handlePageChange,
          onItemsPerPageChange: handleItemsPerPageChange,
          itemsPerPageOptions: [25, 50, 100]
        }}
        actions={activeTab === 'languages' ? [
          {
            icon: <Eye className="h-4 w-4" />,
            label: 'View Details',
            onClick: (language: Language) => console.log('View language:', language),
            color: 'text-blue-600 hover:text-blue-900'
          },
          {
            icon: <Edit className="h-4 w-4" />,
            label: 'Edit',
            onClick: onEditLanguage,
            color: 'text-green-600 hover:text-green-900'
          },
          {
            icon: <Trash2 className="h-4 w-4" />,
            label: 'Delete',
            onClick: handleDeleteLanguage,
            color: 'text-red-600 hover:text-red-900'
          }
        ] : [
          {
            icon: <Edit className="h-4 w-4" />,
            label: 'Edit',
            onClick: (translation: Translation) => console.log('Edit translation:', translation),
            color: 'text-green-600 hover:text-green-900'
          },
          {
            icon: <Trash2 className="h-4 w-4" />,
            label: 'Delete',
            onClick: handleDeleteTranslation,
            color: 'text-red-600 hover:text-red-900'
          }
        ]}
        emptyMessage={`No ${activeTab} found. ${activeTab === 'languages' ? 'Add your first language to get started.' : 'Translations will appear here once languages are configured.'}`}
        horizontalScroll={true}
        responsiveBreakpoint="lg"
      />
    </>
  )
}
