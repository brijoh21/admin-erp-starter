'use client'

import { useState, useEffect, useRef } from 'react'
import { Settings, LogOut, ChevronDown, Bell, User, Shield, HelpCircle, Globe, X } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { useNotifications } from '@/contexts/NotificationsContext'
import { signOut, useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-hot-toast'

interface LanguageOption {
  code: string
  name: string
  flag: string
}

const languages: LanguageOption[] = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'ru', name: 'Russian', flag: '🇷🇺' },
  { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
  { code: 'es', name: 'Spanish', flag: '🇪🇸' },
  { code: 'fr', name: 'French', flag: '🇫🇷' },
]

interface DashboardHeaderProps {
  title: string
  subtitle?: string
}

export default function DashboardHeader({ title, subtitle }: DashboardHeaderProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)
  const [isLanguageOpen, setIsLanguageOpen] = useState(false)
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0])
  const dropdownRef = useRef<HTMLDivElement>(null)
  const notificationsRef = useRef<HTMLDivElement>(null)
  const languageRef = useRef<HTMLDivElement>(null)
  
  const { data: session } = useSession()
  const router = useRouter()
  
  // Mock notification state
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'New User Registered', message: 'A new user has joined the platform', time: '5 minutes ago', isRead: false },
    { id: 2, title: 'System Update', message: 'Dashboard components have been updated', time: '1 hour ago', isRead: true },
    { id: 3, title: 'Analytics Report', message: 'Monthly analytics report is ready', time: '2 hours ago', isRead: false }
  ])
  const unreadCount = notifications.filter(n => !n.isRead).length
  
  const markAsRead = (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n))
  }
  
  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })))
  }

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current && 
        !dropdownRef.current.contains(event.target as Node) &&
        notificationsRef.current && 
        !notificationsRef.current.contains(event.target as Node) &&
        languageRef.current &&
        !languageRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false)
        setIsNotificationsOpen(false)
        setIsLanguageOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = async () => {
    try {
      await signOut({ 
        redirect: false 
      })
      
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
                    Thank you for using Admin Dashboard Startup. See you soon!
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

      router.push('/login')
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  return (
    <div className="flex justify-between items-center py-6 px-8 bg-white border-b border-gray-100">
      {/* Left side - Title */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
        {subtitle && (
          <p className="text-sm text-gray-500 mt-0.5">{subtitle}</p>
        )}
      </div>

      {/* Right side - Notifications & Profile */}
      <div className="relative flex items-center gap-4">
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
            aria-label="Select Language"
          >
            <Globe size={20} className="transform transition-transform duration-200 hover:rotate-[12deg]" />
          </button>

          {/* Language Dropdown */}
          {isLanguageOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-100 z-50 overflow-hidden
              animate-in slide-in-from-top-2 duration-200">
              <div className="p-2">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setSelectedLanguage(lang)
                      setIsLanguageOpen(false)
                    }}
                    className={`w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md transition-colors ${
                      selectedLanguage.code === lang.code
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <span>{lang.flag}</span>
                    <span>{lang.name}</span>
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
            aria-label="Notifications"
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
                  <h3 className="text-sm font-semibold text-gray-900">Notifications</h3>
                  {unreadCount > 0 && (
                    <button 
                      onClick={markAllAsRead}
                      className="text-xs text-blue-600 font-medium hover:text-blue-700 transition-colors
                        hover:underline underline-offset-2"
                    >
                      Mark all as read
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
                  View all notifications
                  <ChevronDown size={16} className="group-hover:translate-x-0.5 transition-transform duration-200" />
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Separator */}
        <div className="h-8 w-0.5 bg-gray-200 rounded-full" />

        {/* Profile Section */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => {
              setIsDropdownOpen(!isDropdownOpen)
              setIsNotificationsOpen(false)
            }}
            className="flex items-center gap-3 pl-3 pr-2 py-1.5 hover:bg-gray-50 rounded-full transition-all duration-200
              bg-gray-50/80 hover:bg-gray-100/80"
          >
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full bg-white p-0.5 shadow-sm">
                <div className="relative w-full h-full rounded-full overflow-hidden ring-2 ring-white">
                  <Image
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
                    alt="User profile"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-sm font-medium text-gray-700">{session?.user?.name || 'Admin User'}</p>
                <p className="text-xs text-gray-500">{(session?.user as any)?.role || 'Administrator'}</p>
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
            <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-100 z-50 overflow-hidden
              animate-in slide-in-from-top-2 duration-200">
              <div className="p-4 border-b border-gray-100">
                <p className="text-sm font-medium text-gray-900">{session?.user?.name || 'Admin User'}</p>
                <p className="text-xs text-gray-500">{session?.user?.email || 'admin@startup.com'}</p>
              </div>
              <div className="p-2">
                <Link 
                  href="/admin/profile" 
                  className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md transition-colors"
                >
                  <User size={16} className="text-gray-400" />
                  <span>My Profile</span>
                </Link>
                <Link 
                  href="/admin/settings" 
                  className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md transition-colors"
                >
                  <Settings size={16} className="text-gray-400" />
                  <span>Settings</span>
                </Link>
                <Link 
                  href="/admin/roles" 
                  className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md transition-colors"
                >
                  <Shield size={16} className="text-gray-400" />
                  <span>Roles & Permissions</span>
                </Link>
                <Link 
                  href="/admin/help" 
                  className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-md transition-colors"
                >
                  <HelpCircle size={16} className="text-gray-400" />
                  <span>Help & Support</span>
                </Link>
              </div>
              <div className="p-2 border-t border-gray-100">
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md transition-colors w-full"
                >
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
} 