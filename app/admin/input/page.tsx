'use client'

import { useState } from 'react'
import DashboardHeader from '@/components/admin/DashboardHeader'
import { 
  MagnifyingGlass, 
  Eye, 
  EyeSlash, 
  Envelope, 
  Phone,
  CreditCard,
  Calendar,
  MapPin,
  Globe,
  Warning,
  Check
} from 'phosphor-react'

export default function InputPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    search: '',
    phone: '',
    website: '',
    address: '',
    cardNumber: '',
    date: '',
    message: ''
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [, setFocused] = useState<string | null>(null)

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const handleBlur = (field: string) => {
    setFocused(null)
    if (field === 'email' && formData.email && !validateEmail(formData.email)) {
      setErrors(prev => ({ ...prev, email: 'Please enter a valid email address' }))
    }
    if (field === 'password' && formData.password && formData.password.length < 6) {
      setErrors(prev => ({ ...prev, password: 'Password must be at least 6 characters' }))
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="sticky top-0 z-40 bg-white shadow-sm">
        <DashboardHeader 
          title="Modern Input Components" 
          subtitle="Beautiful and functional input elements with various styles and states"
        />
      </div>
      
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Basic Input Styles */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Basic Input Styles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Standard Input */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Standard Input</label>
                <input
                  type="text"
                  placeholder="Enter text here..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
              </div>

              {/* Rounded Input */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Rounded Input</label>
                <input
                  type="text"
                  placeholder="Rounded corners..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
                />
              </div>

              {/* Filled Input */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Filled Input</label>
                <input
                  type="text"
                  placeholder="Filled background..."
                  className="w-full px-3 py-2 bg-gray-100 border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:bg-white focus:border-green-500 transition-all duration-200"
                />
              </div>
            </div>
          </div>

          {/* Input with Icons */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Input with Icons</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Left Icon */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Search Input</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <MagnifyingGlass size={20} className="text-gray-400" />
                  </div>
                  <input
                    type="text"
                    placeholder="Search..."
                    value={formData.search}
                    onChange={(e) => handleInputChange('search', e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
              </div>

              {/* Right Icon (Password) */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Password Input</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter password..."
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    onFocus={() => setFocused('password')}
                    onBlur={() => handleBlur('password')}
                    className={`w-full pl-3 pr-10 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all duration-200 ${
                      errors.password 
                        ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                        : 'border-gray-300 focus:ring-blue-500 focus:border-transparent'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    {showPassword ? <EyeSlash size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-sm text-red-600 flex items-center gap-1">
                    <Warning size={16} />
                    {errors.password}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Form Input Examples */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Form Input Examples</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Email Input */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Email Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Envelope size={20} className="text-gray-400" />
                  </div>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    onFocus={() => setFocused('email')}
                    onBlur={() => handleBlur('email')}
                    className={`w-full pl-10 pr-10 py-2 border rounded-lg focus:outline-none focus:ring-2 transition-all duration-200 ${
                      errors.email 
                        ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
                        : formData.email && validateEmail(formData.email)
                        ? 'border-green-300 focus:ring-green-500 focus:border-green-500'
                        : 'border-gray-300 focus:ring-blue-500 focus:border-transparent'
                    }`}
                  />
                  {formData.email && (
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                      {validateEmail(formData.email) ? (
                        <Check size={20} className="text-green-500" />
                      ) : (
                        <Warning size={20} className="text-red-500" />
                      )}
                    </div>
                  )}
                </div>
                {errors.email && (
                  <p className="text-sm text-red-600 flex items-center gap-1">
                    <Warning size={16} />
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Phone Input */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Phone size={20} className="text-gray-400" />
                  </div>
                  <input
                    type="tel"
                    placeholder="+1 (555) 123-4567"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
              </div>

              {/* Website Input */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Website</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Globe size={20} className="text-gray-400" />
                  </div>
                  <input
                    type="url"
                    placeholder="https://example.com"
                    value={formData.website}
                    onChange={(e) => handleInputChange('website', e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
              </div>

              {/* Address Input */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Address</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <MapPin size={20} className="text-gray-400" />
                  </div>
                  <input
                    type="text"
                    placeholder="123 Main St, City, State"
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Input Sizes */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Input Sizes</h2>
            <div className="space-y-4">
              
              {/* Small */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Small Input</label>
                <input
                  type="text"
                  placeholder="Small size input..."
                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
              </div>

              {/* Medium (Default) */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Medium Input (Default)</label>
                <input
                  type="text"
                  placeholder="Medium size input..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
              </div>

              {/* Large */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Large Input</label>
                <input
                  type="text"
                  placeholder="Large size input..."
                  className="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
              </div>
            </div>
          </div>

          {/* Specialized Inputs */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Specialized Inputs</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Credit Card Input */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Credit Card Number</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <CreditCard size={20} className="text-gray-400" />
                  </div>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    value={formData.cardNumber}
                    onChange={(e) => {
                      // Format credit card number
                      const value = e.target.value.replace(/\s/g, '').replace(/(.{4})/g, '$1 ').trim()
                      if (value.length <= 19) {
                        handleInputChange('cardNumber', value)
                      }
                    }}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 font-mono"
                  />
                </div>
              </div>

              {/* Date Input */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Date</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Calendar size={20} className="text-gray-400" />
                  </div>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleInputChange('date', e.target.value)}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Textarea */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Textarea</h2>
            <div className="space-y-4">
              
              {/* Standard Textarea */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Message</label>
                <textarea
                  placeholder="Enter your message here..."
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-vertical"
                />
                <div className="text-sm text-gray-500 text-right">
                  {formData.message.length}/500 characters
                </div>
              </div>

              {/* Auto-resize Textarea */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Auto-resize Textarea</label>
                <textarea
                  placeholder="This textarea will grow as you type..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none min-h-[80px]"
                  style={{ height: 'auto' }}
                  onInput={(e) => {
                    const target = e.target as HTMLTextAreaElement
                    target.style.height = 'auto'
                    target.style.height = target.scrollHeight + 'px'
                  }}
                />
              </div>
            </div>
          </div>

          {/* Input States */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Input States</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* Normal */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Normal</label>
                <input
                  type="text"
                  placeholder="Normal state"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                />
              </div>

              {/* Focused */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Focused</label>
                <input
                  type="text"
                  placeholder="Focused state"
                  className="w-full px-3 py-2 border border-blue-500 rounded-lg outline-none ring-2 ring-blue-500 transition-all duration-200"
                  autoFocus
                />
              </div>

              {/* Error */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Error</label>
                <input
                  type="text"
                  placeholder="Error state"
                  className="w-full px-3 py-2 border border-red-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-200"
                />
                <p className="text-sm text-red-600">This field is required</p>
              </div>

              {/* Disabled */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-400">Disabled</label>
                <input
                  type="text"
                  placeholder="Disabled state"
                  disabled
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-100 text-gray-400 cursor-not-allowed"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}