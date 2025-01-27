'use client'

import { useState } from 'react'
import { Folders, Search, Filter, ChevronRight, FolderOpen, FileText } from 'lucide-react'

interface Folder {
  id: string
  name: string
  totalFiles: number
  weeks: Week[]
}

interface Week {
  id: string
  name: string
  files: File[]
}

interface File {
  id: string
  name: string
  uploadedAt: string
  uploadedBy: string
}

export default function FoldersPage() {
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null)
  const [selectedWeek, setSelectedWeek] = useState<string | null>(null)

  const folders: Folder[] = [
    {
      id: '1',
      name: 'Technology',
      totalFiles: 24,
      weeks: [
        {
          id: 'w1',
          name: 'Week 1 - Jan 2024',
          files: [
            { id: 'f1', name: 'Tech_Invoice_001.pdf', uploadedAt: '2024-01-02', uploadedBy: 'John Smith' },
            { id: 'f2', name: 'Tech_Invoice_002.pdf', uploadedAt: '2024-01-03', uploadedBy: 'Sarah Johnson' }
          ]
        },
        {
          id: 'w2',
          name: 'Week 2 - Jan 2024',
          files: [
            { id: 'f3', name: 'Tech_Invoice_003.pdf', uploadedAt: '2024-01-09', uploadedBy: 'Mike Wilson' }
          ]
        }
      ]
    },
    {
      id: '2',
      name: 'Marketing',
      totalFiles: 18,
      weeks: [
        {
          id: 'w3',
          name: 'Week 1 - Jan 2024',
          files: [
            { id: 'f4', name: 'Marketing_Invoice_001.pdf', uploadedAt: '2024-01-02', uploadedBy: 'Emily Brown' }
          ]
        }
      ]
    },
    {
      id: '3',
      name: 'Administration',
      totalFiles: 32,
      weeks: [
        {
          id: 'w4',
          name: 'Week 1 - Jan 2024',
          files: [
            { id: 'f5', name: 'Admin_Invoice_001.pdf', uploadedAt: '2024-01-02', uploadedBy: 'David Lee' },
            { id: 'f6', name: 'Admin_Invoice_002.pdf', uploadedAt: '2024-01-04', uploadedBy: 'Lisa Wang' }
          ]
        }
      ]
    }
  ]

  const selectedFolderData = folders.find(f => f.id === selectedFolder)
  const selectedWeekData = selectedFolderData?.weeks.find(w => w.id === selectedWeek)

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Document Library</h1>
          <p className="text-gray-500 mt-2">Browse and manage your documents by department</p>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
        <button 
          onClick={() => {
            setSelectedFolder(null)
            setSelectedWeek(null)
          }}
          className="hover:text-blue-600 transition-colors"
        >
          Departments
        </button>
        {selectedFolder && (
          <>
            <ChevronRight size={16} />
            <button 
              onClick={() => setSelectedWeek(null)}
              className="hover:text-blue-600 transition-colors"
            >
              {selectedFolderData?.name}
            </button>
          </>
        )}
        {selectedWeek && (
          <>
            <ChevronRight size={16} />
            <span className="text-gray-900">{selectedWeekData?.name}</span>
          </>
        )}
      </div>

      {/* Controls */}
      <div className="flex gap-4 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search files..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button className="px-4 py-2 border border-gray-200 rounded-lg flex items-center gap-2 hover:bg-gray-50 transition-colors">
          <Filter size={20} />
          Filter
        </button>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {!selectedFolder && folders.map((folder) => (
          <button
            key={folder.id}
            onClick={() => setSelectedFolder(folder.id)}
            className="group p-6 bg-white rounded-xl shadow-sm border border-gray-200 hover:border-blue-500 hover:shadow-md transition-all duration-200 text-left"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                <Folders className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">{folder.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{folder.totalFiles} files</p>
              </div>
            </div>
          </button>
        ))}

        {selectedFolder && !selectedWeek && selectedFolderData?.weeks.map((week) => (
          <button
            key={week.id}
            onClick={() => setSelectedWeek(week.id)}
            className="group p-6 bg-white rounded-xl shadow-sm border border-gray-200 hover:border-blue-500 hover:shadow-md transition-all duration-200 text-left"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-50 rounded-lg group-hover:bg-blue-100 transition-colors">
                <FolderOpen className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">{week.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{week.files.length} files</p>
              </div>
            </div>
          </button>
        ))}

        {selectedWeek && selectedWeekData?.files.map((file) => (
          <div
            key={file.id}
            className="p-6 bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gray-50 rounded-lg">
                <FileText className="w-6 h-6 text-gray-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900">{file.name}</h3>
                <p className="text-sm text-gray-500 mt-1">Uploaded on {new Date(file.uploadedAt).toLocaleDateString()}</p>
                <p className="text-sm text-gray-500">By {file.uploadedBy}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
} 