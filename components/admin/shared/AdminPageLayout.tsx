'use client'

import React from 'react'
import DashboardHeader from '@/components/admin/DashboardHeader'

interface AdminPageLayoutProps {
  title: string
  subtitle: string
  children: React.ReactNode
  sidebar?: React.ReactNode
  className?: string
}

export default function AdminPageLayout({ 
  title, 
  subtitle, 
  children, 
  sidebar,
  className = ''
}: AdminPageLayoutProps) {
  return (
    <div className={`h-screen flex flex-col bg-white ${className}`}>
      {/* Header */}
      <DashboardHeader 
        title={title}
        subtitle={subtitle}
      />
      
      {/* Table Container */}
      <div className="flex-1 overflow-hidden">
        {children}
      </div>

      {/* Sidebar */}
      {sidebar}
    </div>
  )
}
