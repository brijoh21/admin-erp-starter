'use client'

import { SidebarProvider } from '@/contexts/SidebarContext'
import AdminSidebar from '@/components/admin/Sidebar'
import { useSidebar } from '@/contexts/SidebarContext'

function AdminLayoutContent({ children }: { children: React.ReactNode }) {
  const { isCollapsed } = useSidebar()

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />
      <main className={`
        flex-1
        transition-all
        duration-300
        bg-gray-50
        ${isCollapsed ? 'ml-[80px]' : 'ml-[280px]'}
      `}>
        {children}
      </main>
    </div>
  )
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider>
      <AdminLayoutContent>
        {children}
      </AdminLayoutContent>
    </SidebarProvider>
  )
} 