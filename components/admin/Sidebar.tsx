'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  CaretLeft,
  CaretRight,
  MagnifyingGlass,
  House,
  Package,
  Storefront,
  ShoppingCart,
  Receipt,
  ChartBar,
  Gear,
  Archive,
  Calendar,
  CreditCard,
  GridFour,
  Sliders,
  Crown,
  Translate,
  Users,
  Shield
} from 'phosphor-react'
import { useSidebar } from '@/contexts/SidebarContext'
import { useT } from '@/components/Providers'

// Helper function for class names (simple version)
function cn(...classes: (string | undefined | false)[]): string {
  return classes.filter(Boolean).join(' ')
}





export default function Sidebar() {
  const pathname = usePathname()
  const { isCollapsed, toggleSidebar } = useSidebar()
  const t = useT()
  const [searchQuery, setSearchQuery] = useState('')

  const menuItems = [
    {
      title: 'DASHBOARD',
      items: [
        {
          name: t('nav.dashboard', 'Dashboard'),
          path: '/admin/dashboard',
          icon: House,
          iconColor: 'text-green-600',
          bgColor: 'bg-green-50',
          activeBg: 'bg-green-600'
        }
      ]
    },
    {
      title: 'INVENTORY MANAGEMENT',
      items: [
        {
          name: t('nav.products', 'Products'),
          path: '/admin/products',
          icon: Package,
          iconColor: 'text-blue-600',
          bgColor: 'bg-blue-50',
          activeBg: 'bg-blue-600'
        },
        {
          name: t('nav.categories', 'Categories'),
          path: '/admin/categories',
          icon: GridFour,
          iconColor: 'text-purple-600',
          bgColor: 'bg-purple-50',
          activeBg: 'bg-purple-600'
        },
        {
          name: t('nav.variants', 'Variants'),
          path: '/admin/variants',
          icon: Sliders,
          iconColor: 'text-indigo-600',
          bgColor: 'bg-indigo-50',
          activeBg: 'bg-indigo-600'
        },
        {
          name: t('nav.brands', 'Brands'),
          path: '/admin/brands',
          icon: Crown,
          iconColor: 'text-amber-600',
          bgColor: 'bg-amber-50',
          activeBg: 'bg-amber-600'
        },
        {
          name: t('nav.inventory', 'Inventory'),
          path: '/admin/inventory',
          icon: Archive,
          iconColor: 'text-green-600',
          bgColor: 'bg-green-50',
          activeBg: 'bg-green-600'
        }
      ]
    },
    {
      title: 'SALES & PURCHASE',
      items: [
        {
          name: t('nav.sales', 'POS Sales'),
          path: '/admin/pos',
          icon: Storefront,
          iconColor: 'text-purple-600',
          bgColor: 'bg-purple-50',
          activeBg: 'bg-purple-600'
        },
        {
          name: t('nav.purchases', 'Purchase Orders'),
          path: '/admin/purchases',
          icon: ShoppingCart,
          iconColor: 'text-orange-600',
          bgColor: 'bg-orange-50',
          activeBg: 'bg-orange-600'
        },
        {
          name: t('nav.invoices', 'Invoices'),
          path: '/admin/invoices',
          icon: Receipt,
          iconColor: 'text-indigo-600',
          bgColor: 'bg-indigo-50',
          activeBg: 'bg-indigo-600'
        }
      ]
    },
    {
      title: 'REPORTS & SETTINGS',
      items: [
        {
          name: t('nav.reports', 'Sales Reports'),
          path: '/admin/reports',
          icon: ChartBar,
          iconColor: 'text-amber-600',
          bgColor: 'bg-amber-50',
          activeBg: 'bg-amber-600'
        },
        {
          name: t('nav.settings', 'Settings'),
          path: '/admin/settings',
          icon: Gear,
          iconColor: 'text-gray-600',
          bgColor: 'bg-gray-50',
          activeBg: 'bg-gray-600'
        }
      ]
    },
    {
      title: 'SYSTEM MANAGEMENT',
      items: [
        {
          name: t('nav.users', 'Users'),
          path: '/admin/users',
          icon: Users,
          iconColor: 'text-blue-600',
          bgColor: 'bg-blue-50',
          activeBg: 'bg-blue-600'
        },
        {
          name: t('nav.roles', 'Roles'),
          path: '/admin/roles',
          icon: Shield,
          iconColor: 'text-indigo-600',
          bgColor: 'bg-indigo-50',
          activeBg: 'bg-indigo-600'
        },
        {
          name: t('nav.languages', 'Languages'),
          path: '/admin/languages',
          icon: Translate,
          iconColor: 'text-purple-600',
          bgColor: 'bg-purple-50',
          activeBg: 'bg-purple-600'
        }
      ]
    }
  ]

  return (
    <aside className={cn(
      "h-screen bg-white border-r border-gray-200 fixed top-0 left-0 z-40 transition-all duration-300 ease-in-out",
      isCollapsed ? 'w-[80px]' : 'w-[280px]'
    )}>
      <nav className="h-full flex flex-col">
        {/* Header */}
        <div className="p-3 flex justify-between items-center border-b border-gray-200">
          {!isCollapsed && (
            <div className="flex items-center gap-2">
              <div className="relative">
                <div className="h-7 w-7 bg-green-600 rounded-lg flex items-center justify-center">
                  <Storefront size={16} weight="bold" className="text-white" />
                </div>
                <div className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 bg-green-400 rounded-full border border-white animate-pulse" />
              </div>
              <div>
                <span className="text-base font-semibold text-gray-900">Sales ERP</span>
                <div className="text-[10px] text-gray-500 font-medium leading-none">Admin Dashboard</div>
              </div>
            </div>
          )}
          <button
            onClick={toggleSidebar}
            className={cn(
              "h-8 w-8 flex items-center justify-center rounded-lg transition-all duration-200",
              "bg-green-50 hover:bg-green-100 text-gray-600 hover:text-green-600",
              "transform hover:scale-110 active:scale-95",
              isCollapsed ? 'ml-auto' : ''
            )}
          >
            {isCollapsed ? (
              <CaretRight size={14} weight="bold" />
            ) : (
              <CaretLeft size={14} weight="bold" />
            )}
          </button>
        </div>

        {/* Search Bar */}
        {!isCollapsed && (
          <div className="px-3 py-2 border-b border-gray-100">
            <div className="relative">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                <MagnifyingGlass size={16} weight="regular" />
              </div>
              <input
                type="text"
                placeholder={t('sidebar.search_menus', 'Search menus...')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-9 pl-10 pr-3 bg-gray-50 border border-gray-200 rounded-lg 
                  focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-400
                  text-sm text-gray-700 placeholder-gray-400
                  transition-all duration-200"
              />
            </div>
          </div>
        )}

        {/* Menu Sections */}
        <div className="flex-1 px-2 py-3 space-y-4 overflow-y-auto">
          {menuItems.map((section, index) => {
            // Filter items based on search query
            const filteredItems = section.items.filter(item =>
              item.name.toLowerCase().includes(searchQuery.toLowerCase())
            )
            
            // Don't render section if no items match search
            if (searchQuery && filteredItems.length === 0) return null
            
            return (
              <div key={index} className="space-y-1">
                {!isCollapsed && (
                  <h2 className="text-[9px] font-semibold text-gray-400 uppercase tracking-wider px-2 mb-2 select-none">
                    {section.title}
                  </h2>
                )}
                {(searchQuery ? filteredItems : section.items).map((item, itemIndex) => {
                  const isActive = pathname === item.path
                  const Icon = item.icon
                
                return (
                  <Link
                    key={itemIndex}
                    href={item.path}
                    className={cn(
                      "flex items-center rounded-lg transition-all duration-200 relative group",
                      "hover:bg-green-50 active:scale-95",
                      isCollapsed ? 'justify-center p-2' : 'p-2'
                    )}
                  >
                    {/* Active green background */}
                    {isActive && (
                      <div className={cn(
                        "absolute inset-0 rounded-lg transition-all duration-300",
                        isCollapsed 
                          ? "bg-green-600 animate-pulse shadow-lg shadow-green-500/30"
                          : "bg-green-600 shadow-lg shadow-green-500/20"
                      )} />
                    )}
                    
                    {/* Icon container */}
                    <div className={cn(
                      "flex items-center justify-center rounded-md transition-all duration-200 relative z-10",
                      isCollapsed ? 'h-8 w-8' : 'h-8 w-8 mr-3',
                      isActive ? '' : 'bg-gray-100 group-hover:bg-transparent'
                    )}>
                      <Icon 
                        size={18}
                        weight={isActive ? "fill" : "regular"}
                        className={cn(
                          "transition-all duration-200 transform",
                          isActive 
                            ? 'text-white scale-110 drop-shadow-sm'
                            : 'text-gray-500 group-hover:text-green-600 group-hover:scale-110 group-hover:-rotate-3'
                        )}
                      />
                    </div>
                    
                    {/* Text label */}
                    {!isCollapsed && (
                      <div className="flex-1 flex items-center relative z-10">
                        <span className={cn(
                          "text-sm font-medium whitespace-nowrap transition-all duration-200 transform",
                          isActive 
                            ? 'text-white translate-x-1 font-semibold drop-shadow-sm'
                            : 'text-gray-700 group-hover:text-green-600 group-hover:translate-x-1'
                        )}>
                          {item.name}
                        </span>
                      </div>
                    )}
                    
                    {/* Active indicator line for expanded state */}
                    {isActive && !isCollapsed && (
                      <div className="w-1.5 h-8 bg-white/40 rounded-full transition-all duration-200 relative z-10 shadow-sm" />
                    )}
                    
                    {/* Tooltip for collapsed state */}
                    {isCollapsed && (
                      <div className={cn(
                        "absolute left-full rounded-md px-2 py-1 ml-2 z-50",
                        "bg-gray-800 text-white text-xs font-medium",
                        "invisible opacity-0 translate-x-1 scale-95",
                        "group-hover:visible group-hover:opacity-100 group-hover:translate-x-0 group-hover:scale-100",
                        "transition-all duration-150",
                        "whitespace-nowrap"
                      )}>
                        {item.name}
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 w-1.5 h-1.5 bg-gray-800 rotate-45" />
                      </div>
                    )}
                  </Link>
                )
              })}
            </div>
            )
          })}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-gray-200">
          {!isCollapsed ? (
            <div className="text-center">
              <div className="text-[10px] text-gray-500">© {new Date().getFullYear()} Sales ERP</div>
              <div className="text-[8px] text-gray-400">Admin Dashboard</div>
            </div>
          ) : (
            <div className="h-1.5 w-1.5 bg-green-400 rounded-full mx-auto animate-pulse" />
          )}
        </div>
      </nav>
    </aside>
  )
}