'use client'

import { History, Filter, Download } from 'lucide-react'

export default function HistoryPage() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Activity History</h1>
        <p className="text-gray-500 mt-2">Track all system activities and changes</p>
      </div>

      {/* Controls */}
      <div className="flex gap-4 mb-6">
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Search activities..."
            className="w-full pl-4 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button className="px-4 py-2 border border-gray-200 rounded-lg flex items-center gap-2 hover:bg-gray-50 transition-colors">
          <Filter size={20} />
          Filter
        </button>
        <button className="px-4 py-2 border border-gray-200 rounded-lg flex items-center gap-2 hover:bg-gray-50 transition-colors">
          <Download size={20} />
          Export
        </button>
      </div>

      {/* Activity List */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="p-6 text-center text-gray-500">
          <History className="h-12 w-12 mx-auto text-gray-400 mb-4" />
          <p>No activities to display</p>
        </div>
      </div>
    </div>
  )
} 