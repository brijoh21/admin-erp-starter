'use client'

import { X, Loader2 } from 'lucide-react'
import { useEffect } from 'react'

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
  showSubmitButton = true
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
          onClick={onClose}
        />
      )}

      <div className={`fixed right-0 top-0 h-screen w-[450px] bg-white shadow-2xl
        transform transition-transform duration-300 ease-in-out z-50
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <form onSubmit={onSubmit} className="h-full flex flex-col">
          {/* Header with gradient */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-5">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-semibold text-white">{title}</h2>
                {subtitle && (
                  <p className="text-sm text-blue-100 mt-1">{subtitle}</p>
                )}
              </div>
              <button 
                type="button"
                className="text-white/80 hover:text-white p-2 hover:bg-white/10 rounded-full transition-colors"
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

          {/* Footer */}
          {showSubmitButton && (
            <div className="border-t border-gray-200 px-6 py-4">
              <div className="flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-800
                    bg-white border border-gray-300 rounded-lg hover:bg-gray-50
                    focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
                    transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group h-10 px-5 bg-blue-600 text-white rounded-md flex items-center gap-2 
                    hover:bg-blue-700 active:bg-blue-800
                    transition-all duration-300 sm:w-auto w-full justify-center
                    transform hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/20
                    active:scale-[0.98] active:shadow-md
                    relative overflow-hidden
                    before:absolute before:inset-0 before:bg-blue-400/20 
                    before:translate-x-[-100%] hover:before:translate-x-[100%]
                    before:transition-transform before:duration-700
                    before:pointer-events-none
                    disabled:opacity-50 disabled:cursor-not-allowed
                    disabled:hover:scale-100 disabled:hover:shadow-none"
                >
                  <span className="relative flex items-center gap-2">
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Saving...</span>
                      </>
                    ) : (
                      <span>{submitLabel}</span>
                    )}
                  </span>
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </>
  )
} 