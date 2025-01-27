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
  LogOut
} from 'lucide-react'
import { useSidebar } from '@/contexts/SidebarContext'

interface MenuItem {
  name: string
  path: string
  icon: any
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
          icon: LayoutDashboard
        },
        {
          name: 'All Invoices',
          path: '/admin/invoices',
          icon: FileText
        }
      ]
    },
    {
      title: 'RECORDS',
      items: [
        {
          name: 'Departments',
          path: '/admin/departments',
          icon: Building2
        },
        {
          name: 'Folders',
          path: '/admin/folders',
          icon: Folders
        },
        {
          name: 'Vendors',
          path: '/admin/vendors',
          icon: Store
        }
      ]
    },
    {
      title: 'MANAGEMENT',
      items: [
        {
          name: 'System Users',
          path: '/admin/users',
          icon: Users
        },
        {
          name: 'Roles & Permissions',
          path: '/admin/roles',
          icon: ShieldCheck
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
        <div className="p-4 pb-2 flex justify-between items-center border-b border-gray-100">
          <span className={`overflow-hidden transition-all ${isCollapsed ? "w-0" : "w-full"} font-bold text-xl text-blue-600`}>
            CI Files
          </span>
          <button
            onClick={toggleSidebar}
            className="p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
          >
            {isCollapsed ? 
              <ChevronLast size={22} className="text-blue-600" /> : 
              <ChevronFirst size={22} className="text-blue-600" />
            }
          </button>
        </div>

        {/* Menu Sections */}
        <div className="flex-1 px-3 py-4 space-y-6 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-200 scrollbar-track-transparent">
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
                      flex items-center gap-2 px-3 py-2 rounded-lg
                      ${isActive 
                        ? 'bg-blue-50 text-blue-600 font-medium' 
                        : 'text-gray-600 hover:bg-gray-50'
                      }
                      transition-colors duration-200
                      relative
                      group
                      ${isCollapsed ? 'justify-center' : ''}
                    `}
                  >
                    <Icon 
                      size={22}
                      className={`
                        ${isActive ? 'text-blue-600' : ''}
                        transition-all duration-200
                      `} 
                    />
                    <span className={`
                      ${isCollapsed ? 'hidden' : 'block'}
                      transition-all duration-200
                      whitespace-nowrap
                    `}>
                      {item.name}
                    </span>
                    
                    {/* Tooltip for collapsed state */}
                    {isCollapsed && (
                      <div className="
                        absolute left-full rounded-md px-2 py-1 ml-6
                        bg-gray-900 text-white text-sm
                        invisible opacity-0 -translate-x-3
                        group-hover:visible group-hover:opacity-100 group-hover:translate-x-0
                        transition-all duration-200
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

        {/* Logout Button */}
        <div className="border-t border-gray-200 p-3">
          <button 
            onClick={() => {/* Add logout logic here */}}
            className={`
              w-full flex items-center gap-3 px-3 py-2 
              text-gray-600 hover:bg-gray-50 rounded-lg transition-colors
              ${isCollapsed ? 'justify-center' : ''}
            `}
          >
            <LogOut size={22} />
            <span className={isCollapsed ? 'hidden' : 'block'}>Logout</span>
          </button>
        </div>
      </nav>
    </aside>
  )
}