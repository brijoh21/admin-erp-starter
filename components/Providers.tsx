'use client'

import { AuthProvider } from '@/contexts/AuthContext'
import { SidebarProvider } from '@/contexts/SidebarContext'
import { NotificationsProvider } from '@/contexts/NotificationsContext'
import { TranslationProvider } from '@/contexts/TranslationContext'
import { TranslationProgressProvider } from '@/contexts/TranslationProgressContext'

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <SidebarProvider>
        <NotificationsProvider>
          <TranslationProvider>
            <TranslationProgressProvider>
              {children}
            </TranslationProgressProvider>
          </TranslationProvider>
        </NotificationsProvider>
      </SidebarProvider>
    </AuthProvider>
  )
}

// Export useAuth and useTranslation for components that need them
export { useAuth } from '@/contexts/AuthContext'
export { useTranslation, useT } from '@/contexts/TranslationContext' 