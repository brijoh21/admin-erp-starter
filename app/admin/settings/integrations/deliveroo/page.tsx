'use client'

import { useState } from 'react'
import { useSidebar } from '@/contexts/SidebarContext'
import { ArrowLeft, Save } from 'lucide-react'
import { Button } from '@/components/common/button'
import Link from 'next/link'

export default function DeliverooIntegrationPage() {
  const { isCollapsed } = useSidebar()
  const [formData, setFormData] = useState({
    apiKey: '',
    restaurantId: '',
    siteId: '',
    webhookUrl: '',
    isActive: false,
    autoAcceptOrders: false,
    notifyNewOrders: true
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
          <Link href="/admin/settings/integrations">
            <Button variant="outline" size="icon">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Deliveroo Integration</h1>
            <p className="text-gray-500">Configure your Deliveroo delivery platform integration</p>
          </div>
        </div>

        {/* Configuration Form */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Similar form structure as Talabat */}
          </form>
        </div>
      </div>
    </div>
  )
} 