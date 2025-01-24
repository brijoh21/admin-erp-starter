'use client'

import { useState } from 'react'
import { useSidebar } from '@/contexts/SidebarContext'
import { Search, Plus, Filter } from 'lucide-react'
import { Button } from '@/components/common/button'
import Link from 'next/link'

export default function IntegrationsPage() {
  const { isCollapsed } = useSidebar()
  const [searchQuery, setSearchQuery] = useState('')

  const integrations = [
    {
      name: 'Talabat',
      description: 'Integrate with Talabat food delivery platform',
      status: 'Not Connected',
      href: '/admin/settings/integrations/talabat'
    },
    {
      name: 'Deliveroo',
      description: 'Integrate with Deliveroo food delivery service',
      status: 'Not Connected',
      href: '/admin/settings/integrations/deliveroo'
    },
    {
      name: 'Careem',
      description: 'Integrate with Careem delivery platform',
      status: 'Not Connected',
      href: '/admin/settings/integrations/careem'
    },
    {
      name: 'Noon',
      description: 'Integrate with Noon food delivery',
      status: 'Not Connected',
      href: '/admin/settings/integrations/noon'
    }
  ]

  return (
    <div className={`
      min-h-screen bg-gray-50
      transition-all duration-300
      ${isCollapsed ? 'ml-[80px]' : 'ml-[280px]'}
    `}>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Integrations</h1>
            <p className="text-gray-500">Manage your delivery platform integrations</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:flex-initial">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search integrations..."
                  className="h-10 pl-10 pr-4 border rounded-lg w-full"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button variant="outline" size="icon" className="h-10 w-10">
                <Filter className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Integrations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {integrations.map((integration) => (
            <Link 
              key={integration.name}
              href={integration.href}
              className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow"
            >
              <h3 className="text-lg font-semibold text-gray-900">{integration.name}</h3>
              <p className="text-gray-500 mt-2">{integration.description}</p>
              <div className="mt-4">
                <span className="px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-800">
                  {integration.status}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
} 