'use client'


import { 
  Users as PhUsers, 
  CurrencyDollar,
  Activity,
  Package,
  X as PhX
} from 'phosphor-react'
import { useState } from 'react'
import DashboardHeader from '@/components/admin/DashboardHeader'
import StatsCard from '@/components/admin/dashboard/StatsCard'
import LicenseActivationsChart from '@/components/admin/dashboard/LicenseActivationsChart'
import RevenueTrendsChart from '@/components/admin/dashboard/RevenueTrendsChart'



export default function DashboardPage() {
  const [activeInfoModal, setActiveInfoModal] = useState<string | null>(null)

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