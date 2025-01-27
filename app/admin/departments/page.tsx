'use client'

import { useState } from 'react'
import { Building2, Search, Filter, Plus, MoreVertical } from 'lucide-react'
import FormSidebar from '@/components/admin/shared/FormSidebar'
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

        <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search departments..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200">
            <Filter className="h-5 w-5" />
            <span>Filter</span>
          </button>
          <button
            onClick={() => setIsFormOpen(true)}
            className="flex items-center gap-2 px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            <Plus className="h-5 w-5" />
            <span>Add Department</span>
          </button>
        </div>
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