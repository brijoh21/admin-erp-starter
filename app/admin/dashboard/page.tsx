'use client'

import { Receipt, TrendingUp, Users, Clock } from 'lucide-react'
import StatsCard from '@/components/admin/dashboard/StatsCard'
import InvoiceChart from '@/components/admin/dashboard/InvoiceChart'
import PaymentMethodsChart from '@/components/admin/dashboard/PaymentMethodsChart'

export default function DashboardPage() {
  // Sample data for the charts
  const invoiceData = [65, 85, 95, 125, 85, 105, 145]
  const paymentMethodsData = [
    { name: 'Credit Card', value: 45, percentage: 45, color: '#4318FF' },
    { name: 'Bank Transfer', value: 35, percentage: 35, color: '#05CD99' },
    { name: 'Cash', value: 20, percentage: 20, color: '#FFB547' }
  ]

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-500 mt-2">Welcome to your financial dashboard</p>
      </div>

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

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm h-[460px]">
          <InvoiceChart data={invoiceData} />
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm h-[460px]">
          <PaymentMethodsChart data={paymentMethodsData} />
        </div>
      </div>
    </div>
  )
}