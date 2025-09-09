'use client'

import { useState, useEffect, useRef } from 'react'
import { Settings, LogOut, ChevronDown, Bell, User, Shield, HelpCircle, Globe, X, Clock, Crown, Bot } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { Avatar } from '../common/Table'
import { useRouter } from 'next/navigation'
import { toast } from 'react-hot-toast'
import { useAuth } from '@/components/Providers'
import { useTranslationProgress } from '@/contexts/TranslationProgressContext'
import { useT, useTranslation } from '@/components/Providers'
import { useFont } from '@/contexts/FontContext'

interface LanguageOption {
  code: string
  name: string
  flag: string
}

const languages: LanguageOption[] = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
  { code: 'fr', name: 'French', flag: '🇫🇷' },
  { code: 'ru', name: 'Russian', flag: '🇷🇺' },
]

// Mock notifications data
const mockNotifications = [
  {
    id: 1,
    title: 'New Order Received',
    message: 'Order #1234 has been placed by John Doe',
    time: '2 minutes ago',
    isRead: false
  },
  {
    id: 2,
    title: 'Low Stock Alert',
    message: 'Product "iPhone 15" is running low on stock',
    time: '1 hour ago',
    isRead: false
  },
  {
    id: 3,
    title: 'Translation Complete',
    message: 'French translations have been completed successfully',
    time: '3 hours ago',
    isRead: true
  }
]

interface DashboardHeaderProps {
  title: string
  subtitle?: string
}

// Circular Progress Component
interface CircularProgressProps {
  progress: number
  size?: number
  strokeWidth?: number
  className?: string
}

function CircularProgress({ progress, size = 40, strokeWidth = 3, className = '' }: CircularProgressProps) {
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const offset = circumference - (progress / 100) * circumference

  return (
    <div className={`relative ${className}`} style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        className="transform -rotate-90"
      >
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="none"
          className="text-gray-200"
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="text-purple-500 transition-all duration-300 ease-in-out"
        />
      </svg>
      {/* Center content */}
      <div className="absolute inset-0 flex items-center justify-center">
        <Bot className="w-4 h-4 text-purple-500" />
      </div>
    </div>
  )
}

