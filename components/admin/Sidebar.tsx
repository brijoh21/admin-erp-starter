'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  ChevronFirst, 
  ChevronLast,
  LayoutDashboard,
  FileText,
  Building2,
  Folders,
  Store,
  Users,
  ShieldCheck,
  LogOut,
  File,
  Settings
} from 'lucide-react'
import { useSidebar } from '@/contexts/SidebarContext'

interface MenuItem {
  name: string
  path: string
  icon: any
  iconColor: string
  bgColor: string
  activeBg: string
}

interface MenuSection {
  title: string
  items: MenuItem[]
}

export default function Sidebar() {
  const pathname = usePathname()
  const { isCollapsed, toggleSidebar } = useSidebar()

  const menuItems = [
    {
      title: 'MAIN',
      items: [
        {
          name: 'Dashboard',
          path: '/admin/dashboard',
          icon: LayoutDashboard,
          iconColor: 'text-purple-600',
          bgColor: 'bg-purple-50',
          activeBg: 'bg-purple-600'
        },
        {
          name: 'All Invoices',
          path: '/admin/invoices',
          icon: FileText,
          iconColor: 'text-blue-600',
          bgColor: 'bg-blue-50',
          activeBg: 'bg-blue-600'
        }
      ]
    },
    {
      title: 'RECORDS',
      items: [
        {
          name: 'Departments',
          path: '/admin/departments',
          icon: Building2,
          iconColor: 'text-emerald-600',
          bgColor: 'bg-emerald-50',
          activeBg: 'bg-emerald-600'
        },
        {
          name: 'Folders',
          path: '/admin/folders',
          icon: Folders,
          iconColor: 'text-amber-600',
          bgColor: 'bg-amber-50',
          activeBg: 'bg-amber-600'
        },
        {
          name: 'Vendors',
          path: '/admin/vendors',
          icon: Store,
          iconColor: 'text-indigo-600',
          bgColor: 'bg-indigo-50',
          activeBg: 'bg-indigo-600'
        }
      ]
    },
    {
      title: 'MANAGEMENT',
      items: [
        {
          name: 'System Users',
          path: '/admin/users',
          icon: Users,
          iconColor: 'text-rose-600',
          bgColor: 'bg-rose-50',
          activeBg: 'bg-rose-600'
        },
        {
          name: 'Roles & Permissions',
          path: '/admin/roles',
          icon: ShieldCheck,
          iconColor: 'text-teal-600',
          bgColor: 'bg-teal-50',
          activeBg: 'bg-teal-600'
        },
        {
          name: 'Settings',
          path: '/admin/settings',
          icon: Settings,
          iconColor: 'text-teal-600',
          bgColor: 'bg-teal-50',
          activeBg: 'bg-teal-600'
        }
      ]
    }
  ]

  return (
    <aside className={`
      h-screen
      ${isCollapsed ? 'w-[80px]' : 'w-[280px]'}
      bg-white
      border-r
      border-gray-200
      fixed
      top-0
      left-0
      z-40
      transition-all
      duration-300
      shadow-sm
    `}>
      <nav className="h-full flex flex-col">
        {/* Header */}
        <div className="p-4 pb-2 flex justify-between items-center border-b border-gray-200">
          {!isCollapsed && (
            <div className="flex items-center gap-2">
              <File className="h-6 w-6 text-blue-600" />
              <span className="text-lg font-bold text-gray-900">CI Files</span>
            </div>
          )}
          <button
            onClick={toggleSidebar}
            className={`
              h-10 w-10 
              flex items-center justify-center 
              rounded-md
              bg-blue-50 
              text-blue-600
              transition-all duration-300
              hover:bg-blue-100
              ${isCollapsed ? 'ml-auto' : ''}
            `}
          >
            {isCollapsed ? <ChevronLast size={20} /> : <ChevronFirst size={20} />}
          </button>
        </div>

        {/* Menu Sections */}
        <div className="flex-1 px-3 py-6 space-y-6 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent">
          {menuItems.map((section, index) => (
            <div key={index} className="space-y-2">
              <h2 className={`text-xs font-semibold text-gray-400 uppercase px-2 ${isCollapsed ? 'hidden' : 'block'}`}>
                {section.title}
              </h2>
              {section.items.map((item, itemIndex) => {
                const isActive = pathname === item.path
                const Icon = item.icon
                
                return (
                  <Link
                    key={itemIndex}
                    href={item.path}
                    className={`
                      flex items-center rounded-md
                      transition-all duration-300
                      relative
                      group
                      overflow-hidden
                      ${isCollapsed ? 'justify-center' : ''}
                    `}
                  >
                    <div className={`
                      h-12 w-12 flex items-center justify-center
                      ${isActive ? 'bg-gradient-to-r from-blue-500 to-blue-600' : 'bg-gray-50'}
                      transition-all duration-300
                      transform
                      ${isActive ? 'scale-100' : 'group-hover:scale-95'}
                      ${isCollapsed && isActive ? 'rounded-lg' : ''}
                    `}>
                      <Icon 
                        size={20}
                        className={`
                          ${isActive ? 'text-white' : 'text-gray-500'}
                          transition-all duration-300
                          transform
                          ${isActive ? 'rotate-0' : 'group-hover:-rotate-12'}
                        `} 
                      />
                    </div>
                    <div className={`
                      flex-1 flex items-center
                      px-3 h-12
                      ${isCollapsed ? 'hidden' : 'block'}
                      ${isActive ? 'bg-blue-50' : 'hover:bg-gray-50'}
                      transition-all duration-300
                      transform origin-left
                      ${isActive ? 'translate-x-0' : 'group-hover:translate-x-1'}
                    `}>
                      <span className={`
                        whitespace-nowrap
                        ${isActive ? 'text-blue-600 font-medium' : 'text-gray-600'}
                        transition-all duration-300
                      `}>
                        {item.name}
                      </span>
                    </div>
                    
                    {/* Tooltip for collapsed state */}
                    {isCollapsed && (
                      <div className="
                        absolute left-full rounded-md px-2 py-1 ml-6
                        bg-gray-900 text-white text-sm
                        invisible opacity-0 -translate-x-3
                        group-hover:visible group-hover:opacity-100 group-hover:translate-x-0
                        transition-all duration-300
                        whitespace-nowrap
                        z-50
                      ">
                        {item.name}
                      </div>
                    )}
                  </Link>
                )
              })}
            </div>
          ))}
        </div>
      </nav>
    </aside>
  )
}