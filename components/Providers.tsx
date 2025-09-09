'use client'

import { AuthProvider } from '@/contexts/AuthContext'
import { SidebarProvider } from '@/contexts/SidebarContext'
import { NotificationsProvider } from '@/contexts/NotificationsContext'

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <SidebarProvider>
        <NotificationsProvider>
          {children}
        </NotificationsProvider>
      </SidebarProvider>
    </AuthProvider>
  )
}

// Export useAuth for components that need it
export { useAuth } from '@/contexts/AuthContext' 