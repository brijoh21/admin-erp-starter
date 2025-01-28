'use client'

import DashboardHeader from '@/components/common/DashboardHeader'

export default function DocumentsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader 
        title="Documents" 
        subtitle="Upload and manage your documents"
      />
      
      <div className="p-8">
        {/* Add your document upload content here */}
      </div>
    </div>
  )
} 