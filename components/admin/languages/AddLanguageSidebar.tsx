'use client'

import { useState, useEffect } from 'react'
import BaseSidebar from '@/components/admin/shared/BaseSidebar'
import { ModernInput } from '@/components/ui/modern-input'
import { Badge } from '@/components/ui/Badge'
import { supabase } from '@/lib/supabase'
import { Globe, Save, X } from 'lucide-react'

interface Language {
  id: string
  code: string
  name: string
  native_name: string
  is_active: boolean
  is_default: boolean
}

interface AddLanguageSidebarProps {
  isOpen?: boolean
  language?: Language | null
  onClose: () => void
  onLanguageAdded?: () => void
}

export default function AddLanguageSidebar({ isOpen = true, language, onClose, onLanguageAdded }: AddLanguageSidebarProps) {
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    native_name: '',
    is_active: true,
    is_default: false
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const isEditing = !!language

  useEffect(() => {
    if (language) {
      setFormData({
        code: language.code,
        name: language.name,
        native_name: language.native_name,
        is_active: language.is_active,
        is_default: language.is_default
      })
    }
  }, [language])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      if (!formData.code || !formData.name || !formData.native_name) {
        throw new Error('Please fill in all required fields')
      }

      if (isEditing) {
        // Update existing language
        const { error } = await supabase
          .from('languages')
          .update({
            code: formData.code.toLowerCase(),
            name: formData.name,
            native_name: formData.native_name,
            is_active: formData.is_active,
            is_default: formData.is_default,
            updated_at: new Date().toISOString()
          })
          .eq('id', language.id)

        if (error) throw error

        alert('Language updated successfully!')
      } else {
        // Create new language
        const { error } = await supabase
          .from('languages')
          .insert([{
            code: formData.code.toLowerCase(),
            name: formData.name,
            native_name: formData.native_name,
            is_active: formData.is_active,
            is_default: formData.is_default
          }])

        if (error) throw error

        // Create basic translations for the new language
        const basicTranslations = [
          { key: 'nav.dashboard', value: 'Dashboard', context: 'navigation', description: 'Main dashboard navigation item' },
          { key: 'buttons.save', value: 'Save', context: 'buttons', description: 'Save button text' },
          { key: 'buttons.cancel', value: 'Cancel', context: 'buttons', description: 'Cancel button text' },
          { key: 'buttons.edit', value: 'Edit', context: 'buttons', description: 'Edit button text' },
          { key: 'buttons.delete', value: 'Delete', context: 'buttons', description: 'Delete button text' },
          { key: 'forms.name', value: 'Name', context: 'forms', description: 'Name field label' },
          { key: 'status.active', value: 'Active', context: 'status', description: 'Active status label' },
          { key: 'messages.success', value: 'Success', context: 'messages', description: 'Success message' },
          { key: 'messages.loading', value: 'Loading...', context: 'messages', description: 'Loading message' }
        ]

        // Insert basic translations for the new language
        const translationsToInsert = basicTranslations.map(trans => ({
          language_code: formData.code.toLowerCase(),
          translation_key: trans.key,
          translation_value: trans.value,
          context: trans.context,
          description: trans.description
        }))

        await supabase
          .from('translations')
          .insert(translationsToInsert)

        alert(`Language "${formData.name}" added successfully with ${basicTranslations.length} basic translations!`)
      }

      onClose()
    } catch (error: any) {
      console.error('Error saving language:', error)
      setError(error.message || 'Failed to save language')
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  return (
    <BaseSidebar
      title={isEditing ? 'Edit Language' : 'Add New Language'}
      subtitle={isEditing ? 'Update language settings and translations' : 'Add a new language to your system'}
      onClose={onClose}
      onSubmit={handleSubmit}
      isSubmitting={loading}
      className="w-[600px]"
    >
      <div className="space-y-6">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800 text-sm">{error}</p>
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Language Code *
            </label>
            <ModernInput
              type="text"
              value={formData.code}
              onChange={(e) => handleInputChange('code', e.target.value.toUpperCase())}
              placeholder="e.g., EN, FR, ES"
              maxLength={5}
              disabled={isEditing}
              className="uppercase"
            />
            <p className="text-xs text-gray-500 mt-1">
              ISO language code (2-5 characters). Cannot be changed after creation.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Language Name *
            </label>
            <ModernInput
              type="text"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="e.g., English, French, Spanish"
            />
            <p className="text-xs text-gray-500 mt-1">
              Display name for the language in English.
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Native Name *
            </label>
            <ModernInput
              type="text"
              value={formData.native_name}
              onChange={(e) => handleInputChange('native_name', e.target.value)}
              placeholder="e.g., English, Français, Español"
            />
            <p className="text-xs text-gray-500 mt-1">
              How the language is written in its own script.
            </p>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="is_active"
                checked={formData.is_active}
                onChange={(e) => handleInputChange('is_active', e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="is_active" className="text-sm font-medium text-gray-700">
                Active
              </label>
            </div>
            <Badge variant={formData.is_active ? 'active' : 'inactive'}>
              {formData.is_active ? 'Active' : 'Inactive'}
            </Badge>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                id="is_default"
                checked={formData.is_default}
                onChange={(e) => handleInputChange('is_default', e.target.checked)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="is_default" className="text-sm font-medium text-gray-700">
                Default Language
              </label>
            </div>
            <Badge variant={formData.is_default ? 'success' : 'gray'}>
              {formData.is_default ? 'Default' : 'Not Default'}
            </Badge>
          </div>
        </div>

        <div className="flex items-center justify-end space-x-3 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
          >
            <X className="h-4 w-4 mr-2" />
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          >
            <Save className="h-4 w-4 mr-2" />
            {loading ? 'Saving...' : (isEditing ? 'Update Language' : 'Add Language')}
          </button>
        </div>
      </div>
    </BaseSidebar>
  )
}
