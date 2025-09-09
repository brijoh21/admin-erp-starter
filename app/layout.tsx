import type { Metadata, Viewport } from "next"
import "./globals.css"
import Providers from '@/components/Providers'
import { NotificationsProvider } from '@/contexts/NotificationsContext'
import { Toaster } from 'react-hot-toast'
import { redHatDisplay, outfit, author, workSans, roundo, khand, jetBrainsMono } from '@/lib/fonts'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  title: "Admin Dashboard Startup",
  description: "Modern Admin Dashboard Template for Startups",
  keywords: ['Next.js', 'React', 'JavaScript', 'Web Development', 'Admin Dashboard', 'Startup'],
  robots: 'index, follow',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${redHatDisplay.variable} ${outfit.variable} ${author.variable} ${workSans.variable} ${roundo.variable} ${khand.variable} ${jetBrainsMono.variable} ${outfit.className} antialiased bg-gray-50`}>
        <NotificationsProvider>
          <Providers>
            <Toaster
              position="top-center"
              toastOptions={{
                className: '',
                style: {
                  background: '#fff',
                  color: '#363636',
                },
                success: {
                  duration: 3000,
                },
                error: {
                  duration: 4000,
                },
              }}
            />
            {children}
          </Providers>
        </NotificationsProvider>
      </body>
    </html>
  )
}
