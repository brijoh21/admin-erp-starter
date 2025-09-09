'use client'

import { useState, useEffect, useRef } from 'react'
import { Settings, LogOut, ChevronDown, Bell, User, Shield, HelpCircle, Globe, X, Clock, Crown } from 'lucide-react'
import Link from 'next/link'
import { Avatar } from '../common/Table'
import { useRouter } from 'next/navigation'
import { toast } from 'react-hot-toast'
import { useAuth } from '@/components/Providers'

interface LanguageOption {
  code: string
  name: string
  flag: string
}

const languages: LanguageOption[] = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'fr', name: 'French', flag: '🇫🇷' },
]

interface DashboardHeaderProps {
  title: string
  subtitle?: string
}

export default function DashboardHeader({ title, subtitle }: DashboardHeaderProps) {
  const router = useRouter()
  const { user, userProfile, signOut } = useAuth()
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  
  const dropdownRef = useRef<HTMLDivElement>(null)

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
      // Call our Supabase signOut
      await signOut()
      // Show logout notification
      toast.custom(
        (t: any) => (
          <div
            className={`${
              t.visible ? 'animate-in fade-in slide-in-from-top-2 zoom-in-95 duration-300' : 'animate-out fade-out slide-out-to-top-2 zoom-out-95 duration-200'
            } max-w-md w-full bg-blue-50 rounded-lg pointer-events-auto flex border border-blue-200 transform-gpu`}
          >
            <div className="flex-1 w-0 p-4">
              <div className="flex items-start">
                <div className="flex-shrink-0 pt-0.5">
                  <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center animate-bounce">
                    <LogOut className="h-6 w-6 text-blue-600 animate-pulse" />
                  </div>
                </div>
                <div className="ml-3 flex-1">
                  <p className="text-sm font-medium text-blue-900">
                    Logged Out Successfully
                  </p>
                  <p className="mt-1 text-sm text-blue-700">
                    Thank you for using Sales ERP Admin Portal. See you soon!
                  </p>
                </div>
              </div>
            </div>
            <div className="flex border-l border-blue-200">
              <button
                onClick={() => toast.dismiss(t.id)}
                className="w-full border border-transparent rounded-none rounded-r-lg p-4 flex items-center justify-center text-sm font-medium text-blue-600 hover:text-blue-500 focus:outline-none transform transition-transform hover:scale-110 active:scale-95"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
        ),
        {
          duration: 3000,
          position: 'top-center',
        }
      )

      // Redirect to admin login
      router.push('/admin/login')
    } catch (error) {
      console.error('DashboardHeader: Logout failed:', error)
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

      {/* Right side - Profile */}
      <div className="relative flex items-center gap-4">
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