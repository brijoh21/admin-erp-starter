'use client'

import { X } from 'lucide-react'
import { useEffect } from 'react'
import { SaveButton, CancelButton } from '@/components/ui/action-buttons'

interface BaseSidebarProps {
  isOpen: boolean
  onClose: () => void
  title: string
  subtitle?: string
  children: React.ReactNode
  isSubmitting?: boolean
  onSubmit?: (e: React.FormEvent) => void
  submitLabel?: string
  showSubmitButton?: boolean
  preventOutsideClose?: boolean
  className?: string
}

export default function BaseSidebar({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  isSubmitting = false,
  onSubmit,
  submitLabel = 'Save Changes',
  showSubmitButton = true,
  preventOutsideClose = false,
  className = 'w-[600px]'
}: BaseSidebarProps) {
  // Handle escape key to close sidebar
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [onClose])

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/30 backdrop-blur-sm transition-opacity z-40"
          onClick={preventOutsideClose ? undefined : onClose}
        />
      )}

      <div className={`fixed right-0 top-0 h-screen bg-white shadow-2xl
        transform transition-transform duration-300 ease-in-out z-50
        ${isOpen ? 'translate-x-0' : 'translate-x-full'} ${className}`}>
        <form onSubmit={onSubmit} className="h-full flex flex-col">
          {/* Header with light grey background */}
          <div className="bg-gray-50 px-6 py-5 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
                {subtitle && (
                  <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
                )}
              </div>
              <button 
                type="button"
                className="text-gray-400 hover:text-gray-600 p-2 hover:bg-gray-100 rounded-lg transition-colors"
                onClick={onClose}
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto px-6 py-6">
            {children}
          </div>

          {/* Sticky Footer */}
          {showSubmitButton && (
            <div className="border-t border-gray-200 px-6 py-4 bg-white">
              <div className="flex items-center justify-end gap-3">
                <CancelButton onClick={onClose} />
                <SaveButton 
                  type="submit"
                  isSubmitting={isSubmitting}
                >
                  {submitLabel}
                </SaveButton>
              </div>
            </div>
          )}
        </form>
      </div>
    </>
  )
} 