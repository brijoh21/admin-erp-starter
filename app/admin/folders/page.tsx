'use client'

import { useState } from 'react'
import { Folder, Users, MoreVertical, Check, X } from 'lucide-react'
import { toast } from 'react-hot-toast'
import SearchHeader from '@/components/common/SearchHeader'
import BaseSidebar from '@/components/admin/shared/BaseSidebar'
import FolderForm from '@/components/admin/folders/FolderForm'
import Table from '@/components/common/Table'
import DashboardHeader from '@/components/common/DashboardHeader'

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

  const columns = [
    {
      header: 'Folder',
      accessor: 'name' as const,
      cell: (folder: Folder) => (
        <div className="flex items-center">
          <div className="h-10 w-10 flex-shrink-0 rounded-lg bg-blue-50 flex items-center justify-center">
            <Folder className="h-5 w-5 text-blue-600" />
          </div>
          <div className="ml-3">
            <div className="text-sm font-medium text-gray-900">{folder.name}</div>
            <div className="text-sm text-gray-500">{folder.description}</div>
          </div>
        </div>
      )
    },
    {
      header: 'Department',
      accessor: 'department' as const,
      cell: (folder: Folder) => (
        <div className="flex items-center">
          <div className="h-8 w-8 rounded-lg bg-gray-50 flex items-center justify-center mr-2">
            <Users className="h-4 w-4 text-gray-500" />
          </div>
          <span className="text-sm text-gray-900">{folder.department}</span>
        </div>
      )
    },
    {
      header: 'Total Files',
      accessor: 'totalFiles' as const,
      cell: (folder: Folder) => (
        <span className="text-sm text-gray-900">{folder.totalFiles} Files</span>
      )
    },
    {
      header: 'Status',
      accessor: 'status' as const,
      cell: (folder: Folder) => (
        folder.status === 'active' ? (
          <div className="inline-flex items-center gap-1.5 bg-green-50 px-2.5 py-1.5 rounded">
            <Check className="w-3.5 h-3.5 text-green-600" />
            <span className="text-green-700 text-xs font-medium">Active</span>
          </div>
        ) : (
          <div className="inline-flex items-center gap-1.5 bg-red-50 px-2.5 py-1.5 rounded">
            <X className="w-3.5 h-3.5 text-red-600" />
            <span className="text-red-700 text-xs font-medium">Inactive</span>
          </div>
        )
      )
    },
    {
      header: 'Actions',
      accessor: 'actions' as const,
      cell: (folder: Folder) => (
        <button 
          onClick={() => {
            setSelectedFolder(folder)
            setIsOpen(true)
          }}
          className="text-gray-400 hover:text-gray-500 rounded-lg p-1 hover:bg-gray-100 transition-colors"
        >
          <MoreVertical className="w-5 h-5" />
        </button>
      )
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader 
        title="Folders" 
        subtitle="Manage your organization's folders"
      />
      
      <div className="p-8">
        <SearchHeader
          searchPlaceholder="Search folders..."
          onSearch={setSearchQuery}
          onFilter={() => {}}
          addButton={{
            label: "Add Folder",
            onClick: () => setIsOpen(true)
          }}
        />

        <Table
          columns={columns}
          data={folders}
        />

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
    </div>
  )
} 