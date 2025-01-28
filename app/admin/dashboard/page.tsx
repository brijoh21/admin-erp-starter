'use client'

import { useState } from 'react'
import { Receipt, TrendingUp, Users, Clock, CreditCard, Eye, MoreVertical, Download, Check, X, Loader2, ArrowRight } from 'lucide-react'
import { PieChart, Pie, Cell, Legend, ResponsiveContainer, Tooltip } from 'recharts'
import DashboardHeader from '@/components/common/DashboardHeader'
import StatsCard from '@/components/admin/dashboard/StatsCard'
import Link from 'next/link'

const recentInvoices = [
  {
    id: 'INV-2024-001',
    department: 'IT',
    vendor: 'Dubai Supplies LLC',
    date: 'Jan 15, 2024',
    uploaded: 'Jan 27, 2024 6:05 PM',
    uploadedBy: 'John Doe',
    status: 'Pending'
  },
  {
    id: 'INV-2024-002',
    department: 'Finance',
    vendor: 'Tech Solutions FZ',
    date: 'Jan 18, 2024',
    uploaded: 'Jan 27, 2024 3:15 PM',
    uploadedBy: 'Sarah Smith',
    status: 'Approved'
  },
  {
    id: 'INV-2024-003',
    department: 'Operations',
    vendor: 'Global Services Co',
    date: 'Jan 20, 2024',
    uploaded: 'Jan 26, 2024 11:30 AM',
    uploadedBy: 'Mike Johnson',
    status: 'Pending'
  },
  {
    id: 'INV-2024-004',
    department: 'IT',
    vendor: 'Hardware Plus',
    date: 'Jan 22, 2024',
    uploaded: 'Jan 25, 2024 2:45 PM',
    uploadedBy: 'Emily Brown',
    status: 'Approved'
  },
  {
    id: 'INV-2024-005',
    department: 'Finance',
    vendor: 'Office Supplies UAE',
    date: 'Jan 23, 2024',
    uploaded: 'Jan 24, 2024 9:20 AM',
    uploadedBy: 'Alex Wong',
    status: 'Rejected'
  }
]

const departmentData = [
  { name: 'IT', value: 156, color: '#4475F2' },
  { name: 'Finance', value: 124, color: '#22C55E' },
  { name: 'Operations', value: 98, color: '#8B5CF6' }
]

export default function DashboardPage() {
  const PieCustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-gray-200 rounded-lg shadow-lg">
          <p className="text-gray-900 font-medium">{payload[0].name} Department</p>
          <p style={{ color: payload[0].payload.color }} className="font-medium">
            {payload[0].value} Invoices
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader 
        title="Dashboard Overview" 
        subtitle="Welcome to your financial dashboard"
      />
      
      <div className="p-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Invoices"
            value="156"
            subtitle="12% increase from last month"
            icon={Receipt}
            color="default"
          />
          <StatsCard
            title="Total Revenue"
            value="245,000"
            subtitle="Monthly earnings"
            icon={TrendingUp}
            color="green"
          />
          <StatsCard
            title="Active Clients"
            value="54"
            subtitle="2 new this month"
            icon={Users}
            color="violet"
          />
          <StatsCard
            title="Pending Invoices"
            value="12"
            subtitle="Requires attention"
            icon={Clock}
            color="orange"
          />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Invoices Table */}
          <div className="bg-white rounded-lg shadow-sm p-6 lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="bg-blue-50 p-3 rounded-lg">
                  <Receipt className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Recent Invoices</h2>
                  <p className="text-sm text-gray-600">Last 5 invoices processed</p>
                </div>
              </div>
              <Link
                href="/admin/invoices"
                className="group h-10 px-5 bg-blue-600 text-white rounded-md flex items-center gap-2 
                  hover:bg-blue-700 active:bg-blue-800
                  transition-all duration-300
                  transform hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/20
                  active:scale-[0.98] active:shadow-md
                  relative overflow-hidden
                  before:absolute before:inset-0 before:bg-blue-400/20 
                  before:translate-x-[-100%] hover:before:translate-x-[100%]
                  before:transition-transform before:duration-700
                  before:pointer-events-none"
              >
                <span className="text-sm font-medium relative z-10">View All</span>
                <ArrowRight className="w-4 h-4 text-white relative z-10 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 border-y border-gray-200">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Invoice</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Vendor</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Date</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Uploaded by</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-gray-900">Status</th>
                    <th className="text-right py-3 px-4 text-sm font-semibold text-gray-900">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentInvoices.map((invoice, index) => (
                    <tr key={invoice.id} className="border-b border-gray-100 last:border-0">
                      <td className="py-3 px-4">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{invoice.id}</p>
                          <p className="text-xs text-gray-500">{invoice.department}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-sm text-gray-900">{invoice.vendor}</p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-sm text-gray-900">{invoice.date}</p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-sm text-gray-900">{invoice.uploadedBy}</p>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-flex items-center gap-1.5 min-w-[100px] justify-center px-2.5 py-1 rounded-md text-sm font-medium
                          ${invoice.status === 'Approved' ? 'bg-green-50 text-green-600' : 
                            invoice.status === 'Rejected' ? 'bg-red-50 text-red-600' : 
                            'bg-orange-50 text-orange-600'}`}>
                          {invoice.status === 'Approved' && <Check className="w-3.5 h-3.5" />}
                          {invoice.status === 'Rejected' && <X className="w-3.5 h-3.5" />}
                          {invoice.status === 'Pending' && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                          {invoice.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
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
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Departments Chart */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-blue-50 p-3 rounded-lg">
                <Receipt className="w-6 h-6 text-blue-500" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Departments</h2>
                <p className="text-sm text-gray-600">Distribution of invoices by department</p>
              </div>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={departmentData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={8}
                    dataKey="value"
                    startAngle={90}
                    endAngle={450}
                    animationBegin={0}
                    animationDuration={1200}
                    animationEasing="ease-out"
                  >
                    {departmentData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={entry.color}
                        className="transition-all duration-300 hover:opacity-80 cursor-pointer"
                      />
                    ))}
                  </Pie>
                  <Tooltip 
                    content={<PieCustomTooltip />}
                    animationDuration={200}
                  />
                  <Legend 
                    verticalAlign="bottom" 
                    height={36}
                    iconType="circle"
                    formatter={(value) => (
                      <span className="text-sm text-gray-600">{value} Department</span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}