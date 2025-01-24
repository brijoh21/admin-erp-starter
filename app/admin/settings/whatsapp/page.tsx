'use client'

import { useState, useEffect } from 'react'
import { useSidebar } from '@/contexts/SidebarContext'
import { Search, Plus, Filter, Edit, Trash, MapPin } from 'lucide-react'
import { Button } from '@/components/common/button'
import CreateBranchSidebar from '@/components/admin/branches/CreateBranchSidebar'
import { toast } from 'react-hot-toast'
import Swal from 'sweetalert2'

interface Branch {
  id: string
  name: string
  image: string
  latitude: number
  longitude: number
  manager: string
  contact: string
  status: string
  deliveryPerimeter: number
  deliveryCharge: number
  minOrder: number
}

export default function WhatsAppSettingsPage() {
  const { isCollapsed } = useSidebar()
  const [searchQuery, setSearchQuery] = useState('')
  const [branches, setBranches] = useState<Branch[]>([])
  const [showSidebar, setShowSidebar] = useState(false)
  const [editingBranch, setEditingBranch] = useState<Branch | null>(null)

  useEffect(() => {
    fetchBranches()
  }, [])

  const fetchBranches = async () => {
    try {
      const response = await fetch('/api/branches')
      const data = await response.json()
      if (data.success) {
        setBranches(data.data)
      }
    } catch (error) {
      console.error('Error fetching branches:', error)
      toast.error('Failed to fetch branches')
    }
  }

  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    })

    if (result.isConfirmed) {
      try {
        const response = await fetch(`/api/branches/${id}`, {
          method: 'DELETE'
        })
        const data = await response.json()
        if (data.success) {
          toast.success('Branch deleted!')
          fetchBranches()
        } else {
          throw new Error(data.error)
        }
      } catch (error) {
        console.error('Error:', error)
        toast.error('Failed to delete branch')
      }
    }
  }

  return (
    <div className={`
      min-h-screen bg-gray-50
      transition-all duration-300
      ${isCollapsed ? 'ml-[80px]' : 'ml-[280px]'}
    `}>
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">WhatsApp Settings</h1>
            <p className="text-gray-500">Configure WhatsApp integration and notifications</p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative flex-1 sm:flex-initial">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search branches..."
                  className="h-10 pl-10 pr-4 border rounded-lg w-full"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button variant="outline" size="icon" className="h-10 w-10">
                <Filter className="w-4 h-4" />
              </Button>
            </div>
            <Button 
              className="h-10 bg-blue-600 hover:bg-blue-700"
              onClick={() => setShowSidebar(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add New Branch
            </Button>
          </div>
        </div>

        {/* Branch Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">SL</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Branch Name</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Latitude</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Longitude</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Delivery Perimeter</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Delivery Charge</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Min Order</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Contact</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Status</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {branches.map((branch, index) => (
                <tr key={branch.id}>
                  <td className="px-4 py-3">{index + 1}</td>
                  <td className="px-4 py-3">{branch.name}</td>
                  <td className="px-4 py-3">{branch.latitude}</td>
                  <td className="px-4 py-3">{branch.longitude}</td>
                  <td className="px-4 py-3">{branch.deliveryPerimeter} km</td>
                  <td className="px-4 py-3">{branch.deliveryCharge} AED</td>
                  <td className="px-4 py-3">{branch.minOrder} AED</td>
                  <td className="px-4 py-3">{branch.contact}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      branch.status === 'active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {branch.status.charAt(0).toUpperCase() + branch.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setEditingBranch(branch)
                          setShowSidebar(true)
                        }}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(branch.id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash className="w-4 h-4" />
                      </button>
                      <button className="text-purple-600 hover:text-purple-800">
                        <MapPin className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <CreateBranchSidebar
        isOpen={showSidebar}
        onClose={() => {
          setShowSidebar(false)
          setEditingBranch(null)
        }}
        onSuccess={fetchBranches}
        editingBranch={editingBranch}
      />
    </div>
  )
}
 