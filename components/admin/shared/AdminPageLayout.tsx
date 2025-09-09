'use client'

import React from 'react'
import DashboardHeader from '@/components/admin/DashboardHeader'

interface AdminPageLayoutProps {
  title: string
  subtitle: string
  children: React.ReactNode
  sidebar?: React.ReactNode
  className?: string
  hasExtraHeader?: boolean // For pages with tabs or extra header content
}

export default function AdminPageLayout({ 
  title, 
  subtitle, 
  children, 
  sidebar,
  className = '',
  hasExtraHeader = false
}: AdminPageLayoutProps) {
  return (
    <div className={`h-screen flex flex-col bg-white ${className}`}>
      {/* Header */}
      <DashboardHeader 
        title={title}
        subtitle={subtitle}
      />
      
      {/* Table Container - Proper structure for auto-sizing tables */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full flex flex-col">
          <div className={`flex-1 overflow-hidden ${hasExtraHeader ? 'relative' : ''}`}>
            {hasExtraHeader ? (
              <div className="h-full flex flex-col">
                {children}
              </div>
            ) : (
              children
            )}
          </div>
        </div>
      </div>

      {/* Sidebar */}
      {sidebar}
    </div>
  )
}
