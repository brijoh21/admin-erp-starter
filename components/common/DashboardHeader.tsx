'use client'

import { useState } from 'react'
import { Settings, LogOut, ChevronDown } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

interface DashboardHeaderProps {
  title: string
  subtitle?: string
}

export default function DashboardHeader({ title, subtitle }: DashboardHeaderProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)

  return (
    <div className="flex justify-between items-center py-6 px-8 bg-white border-b border-gray-100">
      {/* Left side - Title */}
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-gray-900">{title}</h1>
        {subtitle && (
          <p className="text-sm text-gray-500">{subtitle}</p>
        )}
      </div>

      {/* Right side - User Profile & Settings */}
      <div className="relative flex items-center gap-2">
        {/* Settings Icon */}
        <button 
          className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-50 rounded-full transition-colors"
          aria-label="Settings"
        >
          <Settings size={20} />
        </button>

        {/* Profile Section */}
        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="flex items-center gap-3 pl-3 pr-2 py-1.5 hover:bg-gray-50 rounded-full transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="relative w-8 h-8 rounded-full overflow-hidden ring-2 ring-white">
              <Image
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                alt="User profile"
                fill
                className="object-cover"
              />
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-sm font-medium text-gray-700">John Smith</p>
              <p className="text-xs text-gray-500">Administrator</p>
            </div>
          </div>
          <ChevronDown 
            size={16} 
            className={`text-gray-500 transition-transform duration-200 ${
              isDropdownOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {/* Dropdown Menu */}
        {isDropdownOpen && (
          <div className="absolute right-0 top-full mt-2 w-48 py-1 bg-white rounded-lg shadow-lg border border-gray-100 z-50">
            <div className="px-4 py-2 border-b border-gray-100">
              <p className="text-sm font-medium text-gray-900">John Smith</p>
              <p className="text-xs text-gray-500">john.smith@example.com</p>
            </div>
            <div className="py-1">
              <Link 
                href="/admin/settings" 
                className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
              >
                <Settings size={16} />
                Settings
              </Link>
              <button 
                onClick={() => console.log('Logout clicked')}
                className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 w-full text-left"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
} 