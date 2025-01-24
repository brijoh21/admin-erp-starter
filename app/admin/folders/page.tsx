'use client'

import { useState } from 'react'
import { Folders, Search, Filter, Plus, MoreVertical, FileText } from 'lucide-react'

interface Folder {
  id: string
  name: string
  description: string
  totalFiles: number
  lastModified: string
  owner: string
  status: 'active' | 'archived'
}

export default function FoldersPage() {
  const [folders] = useState<Folder[]>([
    {
      id: '1',
      name: 'Finance 2024',
      description: 'Financial documents for 2024',
      totalFiles: 145,
      lastModified: '2024-01-20',
      owner: 'John Smith',
      status: 'active'
    },
    {
      id: '2',
      name: 'Vendor Invoices',
      description: 'All vendor related invoices',
      totalFiles: 89,
      lastModified: '2024-01-19',
      owner: 'Sarah Johnson',
      status: 'active'
    },
    {
      id: '3',
      name: 'Archive 2023',
      description: 'Archived documents from 2023',
      totalFiles: 234,
      lastModified: '2023-12-31',
      owner: 'Mike Wilson',
      status: 'archived'
    }
  ])

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Folders</h1>
          <p className="text-gray-500 mt-2">Organize and manage document folders</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition-colors">
          <Plus size={20} />
          Create Folder
        </button>
      </div>

      {/* Controls */}
      <div className="flex gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search folders..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button className="px-4 py-2 border border-gray-200 rounded-lg flex items-center gap-2 hover:bg-gray-50 transition-colors">
          <Filter size={20} />
          Filter
        </button>
      </div>

      {/* Folders Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {folders.map((folder) => (
          <div key={folder.id} className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex items-center">
                <Folders size={24} className="text-blue-600 mr-3" />
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{folder.name}</h3>
                  <p className="text-sm text-gray-500 mt-1">{folder.description}</p>
                </div>
              </div>
              <button className="text-gray-400 hover:text-gray-500">
                <MoreVertical size={20} />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <div className="flex items-center text-sm">
                <FileText size={16} className="text-gray-400 mr-2" />
                <span className="text-gray-600">{folder.totalFiles} files</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Last modified: {folder.lastModified}</span>
                <span className={`
                  px-2 py-1 text-xs font-medium rounded-full
                  ${folder.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}
                `}>
                  {folder.status.charAt(0).toUpperCase() + folder.status.slice(1)}
                </span>
              </div>
              <div className="text-sm text-gray-500">
                Owner: {folder.owner}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
} 