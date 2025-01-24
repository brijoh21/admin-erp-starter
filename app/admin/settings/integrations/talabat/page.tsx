'use client'

import { useState } from 'react'
import { useSidebar } from '@/contexts/SidebarContext'
import { ArrowLeft, Save } from 'lucide-react'
import { Button } from '@/components/common/button'
import Link from 'next/link'

export default function TalabatIntegrationPage() {
  const { isCollapsed } = useSidebar()
  const [formData, setFormData] = useState({
    apiKey: '',
    merchantId: '',
    branchId: '',
    webhookSecret: '',
    isActive: false,
    autoAcceptOrders: false,
    notifyNewOrders: true
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
  }

  return (
    <div className={`
      min-h-screen bg-gray-50
      transition-all duration-300
      ${isCollapsed ? 'ml-[80px]' : 'ml-[280px]'}
    `}>
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Link href="/admin/settings/integrations">
            <Button variant="outline" size="icon">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Talabat Integration</h1>
            <p className="text-gray-500">Configure your Talabat delivery platform integration</p>
          </div>
        </div>

        {/* Configuration Form */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* API Credentials */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">API Credentials</h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">API Key</label>
                <input
                  type="text"
                  value={formData.apiKey}
                  onChange={(e) => setFormData(prev => ({ ...prev, apiKey: e.target.value }))}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                  placeholder="Enter your Talabat API key"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Merchant ID</label>
                <input
                  type="text"
                  value={formData.merchantId}
                  onChange={(e) => setFormData(prev => ({ ...prev, merchantId: e.target.value }))}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                  placeholder="Enter your merchant ID"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Branch ID</label>
                <input
                  type="text"
                  value={formData.branchId}
                  onChange={(e) => setFormData(prev => ({ ...prev, branchId: e.target.value }))}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                  placeholder="Enter your branch ID"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Webhook Secret</label>
                <input
                  type="text"
                  value={formData.webhookSecret}
                  onChange={(e) => setFormData(prev => ({ ...prev, webhookSecret: e.target.value }))}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                  placeholder="Enter your webhook secret"
                />
              </div>
            </div>

            {/* Settings */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Settings</h2>
              
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={formData.isActive}
                  onChange={(e) => setFormData(prev => ({ ...prev, isActive: e.target.checked }))}
                  className="h-4 w-4 rounded border-gray-300"
                />
                <label htmlFor="isActive" className="text-sm text-gray-700">
                  Enable Talabat Integration
                </label>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="autoAcceptOrders"
                  checked={formData.autoAcceptOrders}
                  onChange={(e) => setFormData(prev => ({ ...prev, autoAcceptOrders: e.target.checked }))}
                  className="h-4 w-4 rounded border-gray-300"
                />
                <label htmlFor="autoAcceptOrders" className="text-sm text-gray-700">
                  Auto-accept Orders
                </label>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="notifyNewOrders"
                  checked={formData.notifyNewOrders}
                  onChange={(e) => setFormData(prev => ({ ...prev, notifyNewOrders: e.target.checked }))}
                  className="h-4 w-4 rounded border-gray-300"
                />
                <label htmlFor="notifyNewOrders" className="text-sm text-gray-700">
                  Notify on New Orders
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end">
              <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
} 