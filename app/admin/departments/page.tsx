'use client'

import { useState } from 'react'
import { Building2, MoreVertical } from 'lucide-react'
import FormSidebar from '@/components/admin/shared/FormSidebar'
import SearchHeader from '@/components/common/SearchHeader'
import DepartmentForm from '@/components/admin/departments/DepartmentForm'

interface Department {
  id: string
  name: string
  description: string
  totalInvoices: number
  manager: string
  status: 'active' | 'inactive'
}

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState<Department[]>([
    {
      id: '1',
      name: 'Technology',
      description: 'IT and Technical Operations',
      totalInvoices: 85,
      manager: 'John Smith',
      status: 'active'
    },
    {
      id: '2',
      name: 'Marketing',
      description: 'Marketing and Communications',
      totalInvoices: 42,
      manager: 'Sarah Johnson',
      status: 'active'
    },
    {
      id: '3',
      name: 'Administration',
      description: 'Office Administration and Support',
      totalInvoices: 63,
      manager: 'Mike Wilson',
      status: 'inactive'
    }
  ])

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const handleSubmit = (data: any) => {
    if (selectedDepartment) {
      // Update existing department
      setDepartments(departments.map(dept => 
        dept.id === selectedDepartment.id 
          ? { ...dept, ...data }
          : dept
      ))
    } else {
      // Add new department
      setDepartments([...departments, {
        id: (departments.length + 1).toString(),
        ...data,
        totalInvoices: 0
      }])
    }
    setIsFormOpen(false)
    setSelectedDepartment(null)
  }

  return (
    <div className="p-8">
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Departments</h1>
            <p className="mt-1 text-sm text-gray-500">Manage department information and invoices</p>
          </div>
        </div>

        <SearchHeader
          searchPlaceholder="Search departments..."
          onSearch={setSearchQuery}
          onFilter={() => {}}
          addButton={{
            label: "Add Department",
            onClick: () => setIsFormOpen(true)
          }}
        />
      </div>

      {/* Departments Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Manager</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Invoices</th>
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
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {department.totalInvoices}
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
                      setIsFormOpen(true)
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

      {/* Form Sidebar */}
      <FormSidebar
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false)
          setSelectedDepartment(null)
        }}
        title={selectedDepartment ? 'Edit Department' : 'Add Department'}
      >
        <DepartmentForm
          initialData={selectedDepartment || undefined}
          onSubmit={handleSubmit}
        />
      </FormSidebar>
    </div>
  )
} 