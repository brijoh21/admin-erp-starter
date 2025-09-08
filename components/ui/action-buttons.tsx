'use client'

import React from 'react'
import { Loader2, Save, X } from 'lucide-react'

interface SaveButtonProps {
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  loading?: boolean
  children?: React.ReactNode
  className?: string
}

export function SaveButton({ 
  onClick, 
  type = 'button',
  disabled = false, 
  loading = false, 
  children,
  className = ''
}: SaveButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        inline-flex items-center px-6 py-3 bg-green-600 text-white text-sm font-medium rounded-lg 
        hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 
        disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200
        transform hover:scale-[1.02] active:scale-[0.98]
        shadow-lg hover:shadow-xl hover:shadow-green-500/20
        ${className}
      `}
    >
      {loading ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin mr-2" />
          <span>Saving...</span>
        </>
      ) : (
        <>
          <Save className="h-4 w-4 mr-2" />
          <span>{children || 'Save Changes'}</span>
        </>
      )}
    </button>
  )
}

interface CancelButtonProps {
  onClick?: () => void
  children?: React.ReactNode
  className?: string
}

export function CancelButton({ 
  onClick, 
  children,
  className = ''
}: CancelButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`
        inline-flex items-center px-6 py-3 bg-white text-gray-700 text-sm font-medium rounded-lg 
        border border-gray-300 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-500 
        focus:ring-offset-2 transition-all duration-200
        transform hover:scale-[1.02] active:scale-[0.98]
        shadow-sm hover:shadow-md
        ${className}
      `}
    >
      <X className="h-4 w-4 mr-2" />
      <span>{children || 'Cancel'}</span>
    </button>
  )
}
