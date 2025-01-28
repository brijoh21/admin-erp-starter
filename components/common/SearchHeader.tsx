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
    <div className="bg-gray-100/80 rounded-md p-4 mb-6">
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-initial w-full sm:w-auto group">
            <Search 
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-hover:text-gray-500 transition-colors duration-200" 
              size={20} 
            />
            <input
              type="text"
              placeholder={searchPlaceholder}
              onChange={(e) => onSearch?.(e.target.value)}
              className="h-10 w-full sm:w-[360px] pl-11 pr-4 bg-white rounded-md 
                border border-gray-300
                focus:outline-none focus:ring-1 focus:ring-blue-100 focus:border-blue-400
                hover:border-gray-400 transition-all duration-200 text-gray-700 placeholder-gray-400"
            />
          </div>
          <button 
            onClick={onFilter}
            className="h-10 px-4 bg-[#2c2c2c] rounded-md flex items-center gap-2 
              text-white
              hover:bg-[#3a3a3a] active:bg-[#1f1f1f]
              transition-all duration-200 w-full sm:w-auto justify-center
              transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <Filter size={18} className="text-white" />
            <span className="text-sm font-medium">Filters</span>
          </button>
        </div>
        {addButton && (
          <button
            onClick={addButton.onClick}
            className="group h-10 px-5 bg-blue-600 text-white rounded-md flex items-center gap-2 
              hover:bg-blue-700 active:bg-blue-800
              transition-all duration-300 sm:w-auto w-full justify-center
              transform hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/20
              active:scale-[0.98] active:shadow-md
              relative overflow-hidden
              before:absolute before:inset-0 before:bg-blue-400/20 
              before:translate-x-[-100%] hover:before:translate-x-[100%]
              before:transition-transform before:duration-700
              before:pointer-events-none"
          >
            <Plus size={18} className="transition-transform duration-300 group-hover:rotate-180" />
            <span className="text-sm font-medium relative z-10">{addButton.label}</span>
          </button>
        )}
      </div>
    </div>
  )
} 