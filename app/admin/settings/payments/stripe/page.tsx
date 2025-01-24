'use client'

import { useState } from 'react'
import { useSidebar } from '@/contexts/SidebarContext'
import { ArrowLeft, Save } from 'lucide-react'
import { Button } from '@/components/common/button'
import Link from 'next/link'

export default function StripeIntegrationPage() {
  const { isCollapsed } = useSidebar()
  const [formData, setFormData] = useState({
    publishableKey: '',
    secretKey: '',
    webhookSecret: '',
    isLive: false,
    isActive: false,
    currency: 'AED',
    paymentMethods: {
      card: true,
      applePay: false,
      googlePay: false
    }
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
  }

  return (
    <div className={`min-h-screen bg-gray-50 transition-all duration-300 ${isCollapsed ? 'ml-[80px]' : 'ml-[280px]'}`}>
      <div className="p-6">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Link href="/admin/settings/payments">
            <Button variant="outline" size="icon">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Stripe Integration</h1>
            <p className="text-gray-500">Configure your Stripe payment gateway settings</p>
          </div>
        </div>

        {/* Configuration Form */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* API Credentials */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">API Credentials</h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700">Publishable Key</label>
                <input
                  type="text"
                  value={formData.publishableKey}
                  onChange={(e) => setFormData(prev => ({ ...prev, publishableKey: e.target.value }))}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                  placeholder="pk_live_..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Secret Key</label>
                <input
                  type="password"
                  value={formData.secretKey}
                  onChange={(e) => setFormData(prev => ({ ...prev, secretKey: e.target.value }))}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                  placeholder="sk_live_..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">Webhook Secret</label>
                <input
                  type="password"
                  value={formData.webhookSecret}
                  onChange={(e) => setFormData(prev => ({ ...prev, webhookSecret: e.target.value }))}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2"
                  placeholder="whsec_..."
                />
              </div>
            </div>

            {/* Settings */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Settings</h2>
              
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="isLive"
                  checked={formData.isLive}
                  onChange={(e) => setFormData(prev => ({ ...prev, isLive: e.target.checked }))}
                  className="h-4 w-4 rounded border-gray-300"
                />
                <label htmlFor="isLive" className="text-sm text-gray-700">
                  Live Mode
                </label>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={formData.isActive}
                  onChange={(e) => setFormData(prev => ({ ...prev, isActive: e.target.checked }))}
                  className="h-4 w-4 rounded border-gray-300"
                />
                <label htmlFor="isActive" className="text-sm text-gray-700">
                  Enable Stripe Payments
                </label>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Payment Methods</h2>
              
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="card"
                  checked={formData.paymentMethods.card}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    paymentMethods: { ...prev.paymentMethods, card: e.target.checked }
                  }))}
                  className="h-4 w-4 rounded border-gray-300"
                />
                <label htmlFor="card" className="text-sm text-gray-700">
                  Credit/Debit Cards
                </label>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="applePay"
                  checked={formData.paymentMethods.applePay}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    paymentMethods: { ...prev.paymentMethods, applePay: e.target.checked }
                  }))}
                  className="h-4 w-4 rounded border-gray-300"
                />
                <label htmlFor="applePay" className="text-sm text-gray-700">
                  Apple Pay
                </label>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="googlePay"
                  checked={formData.paymentMethods.googlePay}
                  onChange={(e) => setFormData(prev => ({
                    ...prev,
                    paymentMethods: { ...prev.paymentMethods, googlePay: e.target.checked }
                  }))}
                  className="h-4 w-4 rounded border-gray-300"
                />
                <label htmlFor="googlePay" className="text-sm text-gray-700">
                  Google Pay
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