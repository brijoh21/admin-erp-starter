'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

export interface Notification {
  id: number
  title: string
  message: string
  time: string
  isRead: boolean
}

interface NotificationsContextType {
  notifications: Notification[]
  unreadCount: number
  addNotification: (notification: Omit<Notification, 'id' | 'time'>) => void
  markAsRead: (id: number) => void
  markAllAsRead: () => void
}

const NotificationsContext = createContext<NotificationsContextType | undefined>(undefined)

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      title: 'New Invoice Uploaded',
      message: 'INV-2024-001 has been uploaded by John Doe',
      time: '5 minutes ago',
      isRead: false
    },
    {
      id: 2,
      title: 'Invoice Approved',
      message: 'INV-2024-002 has been approved by Sarah Smith',
      time: '1 hour ago',
      isRead: false
    },
    {
      id: 3,
      title: 'System Update',
      message: 'The system will undergo maintenance tonight',
      time: '2 hours ago',
      isRead: true
    }
  ])

  const unreadCount = notifications.filter(n => !n.isRead).length

  const addNotification = (notification: Omit<Notification, 'id' | 'time'>) => {
    const newNotification = {
      ...notification,
      id: Date.now(),
      time: 'Just now'
    }
    setNotifications(prev => [newNotification, ...prev])
  }

  const markAsRead = (id: number) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === id ? { ...notification, isRead: true } : notification
      )
    )
  }

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, isRead: true }))
    )
  }

  return (
    <NotificationsContext.Provider
      value={{
        notifications,
        unreadCount,
        addNotification,
        markAsRead,
        markAllAsRead
      }}
    >
      {children}
    </NotificationsContext.Provider>
  )
}

export function useNotifications() {
  const context = useContext(NotificationsContext)
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationsProvider')
  }
  return context
} 