'use client'

import { useState } from 'react'
import { Receipt, TrendingUp, Users, Clock, CreditCard, Eye, MoreVertical, Download, Check, X, Loader2, ArrowRight } from 'lucide-react'
import { 
  Users as PhUsers, 
  CurrencyDollar,
  Package,
  Storefront,
  X as PhX,
  Activity
} from 'phosphor-react'
import { PieChart, Pie, Cell, Legend, ResponsiveContainer, Tooltip } from 'recharts'
import DashboardHeader from '@/components/common/DashboardHeader'
import StatsCard from '@/components/admin/dashboard/StatsCard'
import LicenseActivationsChart from '@/components/admin/dashboard/LicenseActivationsChart'
import RevenueTrendsChart from '@/components/admin/dashboard/RevenueTrendsChart'
import Table from '@/components/common/Table'
import Link from 'next/link'

const recentProducts = [
  {
    id: 'PRD-2024-001',
    category: 'WordPress Themes',
    name: 'Modern Business Theme',
    date: 'Jan 15, 2024',
    uploaded: 'Jan 27, 2024 6:05 PM',
    uploadedBy: 'John Doe',
    status: 'Pending'
  },
  {
    id: 'PRD-2024-002',
    category: 'React Components',
    name: 'Dashboard UI Kit',
    date: 'Jan 18, 2024',
    uploaded: 'Jan 27, 2024 3:15 PM',
    uploadedBy: 'Sarah Smith',
    status: 'Approved'
  },
  {
    id: 'PRD-2024-003',
    category: 'Mobile Apps',
    name: 'Food Delivery App',
    date: 'Jan 20, 2024',
    uploaded: 'Jan 26, 2024 11:30 AM',
    uploadedBy: 'Mike Johnson',
    status: 'Pending'
  },
  {
    id: 'PRD-2024-004',
    category: 'Graphics',
    name: 'Icon Pack Bundle',
    date: 'Jan 22, 2024',
    uploaded: 'Jan 25, 2024 2:45 PM',
    uploadedBy: 'Emily Brown',
    status: 'Approved'
  },
  {
    id: 'PRD-2024-005',
    category: 'Video Templates',
    name: 'Corporate Intro',
    date: 'Jan 23, 2024',
    uploaded: 'Jan 24, 2024 9:20 AM',
    uploadedBy: 'Alex Wong',
    status: 'Rejected'
  }
]

const categoryData = [
  { name: 'WordPress', value: 156, color: '#4475F2' },
  { name: 'Graphics', value: 124, color: '#22C55E' },
  { name: 'Mobile Apps', value: 98, color: '#8B5CF6' }
]

export default function DashboardPage() {
  const [activeInfoModal, setActiveInfoModal] = useState<string | null>(null)
  
  const PieCustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
          <p className="text-gray-900 font-medium">{payload[0].name} Category</p>
          <p style={{ color: payload[0].payload.color }} className="font-medium">
            {payload[0].value} Products
          </p>
        </div>
      )
    }
    return null
  }

  const columns = [
    {
      header: 'Product',
      accessor: 'id' as const,
      cell: (product: any) => (
        <div className="flex items-center">
          <Receipt className="w-5 h-5 text-gray-400 mr-2" />
          <div>
            <p className="text-sm font-medium text-gray-900">{product.id}</p>
            <p className="text-xs text-gray-500">{product.category}</p>
          </div>
        </div>
      )
    },
    {
      header: 'Name',
      accessor: 'name' as const,
      cell: (product: any) => (
        <span className="text-sm text-gray-900">{product.name}</span>
      )
    },
    {
      header: 'Date',
      accessor: 'date' as const,
      cell: (product: any) => (
        <span className="text-sm text-gray-900">{product.date}</span>
      )
    },
    {
      header: 'Uploaded by',
      accessor: 'uploadedBy' as const,
      cell: (product: any) => (
        <span className="text-sm text-gray-900">{product.uploadedBy}</span>
      )
    },
    {
      header: 'Status',
      accessor: 'status' as const,
      cell: (product: any) => (
        <span className={`inline-flex items-center gap-1.5 min-w-[100px] justify-center px-2.5 py-1 rounded-md text-sm font-medium
          ${product.status === 'Approved' ? 'bg-green-50 text-green-600' : 
            product.status === 'Rejected' ? 'bg-red-50 text-red-600' : 
            'bg-orange-50 text-orange-600'}`}>
          {product.status === 'Approved' && <Check className="w-3.5 h-3.5" />}
          {product.status === 'Rejected' && <X className="w-3.5 h-3.5" />}
          {product.status === 'Pending' && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
          {product.status}
        </span>
      )
    },
    {
      header: 'Actions',
      accessor: 'actions' as const,
      cell: (product: any) => (
        <div className="flex items-center justify-end gap-2">
          <button className="p-1 hover:bg-gray-100 rounded-lg">
            <Eye className="w-4 h-4 text-gray-500" />
          </button>
          <button className="p-1 hover:bg-gray-100 rounded-lg">
            <Download className="w-4 h-4 text-gray-500" />
          </button>
          <button className="p-1 hover:bg-gray-100 rounded-lg">
            <MoreVertical className="w-4 h-4 text-gray-500" />
          </button>
        </div>
      )
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader 
        title="Dashboard Overview" 
        subtitle="Welcome to your startup admin dashboard"
      />
      
      <div className="p-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Users"
            value="1,234"
            subtitle="Registered users"
            icon={PhUsers}
            bgGradient="bg-gradient-to-br from-green-500 via-green-600 to-green-700"
            iconColor="bg-green-800/30"
            trend={{ value: 12, isPositive: true }}
          />
          <StatsCard
            title="Active Sessions"
            value="89"
            subtitle="Current online"
            icon={Activity}
            bgGradient="bg-gradient-to-br from-blue-500 via-blue-600 to-blue-700"
            iconColor="bg-blue-800/30"
            trend={{ value: 8, isPositive: true }}
          />
          <StatsCard
            title="Revenue"
            value="$12,450"
            subtitle="This month"
            icon={CurrencyDollar}
            bgGradient="bg-gradient-to-br from-purple-500 via-purple-600 to-purple-700"
            iconColor="bg-purple-800/30"
            trend={{ value: 15, isPositive: true }}
          />
          <StatsCard
            title="Components"
            value="45"
            subtitle="UI components"
            icon={Package}
            bgGradient="bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700"
            iconColor="bg-orange-800/30"
            trend={{ value: 5, isPositive: true }}
          />
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <LicenseActivationsChart onInfoClick={() => setActiveInfoModal('activations')} />
          <RevenueTrendsChart onInfoClick={() => setActiveInfoModal('revenue')} />
        </div>
      </div>

      {/* Info Modals */}
      {activeInfoModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                {activeInfoModal === 'activations' ? 'License Activations' : 'Revenue Trends'}
              </h3>
              <button
                onClick={() => setActiveInfoModal(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <PhX size={20} />
              </button>
            </div>
            <p className="text-gray-600 mb-4">
              {activeInfoModal === 'activations' 
                ? 'Distribution of active and inactive users across your startup platform.'
                : 'Monthly revenue growth and user engagement trends.'
              }
            </p>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Key Metrics:</h4>
              <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                {activeInfoModal === 'activations' ? (
                  <>
                    <li>Active users currently online</li>
                    <li>Inactive or dormant users</li>
                    <li>User engagement rates</li>
                  </>
                ) : (
                  <>
                    <li>Monthly recurring revenue</li>
                    <li>User growth trends</li>
                    <li>Revenue forecasting</li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}