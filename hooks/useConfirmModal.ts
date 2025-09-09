'use client'

import { useState, useCallback } from 'react'

interface ConfirmOptions {
  title: string
  message: string
  confirmText?: string
  cancelText?: string
  type?: 'warning' | 'danger' | 'info' | 'success'
}

export function useConfirmModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [options, setOptions] = useState<ConfirmOptions>({
    title: '',
    message: ''
  })
  const [loading, setLoading] = useState(false)
  const [resolvePromise, setResolvePromise] = useState<((value: boolean) => void) | null>(null)

  const confirm = useCallback((confirmOptions: ConfirmOptions): Promise<boolean> => {
    return new Promise((resolve) => {
      setOptions(confirmOptions)
      setIsOpen(true)
      setResolvePromise(() => resolve)
    })
  }, [])

  const handleConfirm = useCallback(async () => {
    if (resolvePromise) {
      setLoading(true)
      // Small delay to show loading state
      await new Promise(resolve => setTimeout(resolve, 300))
      resolvePromise(true)
      setLoading(false)
      setIsOpen(false)
      setResolvePromise(null)
    }
  }, [resolvePromise])

  const handleCancel = useCallback(() => {
    if (resolvePromise) {
      resolvePromise(false)
      setIsOpen(false)
      setResolvePromise(null)
      setLoading(false)
    }
  }, [resolvePromise])

  return {
    isOpen,
    options,
    loading,
    confirm,
    handleConfirm,
    handleCancel
  }
}