export default function DashboardHeader({ title, subtitle }: DashboardHeaderProps) {
  const router = useRouter()
  const { user, userProfile, signOut } = useAuth()
  const { progress } = useTranslationProgress()
  const t = useT()
  const { currentLanguage, setCurrentLanguage, languages: availableLanguages } = useTranslation()
  const { currentFont, setFont } = useFont()
  
  // State for dropdowns and notifications
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)
  const [isLanguageOpen, setIsLanguageOpen] = useState(false)
  const [isFontOpen, setIsFontOpen] = useState(false)
  const [notifications, setNotifications] = useState(mockNotifications)
  
  // Get current language info
  const currentLanguageInfo = availableLanguages.find(lang => lang.code === currentLanguage) || availableLanguages[0]
  
  
  // Helper function to get language flag
  const getLanguageFlag = (code: string): string => {
    const flagMap: Record<string, string> = {
      'en': '🇺🇸',
      'ar': '🇸🇦', 
      'fr': '🇫🇷',
      'ru': '🇷🇺',
      'es': '🇪🇸',
      'de': '🇩🇪',
      'it': '🇮🇹',
      'pt': '🇵🇹',
      'zh': '🇨🇳',
      'ja': '🇯🇵',
      'ko': '🇰🇷'
    }
    return flagMap[code] || '🌐'
  }
  
  // Refs for click outside detection
  const dropdownRef = useRef<HTMLDivElement>(null)
  const notificationsRef = useRef<HTMLDivElement>(null)
  const languageRef = useRef<HTMLDivElement>(null)
  const fontRef = useRef<HTMLDivElement>(null)
  

  // Click outside detection
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false)
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false)
      }
      if (languageRef.current && !languageRef.current.contains(event.target as Node)) {
        setIsLanguageOpen(false)
      }
      if (fontRef.current && !fontRef.current.contains(event.target as Node)) {
        setIsFontOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  // Notification functions
  const unreadCount = notifications.filter(n => !n.isRead).length
  
  const markAsRead = (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n))
  }
  
  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })))
  }

  // Use real auth data or fallback
  const currentUser = user || { 
    id: 'dummy-admin', 
    email: 'super@admin.com', 
    name: 'Super Admin', 
    role: 'super_admin' as const 
  }
  
  const currentUserProfile = userProfile || {
    id: currentUser.id,
    email: currentUser.email || 'super@admin.com',
    name: 'Super Admin',
    role: 'super_admin' as const,
    permissions: {},
    is_active: true
  }

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [])

  const handleLogout = async () => {
    try {
      await signOut()
      router.push('/admin/login')
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  // Get display name for admin users
  const getDisplayName = () => {
    if (currentUserProfile?.role === 'super_admin') {
      return currentUserProfile.name || 'Super Administrator'
    }
    if (currentUserProfile?.role === 'admin') {
      return currentUserProfile.name || 'Administrator'
    }
    return currentUserProfile?.name || currentUser?.email?.split('@')[0] || 'User'
  }

  // Get role display text
  const getRoleDisplay = () => {
    if (currentUserProfile?.role === 'super_admin') {
      return 'Super Administrator'
    }
    
    if (currentUserProfile?.role === 'admin') {
      return 'Administrator'
    }
    
    return 'User'
  }

  return (
    <div className="flex justify-between items-center py-6 px-8 bg-white border-b border-gray-100 sticky top-0 z-30">
      {/* Left side - Title */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        {subtitle && (
          <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>
        )}
      </div>

      {/* Right side - Notifications & Profile */}
      <div className="relative flex items-center gap-4">
        {/* Translation Progress */}
        {progress.isTranslating && (
          <div className="flex items-center gap-3 bg-purple-50 px-4 py-2 rounded-lg border border-purple-200">
            <CircularProgress progress={progress.progress} size={32} strokeWidth={2} />
            <div className="text-sm">
              <p className="font-medium text-purple-900">
                {t('header.translating_to', 'Translating to')} {progress.languageName}
              </p>
              <p className="text-purple-600">
                {progress.completedTranslations}/{progress.totalTranslations} ({progress.progress}%)
              </p>
            </div>
          </div>
        )}

        {/* Language Selector */}
        <div className="relative" ref={languageRef}>
          <button
            onClick={() => {
              setIsLanguageOpen(!isLanguageOpen)
              setIsNotificationsOpen(false)
              setIsDropdownOpen(false)
            }}
            className="p-3 text-emerald-500 hover:text-emerald-600 bg-emerald-50 hover:bg-emerald-100 rounded-full transition-all duration-200 
              transform hover:scale-105 active:scale-95"
            aria-label={t('header.language_selector', 'Select Language')}
          >
            <Globe size={20} className="transform transition-transform duration-200 hover:rotate-[12deg]" />
          </button>

          {/* Language Dropdown */}
          {isLanguageOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-100 z-50 overflow-hidden
              animate-in slide-in-from-top-2 duration-200">
              <div className="p-2">
                {availableLanguages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setCurrentLanguage(lang.code)
                      setIsLanguageOpen(false)
                      
                      // Show language change notification
                      toast.success(`Language changed to ${lang.native_name || lang.name}`, {
                        duration: 2000,
                        position: 'top-center',
                      })
                    }}
                    className={`w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md transition-colors ${
                      currentLanguage === lang.code
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <span>{getLanguageFlag(lang.code)}</span>
                    <span>{lang.native_name || lang.name}</span>
                    {lang.is_default && (
                      <span className="ml-auto text-xs text-emerald-600 font-medium">Default</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="relative" ref={notificationsRef}>
          <button 
            onClick={() => {
              setIsNotificationsOpen(!isNotificationsOpen)
              setIsDropdownOpen(false)
            }}
            className="p-3 text-blue-500 hover:text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-full transition-all duration-200 
              transform hover:scale-105 active:scale-95"
            aria-label={t('header.notifications', 'Notifications')}
          >
            <Bell size={20} className="transform transition-transform duration-200 hover:rotate-[12deg]" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-blue-500 to-blue-600 text-white text-xs font-medium 
                rounded-full flex items-center justify-center shadow-sm">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {isNotificationsOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-gray-100 z-50 overflow-hidden
              animate-in slide-in-from-top-2 duration-200">
              <div className="p-4 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-blue-100/50">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-gray-900">{t('header.notifications', 'Notifications')}</h3>
                  {unreadCount > 0 && (
                    <button 
                      onClick={markAllAsRead}
                      className="text-xs text-blue-600 font-medium hover:text-blue-700 transition-colors
                        hover:underline underline-offset-2"
                    >
                      {t('header.mark_all_read', 'Mark all as read')}
                    </button>
                  )}
                </div>
              </div>
              <div className="max-h-[380px] overflow-y-auto">
                {notifications.map((notification) => (
                  <div 
                    key={notification.id}
                    onClick={() => markAsRead(notification.id)}
                    className={`p-4 border-b border-gray-100 last:border-0 hover:bg-blue-50 cursor-pointer
                      transition-colors duration-200
                      ${notification.isRead ? 'bg-white' : 'bg-blue-50/30'}`}
                  >
                    <h4 className="text-sm font-medium text-gray-900 flex items-center gap-2">
                      {!notification.isRead && (
                        <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"/>
                      )}
                      {notification.title}
                    </h4>
                    <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                    <span className="text-xs text-gray-400 mt-2 block">{notification.time}</span>
                  </div>
                ))}
              </div>
              <div className="p-3 border-t border-gray-100 bg-gradient-to-r from-gray-50 to-gray-100/50">
                <Link 
                  href="/admin/notifications"
                  className="flex items-center justify-center gap-2 text-sm text-gray-600 hover:text-gray-900 
                    transition-colors group"
                >
                  {t('header.view_all_notifications', 'View all notifications')}
                  <ChevronDown size={16} className="group-hover:translate-x-0.5 transition-transform duration-200" />
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Font Switcher */}
        <div className="relative" ref={fontRef}>
          <button
            onClick={() => {
              setIsFontOpen(!isFontOpen)
              setIsLanguageOpen(false)
              setIsNotificationsOpen(false)
              setIsDropdownOpen(false)
            }}
            className="p-3 text-purple-500 hover:text-purple-600 bg-purple-50 hover:bg-purple-100 rounded-full transition-all duration-200 
              transform hover:scale-105 active:scale-95"
            aria-label="Select Font"
          >
            <div className="w-5 h-5 flex items-center justify-center">
              <span className="text-base font-bold">A</span>
            </div>
          </button>

          {/* Font Dropdown */}
          {isFontOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-100 z-50 overflow-hidden
              animate-in slide-in-from-top-2 duration-200">
              <div className="p-2 max-h-80 overflow-y-auto">
                <button
                  onClick={() => {
                    setFont('red-hat')
                    setIsFontOpen(false)
                  }}
                  className={`w-full text-left px-3 py-3 rounded-md transition-colors ${
                    currentFont === 'red-hat'
                      ? 'bg-gray-50 text-gray-900'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <div className="font-red-hat font-medium text-sm">Red Hat Display</div>
                  <div className="font-red-hat text-xs text-gray-500 mt-1">The quick brown fox jumps</div>
                </button>
                <button
                  onClick={() => {
                    setFont('outfit')
                    setIsFontOpen(false)
                  }}
                  className={`w-full text-left px-3 py-3 rounded-md transition-colors ${
                    currentFont === 'outfit'
                      ? 'bg-gray-50 text-gray-900'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <div className="font-outfit font-medium text-sm">Outfit</div>
                  <div className="font-outfit text-xs text-gray-500 mt-1">The quick brown fox jumps</div>
                </button>
                <button
                  onClick={() => {
                    setFont('author')
                    setIsFontOpen(false)
                  }}
                  className={`w-full text-left px-3 py-3 rounded-md transition-colors ${
                    currentFont === 'author'
                      ? 'bg-gray-50 text-gray-900'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <div className="font-author font-medium text-sm">Author</div>
                  <div className="font-author text-xs text-gray-500 mt-1">The quick brown fox jumps</div>
                </button>
                <button
                  onClick={() => {
                    setFont('work-sans')
                    setIsFontOpen(false)
                  }}
                  className={`w-full text-left px-3 py-3 rounded-md transition-colors ${
                    currentFont === 'work-sans'
                      ? 'bg-gray-50 text-gray-900'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <div className="font-work-sans font-medium text-sm">Work Sans</div>
                  <div className="font-work-sans text-xs text-gray-500 mt-1">The quick brown fox jumps</div>
                </button>
                <button
                  onClick={() => {
                    setFont('roundo')
                    setIsFontOpen(false)
                  }}
                  className={`w-full text-left px-3 py-3 rounded-md transition-colors ${
                    currentFont === 'roundo'
                      ? 'bg-gray-50 text-gray-900'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <div className="font-roundo font-medium text-sm">Roundo</div>
                  <div className="font-roundo text-xs text-gray-500 mt-1">The quick brown fox jumps</div>
                </button>
                <button
                  onClick={() => {
                    setFont('khand')
                    setIsFontOpen(false)
                  }}
                  className={`w-full text-left px-3 py-3 rounded-md transition-colors ${
                    currentFont === 'khand'
                      ? 'bg-gray-50 text-gray-900'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <div className="font-khand font-medium text-sm">Khand</div>
                  <div className="font-khand text-xs text-gray-500 mt-1">The quick brown fox jumps</div>
                </button>
                <button
                  onClick={() => {
                    setFont('jetbrains-mono')
                    setIsFontOpen(false)
                  }}
                  className={`w-full text-left px-3 py-3 rounded-md transition-colors ${
                    currentFont === 'jetbrains-mono'
                      ? 'bg-gray-50 text-gray-900'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <div className="font-jetbrains-mono font-medium text-sm">JetBrains Mono</div>
                  <div className="font-jetbrains-mono text-xs text-gray-500 mt-1">The quick brown fox jumps</div>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Separator */}
        <div className="h-8 w-0.5 bg-gray-200 rounded-full" />
        
        {/* Completed Translation Notification */}
        {!progress.isTranslating && progress.progress === 100 && progress.completedTranslations > 0 && (
          <div className="flex items-center gap-3 bg-green-50 px-4 py-2 rounded-lg border border-green-200 animate-pulse">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="text-sm">
              <p className="font-medium text-green-900">Translation Complete!</p>
              <p className="text-green-600">{progress.languageName} translations ready</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {progress.error && (
          <div className="flex items-center gap-3 bg-red-50 px-4 py-2 rounded-lg border border-red-200">
            <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
              <X className="w-4 h-4 text-white" />
            </div>
            <div className="text-sm">
              <p className="font-medium text-red-900">Translation Error</p>
              <p className="text-red-600 truncate max-w-48" title={progress.error}>
                {progress.error}
              </p>
            </div>
          </div>
        )}

        {/* Profile Section */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-3 pl-3 pr-2 py-1.5 hover:bg-gray-50 rounded-full transition-all duration-200
              bg-gray-50/80 hover:bg-gray-100/80"
          >
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full bg-white p-0.5 shadow-sm">
                <div className="relative w-full h-full rounded-full overflow-hidden ring-2 ring-white">
                  <div className="w-full h-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-sm font-medium text-gray-700">
                  {getDisplayName()}
                </p>
                <p className="text-xs text-gray-500">
                  {getRoleDisplay()}
                </p>
              </div>
            </div>
            <ChevronDown 
              size={16} 
              className={`text-gray-500 transition-transform duration-300 ${
                isDropdownOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {/* Profile Dropdown */}
          {isDropdownOpen && (
            <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-100 z-50 overflow-hidden
              animate-in slide-in-from-top-2 duration-200">
              
              {/* User Info Header */}
              <div className="p-3 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-gray-900">
                    {getDisplayName()}
                  </p>
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                    Admin
                  </span>
                </div>
                <p className="text-xs text-gray-500">{currentUser?.email || currentUserProfile?.email}</p>
              </div>

              {/* Menu Items */}
              <div className="py-1">
                {/* Logout */}
                <div className="border-t border-gray-100 mt-1 pt-1">
                  <button 
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors w-full text-left"
                  >
                    <LogOut size={16} />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      
    </div>
  )
}