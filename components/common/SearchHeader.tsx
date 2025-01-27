'use client'

import { Search, Filter, Plus } from 'lucide-react'

interface SearchHeaderProps {
  searchPlaceholder?: string
  onSearch?: (query: string) => void
  onFilter?: () => void
  addButton?: {
    label: string
    onClick: () => void
  }
}

export default function SearchHeader({
  searchPlaceholder = 'Search...',
  onSearch,
  onFilter,
  addButton
}: SearchHeaderProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-initial">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder={searchPlaceholder}
              onChange={(e) => onSearch?.(e.target.value)}
              className="h-10 w-full sm:w-[320px] pl-10 pr-4 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors"
            />
          </div>
          <button 
            onClick={onFilter}
            className="h-10 px-4 bg-gray-50 border border-gray-200 rounded-lg flex items-center gap-2 hover:bg-gray-100 transition-colors"
          >
            <Filter size={18} className="text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Filter</span>
          </button>
        </div>
        {addButton && (
          <button
            onClick={addButton.onClick}
            className="h-10 px-4 bg-blue-600 text-white rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors sm:w-auto w-full justify-center"
          >
            <Plus size={18} />
            <span className="text-sm font-medium">{addButton.label}</span>
          </button>
        )}
      </div>
    </div>
  )
} 