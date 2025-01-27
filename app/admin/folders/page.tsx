'use client'

import { useState } from 'react'
import { Folder, Users, MoreVertical, Check, X } from 'lucide-react'
import { toast } from 'react-hot-toast'
import SearchHeader from '@/components/common/SearchHeader'
import BaseSidebar from '@/components/admin/shared/BaseSidebar'
import FolderForm from '@/components/admin/folders/FolderForm'

interface Folder {
  id: string
  name: string
  description: string
  department: string
  totalFiles: number
  status: 'active' | 'inactive'
}

export default function FoldersPage() {
  const [folders, setFolders] = useState<Folder[]>([
    {
      id: '1',
      name: 'Invoices 2024',
      description: 'All invoices for the year 2024',
      department: 'Finance',
      totalFiles: 45,
      status: 'active'
    },
    {
      id: '2',
      name: 'Marketing Materials',
      description: 'Marketing assets and documents',
      department: 'Marketing',
      totalFiles: 32,
      status: 'active'
    },
    {
      id: '3',
      name: 'HR Documents',
      description: 'Employee records and policies',
      department: 'HR',
      totalFiles: 28,
      status: 'inactive'
    }
  ])

  const [isOpen, setIsOpen] = useState(false)
  const [selectedFolder, setSelectedFolder] = useState<Folder | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const handleSubmit = async (data: any) => {
    try {
      // Add your API call here
      console.log('Submitting:', data)
      toast.success(selectedFolder ? 'Folder updated successfully' : 'Folder created successfully')
      setIsOpen(false)
      setSelectedFolder(null)
    } catch (error) {
      console.error('Error:', error)
      toast.error('Failed to save folder')
    }
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Folders</h1>
          <p className="text-gray-500">Manage your organization's document folders</p>
        </div>
      </div>

      <SearchHeader
        searchPlaceholder="Search folders..."
        onSearch={setSearchQuery}
        onFilter={() => {}}
        addButton={{
          label: "Create Folder",
          onClick: () => setIsOpen(true)
        }}
      />

      {/* Folders Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Folder</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Files</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {folders.map((folder) => (
              <tr key={folder.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <Folder size={20} className="text-gray-400 mr-2" />
                    <div>
                      <div className="text-sm font-medium text-gray-900">{folder.name}</div>
                      <div className="text-sm text-gray-500">{folder.description}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <Users size={16} className="text-gray-400 mr-2" />
                    <span className="text-sm text-gray-900">{folder.department}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {folder.totalFiles} Files
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {folder.status === 'active' ? (
                    <div className="inline-flex items-center gap-1.5 bg-green-50 px-2.5 py-1.5 rounded">
                      <Check className="w-3.5 h-3.5 text-green-600" />
                      <span className="text-green-700 text-xs font-medium">
                        Active
                      </span>
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-1.5 bg-red-50 px-2.5 py-1.5 rounded">
                      <X className="w-3.5 h-3.5 text-red-600" />
                      <span className="text-red-700 text-xs font-medium">
                        Inactive
                      </span>
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button 
                    onClick={() => {
                      setSelectedFolder(folder)
                      setIsOpen(true)
                    }}
                    className="text-gray-400 hover:text-gray-500"
                  >
                    <MoreVertical size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <BaseSidebar
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false)
          setSelectedFolder(null)
        }}
        title={selectedFolder ? 'Edit Folder' : 'Create Folder'}
        subtitle={selectedFolder 
          ? 'Update the folder information below' 
          : 'Fill in the information below to create a new folder'
        }
        onSubmit={handleSubmit}
        submitLabel={selectedFolder ? 'Save Changes' : 'Create Folder'}
      >
        <FolderForm
          initialData={selectedFolder ? {
            name: selectedFolder.name,
            description: selectedFolder.description,
            department: selectedFolder.department,
            status: selectedFolder.status
          } : undefined}
          onSubmit={handleSubmit}
        />
      </BaseSidebar>
    </div>
  )
} 