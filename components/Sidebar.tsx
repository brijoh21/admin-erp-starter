'use client'

import { 
  LayoutDashboard, 
  ShoppingBag,
  Users,
  Categories,
  Settings,
  FileText,
  Store,
  BarChart2,
  Globe,
  Menu,
  LogOut
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession, signOut } from 'next-auth/react'
import { useState } from 'react'

const Sidebar = () => {
  const pathname = usePathname()
  const [isCollapsed, setIsCollapsed] = useState(false)

  const menuGroups = [
    {
      items: [
        { name: 'Categories', href: '/admin/categories', icon: Categories },
        { name: 'Customers', href: '/admin/customers', icon: Users },
        { name: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
        { name: 'Integrations', href: '/admin/integrations', icon: Globe },
        { name: 'Login', href: '/admin/login', icon: Menu },
        { name: 'Menu', href: '/admin/menu', icon: Menu },
        { name: 'Orders', href: '/admin/orders', icon: ShoppingBag },
        { name: 'Outlets', href: '/admin/outlets', icon: Store },
        { name: 'Sales Report', href: '/admin/salesreport', icon: BarChart2 },
        { name: 'Settings', href: '/admin/settings', icon: Settings },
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
          <Menu className="h-4 w-4 text-gray-600" /> : 
          <Menu className="h-4 w-4 text-gray-600" />
        }
      </button>

      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <span className={`${isCollapsed ? 'hidden' : 'block'} text-lg font-semibold`}>
              CI Admin
            </span>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1">
            {menuGroups[0].items.map((item) => (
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