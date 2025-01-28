'use client'

import { useState } from 'react'
import { Building2, MoreVertical, Plus, Check, X } from 'lucide-react'
import { toast } from 'react-hot-toast'
import FormSidebar from '@/components/admin/shared/FormSidebar'
import SearchHeader from '@/components/common/SearchHeader'
import DepartmentForm from '@/components/admin/departments/DepartmentForm'
import BaseSidebar from '@/components/admin/shared/BaseSidebar'
import Table from '@/components/common/Table'
import DashboardHeader from '@/components/common/DashboardHeader'

interface Department {
  id: string
  name: string
  description: string
  manager: string
  status: string
}

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState<Department[]>([
    {
      id: '1',
      name: 'Technology',
      description: 'IT and Technical Operations',
      manager: 'John Smith',
      status: 'active'
    },
    {
      id: '2',
      name: 'Marketing',
      description: 'Marketing and Communications',
      manager: 'Sarah Johnson',
      status: 'active'
    },
    {
      id: '3',
      name: 'Administration',
      description: 'Office Administration and Support',
      manager: 'Mike Wilson',
      status: 'inactive'
    }
  ])

  const [isOpen, setIsOpen] = useState(false)
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const handleSubmit = async (data: any) => {
    try {
      // Add your API call here
      console.log('Submitting:', data)
      toast.success(selectedDepartment ? 'Department updated successfully' : 'Department created successfully')
      setIsOpen(false)
      setSelectedDepartment(null)
    } catch (error) {
      console.error('Error:', error)
      toast.error('Failed to save department')
    }
  }

  const columns = [
    {
      header: 'Department',
      accessor: 'name' as const,
      cell: (department: Department) => (
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 flex-shrink-0 rounded-lg bg-blue-50 flex items-center justify-center">
            <Building2 className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <span className="text-sm font-medium text-gray-900">{department.name}</span>
          </div>
        </div>
      )
    },
    {
      header: 'Description',
      accessor: 'description' as const,
      cell: (department: Department) => (
        <span className="text-sm text-gray-600">{department.description}</span>
      )
    },
    {
      header: 'Manager',
      accessor: 'manager' as const,
      cell: (department: Department) => (
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-full bg-gray-100 flex items-center justify-center">
            <span className="text-xs font-medium text-gray-600">
              {department.manager.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <span className="text-sm text-gray-600">{department.manager}</span>
        </div>
      )
    },
    {
      header: 'Status',
      accessor: 'status' as const,
      cell: (department: Department) => (
        department.status === 'active' ? (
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
      cell: (department: Department) => (
        <button 
          onClick={() => {
            setSelectedDepartment(department)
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
        title="Departments" 
        subtitle="Manage your organization's departments"
      />
      
      <div className="p-8">
        <SearchHeader
          searchPlaceholder="Search departments..."
          onSearch={setSearchQuery}
          onFilter={() => {}}
          addButton={{
            label: "Add Department",
            onClick: () => setIsOpen(true)
          }}
        />

        <Table
          columns={columns}
          data={departments}
        />

        <BaseSidebar
          isOpen={isOpen}
          onClose={() => {
            setIsOpen(false)
            setSelectedDepartment(null)
          }}
          title={selectedDepartment ? 'Edit Department' : 'Add Department'}
          subtitle={selectedDepartment 
            ? 'Update the department information below' 
            : 'Fill in the information below to create a new department'
          }
          onSubmit={handleSubmit}
          submitLabel={selectedDepartment ? 'Save Changes' : 'Create Department'}
        >
          <DepartmentForm
            initialData={selectedDepartment ? {
              name: selectedDepartment.name,
              description: selectedDepartment.description,
              manager: selectedDepartment.manager,
              status: selectedDepartment.status
            } : undefined}
            onSubmit={handleSubmit}
          />
        </BaseSidebar>
      </div>
    </div>
  )
} 