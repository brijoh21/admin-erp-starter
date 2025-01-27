'use client'

import { useState } from 'react'
import { Building2, MoreVertical, Plus } from 'lucide-react'
import { toast } from 'react-hot-toast'
import FormSidebar from '@/components/admin/shared/FormSidebar'
import SearchHeader from '@/components/common/SearchHeader'
import DepartmentForm from '@/components/admin/departments/DepartmentForm'
import BaseSidebar from '@/components/admin/shared/BaseSidebar'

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

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Departments</h1>
          <p className="text-gray-500">Manage your organization's departments</p>
        </div>
      </div>

      <SearchHeader
        searchPlaceholder="Search departments..."
        onSearch={setSearchQuery}
        onFilter={() => {}}
        addButton={{
          label: "Add Department",
          onClick: () => setIsOpen(true)
        }}
      />

      {/* Departments Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Manager</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {departments.map((department) => (
              <tr key={department.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <Building2 size={20} className="text-gray-400 mr-2" />
                    <span className="text-sm font-medium text-gray-900">{department.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {department.description}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {department.manager}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`
                    px-2 py-1 text-xs font-medium rounded-full
                    ${department.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}
                  `}>
                    {department.status.charAt(0).toUpperCase() + department.status.slice(1)}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button 
                    onClick={() => {
                      setSelectedDepartment(department)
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
  )
} 