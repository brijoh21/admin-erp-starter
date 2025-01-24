'use client'

import { useState } from 'react'
import { useSidebar } from '@/contexts/SidebarContext'
import { Search, Plus, Filter } from 'lucide-react'
import { Button } from '@/components/common/button'

export default function WebSettingsPage() {
  const { isCollapsed } = useSidebar()
  const [searchQuery, setSearchQuery] = useState('')
  const [showSidebar, setShowSidebar] = useState(false)

  return (
    <div className={`
      min-h-screen bg-gray-50
      transition-all duration-300
      ${isCollapsed ? 'ml-[80px]' : 'ml-[280px]'}
    `}>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Web Settings</h1>
            <p className="text-gray-500">Manage your website settings and configurations</p>
          </div>
        </div>

        {/* Search and Add Button */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:flex-initial">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search settings..."
                  className="h-10 pl-10 pr-4 border rounded-lg w-full"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button variant="outline" size="icon" className="h-10 w-10">
                <Filter className="w-4 h-4" />
              </Button>
            </div>
            <Button 
              className="h-10 bg-blue-600 hover:bg-blue-700"
              onClick={() => setShowSidebar(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add New Setting
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
 