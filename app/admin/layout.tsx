'use client'

import { usePathname } from 'next/navigation'
import { SidebarProvider } from '@/contexts/SidebarContext'
import AdminSidebar from '@/components/admin/Sidebar'
import { useSidebar } from '@/contexts/SidebarContext'

function AdminLayoutContent({ children }: { children: React.ReactNode }) {
  const { isCollapsed } = useSidebar()
  const pathname = usePathname()
  
  // Don't show sidebar on login page
  const isLoginPage = pathname === '/admin/login'

  if (isLoginPage) {
    return (
      <div className="min-h-screen bg-white">
        {children}
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <AdminSidebar />
      <main className={`
        flex-1
        transition-all
        duration-300
        bg-gray-50
        overflow-hidden
        h-screen
        flex
        flex-col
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