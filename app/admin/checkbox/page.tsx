'use client'

import { useState } from 'react'
import DashboardHeader from '@/components/admin/DashboardHeader'
import { Check, Minus } from 'phosphor-react'

interface CheckboxOption {
  id: string
  label: string
  checked: boolean
}

export default function CheckboxPage() {
  const [singleCheck, setSingleCheck] = useState(false)
  const [indeterminateCheck, setIndeterminateCheck] = useState(false)
  const [disabledCheck] = useState(true)
  
  const [multipleOptions, setMultipleOptions] = useState<CheckboxOption[]>([
    { id: '1', label: 'Option 1', checked: true },
    { id: '2', label: 'Option 2', checked: false },
    { id: '3', label: 'Option 3', checked: true },
    { id: '4', label: 'Option 4', checked: false }
  ])

  const [preferences, setPreferences] = useState({
    notifications: true,
    marketing: false,
    updates: true,
    newsletter: false
  })

  const handleMultipleChange = (id: string) => {
    setMultipleOptions(prev => 
      prev.map(option => 
        option.id === id ? { ...option, checked: !option.checked } : option
      )
    )
  }

  const handlePreferenceChange = (key: keyof typeof preferences) => {
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const selectAll = () => {
    setMultipleOptions(prev => prev.map(option => ({ ...option, checked: true })))
  }

  const deselectAll = () => {
    setMultipleOptions(prev => prev.map(option => ({ ...option, checked: false })))
  }

  const checkedCount = multipleOptions.filter(option => option.checked).length
  const isIndeterminate = checkedCount > 0 && checkedCount < multipleOptions.length
  const isAllChecked = checkedCount === multipleOptions.length

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="sticky top-0 z-40 bg-white shadow-sm">
        <DashboardHeader 
          title="Checkbox Components" 
          subtitle="Interactive checkbox elements with various styles and states"
        />
      </div>
      
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Basic Checkboxes */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Basic Checkboxes</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* Standard Checkbox */}
              <div className="space-y-3">
                <h3 className="font-medium text-gray-700">Standard</h3>
                <label className="flex items-center space-x-3 cursor-pointer group">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={singleCheck}
                      onChange={(e) => setSingleCheck(e.target.checked)}
                      className="sr-only"
                    />
                    <div className={`w-5 h-5 rounded border-2 transition-all duration-200 flex items-center justify-center ${
                      singleCheck 
                        ? 'bg-blue-600 border-blue-600 shadow-sm' 
                        : 'border-gray-300 hover:border-blue-400 group-hover:shadow-sm'
                    }`}>
                      {singleCheck && (
                        <Check size={14} weight="bold" className="text-white" />
                      )}
                    </div>
                  </div>
                  <span className="text-gray-700 select-none">Check me</span>
                </label>
              </div>

              {/* Indeterminate Checkbox */}
              <div className="space-y-3">
                <h3 className="font-medium text-gray-700">Indeterminate</h3>
                <label className="flex items-center space-x-3 cursor-pointer group">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={indeterminateCheck}
                      onChange={(e) => setIndeterminateCheck(e.target.checked)}
                      className="sr-only"
                    />
                    <div className="w-5 h-5 rounded border-2 bg-blue-600 border-blue-600 shadow-sm transition-all duration-200 flex items-center justify-center">
                      <Minus size={14} weight="bold" className="text-white" />
                    </div>
                  </div>
                  <span className="text-gray-700 select-none">Indeterminate</span>
                </label>
              </div>

              {/* Disabled Checkbox */}
              <div className="space-y-3">
                <h3 className="font-medium text-gray-700">Disabled</h3>
                <label className="flex items-center space-x-3 cursor-not-allowed opacity-50">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={disabledCheck}
                      disabled
                      className="sr-only"
                    />
                    <div className="w-5 h-5 rounded border-2 bg-gray-300 border-gray-300 flex items-center justify-center">
                      <Check size={14} weight="bold" className="text-gray-500" />
                    </div>
                  </div>
                  <span className="text-gray-500 select-none">Disabled</span>
                </label>
              </div>

              {/* Large Checkbox */}
              <div className="space-y-3">
                <h3 className="font-medium text-gray-700">Large Size</h3>
                <label className="flex items-center space-x-3 cursor-pointer group">
                  <div className="relative">
                    <input
                      type="checkbox"
                      defaultChecked
                      className="sr-only"
                    />
                    <div className="w-6 h-6 rounded border-2 bg-green-600 border-green-600 shadow-sm transition-all duration-200 flex items-center justify-center">
                      <Check size={16} weight="bold" className="text-white" />
                    </div>
                  </div>
                  <span className="text-gray-700 select-none">Large checkbox</span>
                </label>
              </div>
            </div>
          </div>

          {/* Checkbox Group with Select All */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Checkbox Group</h2>
              <div className="flex gap-2">
                <button 
                  onClick={selectAll}
                  className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors"
                >
                  Select All
                </button>
                <button 
                  onClick={deselectAll}
                  className="px-3 py-1 text-sm bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 transition-colors"
                >
                  Deselect All
                </button>
              </div>
            </div>
            
            {/* Master Checkbox */}
            <div className="mb-4 pb-4 border-b border-gray-200">
              <label className="flex items-center space-x-3 cursor-pointer group">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={isAllChecked}
                    onChange={() => isAllChecked ? deselectAll() : selectAll()}
                    className="sr-only"
                  />
                  <div className={`w-5 h-5 rounded border-2 transition-all duration-200 flex items-center justify-center ${
                    isAllChecked
                      ? 'bg-blue-600 border-blue-600 shadow-sm'
                      : isIndeterminate
                      ? 'bg-blue-600 border-blue-600 shadow-sm'
                      : 'border-gray-300 hover:border-blue-400 group-hover:shadow-sm'
                  }`}>
                    {isAllChecked ? (
                      <Check size={14} weight="bold" className="text-white" />
                    ) : isIndeterminate ? (
                      <Minus size={14} weight="bold" className="text-white" />
                    ) : null}
                  </div>
                </div>
                <span className="font-medium text-gray-700 select-none">
                  Select All Options ({checkedCount}/{multipleOptions.length})
                </span>
              </label>
            </div>

            {/* Individual Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {multipleOptions.map((option) => (
                <label key={option.id} className="flex items-center space-x-3 cursor-pointer group p-2 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={option.checked}
                      onChange={() => handleMultipleChange(option.id)}
                      className="sr-only"
                    />
                    <div className={`w-5 h-5 rounded border-2 transition-all duration-200 flex items-center justify-center ${
                      option.checked 
                        ? 'bg-blue-600 border-blue-600 shadow-sm' 
                        : 'border-gray-300 hover:border-blue-400 group-hover:shadow-sm'
                    }`}>
                      {option.checked && (
                        <Check size={14} weight="bold" className="text-white" />
                      )}
                    </div>
                  </div>
                  <span className="text-gray-700 select-none">{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Styled Checkboxes */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Styled Variations</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Card Style */}
              <div className="space-y-3">
                <h3 className="font-medium text-gray-700">Card Style</h3>
                <label className="block cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="p-4 border-2 border-gray-200 rounded-lg peer-checked:border-blue-500 peer-checked:bg-blue-50 hover:border-gray-300 transition-all duration-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-gray-900">Premium Plan</div>
                        <div className="text-sm text-gray-500">Advanced features</div>
                      </div>
                      <div className="w-5 h-5 rounded border-2 border-blue-500 bg-blue-500 flex items-center justify-center peer-checked:block hidden">
                        <Check size={14} weight="bold" className="text-white" />
                      </div>
                    </div>
                  </div>
                </label>
              </div>

              {/* Switch Style */}
              <div className="space-y-3">
                <h3 className="font-medium text-gray-700">Switch Style</h3>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked />
                  <div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  <span className="text-gray-700 select-none">Enable notifications</span>
                </label>
              </div>

              {/* Rounded Style */}
              <div className="space-y-3">
                <h3 className="font-medium text-gray-700">Rounded Style</h3>
                <label className="flex items-center space-x-3 cursor-pointer group">
                  <div className="relative">
                    <input type="checkbox" className="sr-only" defaultChecked />
                    <div className="w-5 h-5 rounded-full border-2 bg-purple-600 border-purple-600 shadow-sm transition-all duration-200 flex items-center justify-center">
                      <Check size={14} weight="bold" className="text-white" />
                    </div>
                  </div>
                  <span className="text-gray-700 select-none">Rounded checkbox</span>
                </label>
              </div>
            </div>
          </div>

          {/* Settings Form Example */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Settings Example</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div>
                  <div className="font-medium text-gray-900">Email Notifications</div>
                  <div className="text-sm text-gray-500">Receive email updates about your account</div>
                </div>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences.notifications}
                    onChange={() => handlePreferenceChange('notifications')}
                    className="sr-only"
                  />
                  <div className={`w-5 h-5 rounded border-2 transition-all duration-200 flex items-center justify-center ${
                    preferences.notifications 
                      ? 'bg-blue-600 border-blue-600 shadow-sm' 
                      : 'border-gray-300 hover:border-blue-400'
                  }`}>
                    {preferences.notifications && (
                      <Check size={14} weight="bold" className="text-white" />
                    )}
                  </div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div>
                  <div className="font-medium text-gray-900">Marketing Emails</div>
                  <div className="text-sm text-gray-500">Receive promotional content and offers</div>
                </div>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences.marketing}
                    onChange={() => handlePreferenceChange('marketing')}
                    className="sr-only"
                  />
                  <div className={`w-5 h-5 rounded border-2 transition-all duration-200 flex items-center justify-center ${
                    preferences.marketing 
                      ? 'bg-blue-600 border-blue-600 shadow-sm' 
                      : 'border-gray-300 hover:border-blue-400'
                  }`}>
                    {preferences.marketing && (
                      <Check size={14} weight="bold" className="text-white" />
                    )}
                  </div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div>
                  <div className="font-medium text-gray-900">Product Updates</div>
                  <div className="text-sm text-gray-500">Get notified about new features and improvements</div>
                </div>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences.updates}
                    onChange={() => handlePreferenceChange('updates')}
                    className="sr-only"
                  />
                  <div className={`w-5 h-5 rounded border-2 transition-all duration-200 flex items-center justify-center ${
                    preferences.updates 
                      ? 'bg-blue-600 border-blue-600 shadow-sm' 
                      : 'border-gray-300 hover:border-blue-400'
                  }`}>
                    {preferences.updates && (
                      <Check size={14} weight="bold" className="text-white" />
                    )}
                  </div>
                </label>
              </div>

              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div>
                  <div className="font-medium text-gray-900">Newsletter</div>
                  <div className="text-sm text-gray-500">Weekly digest of platform updates</div>
                </div>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences.newsletter}
                    onChange={() => handlePreferenceChange('newsletter')}
                    className="sr-only"
                  />
                  <div className={`w-5 h-5 rounded border-2 transition-all duration-200 flex items-center justify-center ${
                    preferences.newsletter 
                      ? 'bg-blue-600 border-blue-600 shadow-sm' 
                      : 'border-gray-300 hover:border-blue-400'
                  }`}>
                    {preferences.newsletter && (
                      <Check size={14} weight="bold" className="text-white" />
                    )}
                  </div>
                </label>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}