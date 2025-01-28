import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { Titillium_Web } from 'next/font/google'
import Providers from '@/components/Providers'
import { NotificationsProvider } from '@/contexts/NotificationsContext'
import { Toaster } from 'react-hot-toast'

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

const titilliumWeb = Titillium_Web({
  weight: ['200', '300', '400', '600', '700', '900'],
  subsets: ['latin'],
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  title: "CI Accounting",
  description: "Corporate Invoice Management System",
  keywords: ['Next.js', 'React', 'JavaScript', 'Web Development'],
  robots: 'index, follow',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} ${titilliumWeb.className} antialiased bg-gray-50`}>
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
