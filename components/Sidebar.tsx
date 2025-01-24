'use client'

import { 
  LayoutDashboard, 
  FileText, 
  Users, 
  Receipt, 
  CreditCard,
  Settings, 
  LogOut,
  ChevronLeft,
  ChevronRight,
  PieChart,
  Upload,
  Share2
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession, signOut } from 'next-auth/react'
import Image from 'next/image'
import { useState } from 'react'

const Sidebar = () => {
  const pathname = usePathname()
  const [isCollapsed, setIsCollapsed] = useState(false)

  const menuGroups = [
    {
      title: "MAIN",
      items: [
        { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
        { name: 'Invoices', href: '/dashboard/invoices', icon: Receipt },
        { name: 'Transactions', href: '/dashboard/transactions', icon: CreditCard },
        { name: 'Clients', href: '/dashboard/clients', icon: Users },
      ]
    },
    {
      title: "DOCUMENTS",
      items: [
        { name: 'Upload Invoices', href: '/dashboard/upload', icon: Upload },
        { name: 'Share Documents', href: '/dashboard/share', icon: Share2 },
      ]
    },
    {
      title: "REPORTS",
      items: [
        { name: 'Financial Reports', href: '/dashboard/financial', icon: PieChart },
        { name: 'Sales Analysis', href: '/dashboard/sales', icon: FileText },
      ]
    },
    {
      title: "SETTINGS",
      items: [
        { name: 'System Settings', href: '/dashboard/settings', icon: Settings },
        { name: 'User Management', href: '/dashboard/users', icon: Users },
      ]
    }
  ]

  return (
    <div className={`${isCollapsed ? 'w-20' : 'w-64'} transition-all duration-300 ease-in-out relative min-h-screen bg-white border-r border-gray-200`}>
      {/* Collapse Toggle Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-8 bg-white border border-gray-200 rounded-full p-1.5 z-50"
      >
        {isCollapsed ? 
          <ChevronRight className="h-4 w-4 text-gray-600" /> : 
          <ChevronLeft className="h-4 w-4 text-gray-600" />
        }
      </button>

      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Image 
              src="/ci-logo.png" 
              alt="CI Logo" 
              width={32} 
              height={32}
            />
            {!isCollapsed && <span className="text-lg font-semibold">CI Admin</span>}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto py-4">
          {menuGroups.map((group, idx) => (
            <div key={idx} className="mb-6">
              {!isCollapsed && (
                <div className="px-4 mb-2">
                  <span className="text-xs font-medium text-gray-500">{group.title}</span>
                </div>
              )}
              <nav className="space-y-1">
                {group.items.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-start'} gap-3 px-4 py-2 text-sm ${
                      pathname === item.href
                        ? 'text-blue-600 bg-blue-50'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                    title={isCollapsed ? item.name : ''}
                  >
                    <item.icon className="h-5 w-5" />
                    {!isCollapsed && <span>{item.name}</span>}
                  </Link>
                ))}
              </nav>
            </div>
          ))}
        </div>

        {/* Footer with Logout */}
        <div className="border-t border-gray-200 p-4">
          <button
            onClick={() => signOut()}
            className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-start'} gap-3 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg`}
            title={isCollapsed ? 'Logout' : ''}
          >
            <LogOut className="h-5 w-5" />
            {!isCollapsed && <span>Logout</span>}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Sidebar 