'use client'

import React from 'react'

interface BadgeProps {
  variant: 'new' | 'returning' | 'paid' | 'unpaid' | 'completed' | 'pending' | 'active' | 'inactive' | 'success' | 'warning' | 'error' | 'info' | 'purple' | 'orange' | 'pink' | 'blue' | 'gray'
  children?: React.ReactNode
  icon?: React.ReactNode
  className?: string
}

export function Badge({ variant, children, icon, className = '' }: BadgeProps) {
  const variants = {
    new: 'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-blue-100 text-blue-700 border border-blue-200',
    returning: 'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-100 text-emerald-700 border border-emerald-200',
    paid: 'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-100 text-emerald-700 border border-emerald-200',
    unpaid: 'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-red-100 text-red-700 border border-red-200',
    completed: 'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-100 text-emerald-700 border border-emerald-200',
    pending: 'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-orange-100 text-orange-700 border border-orange-200',
    active: 'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-100 text-emerald-700 border border-emerald-200',
    inactive: 'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-gray-100 text-gray-700 border border-gray-200',
    success: 'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-100 text-emerald-700 border border-emerald-200',
    warning: 'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-orange-100 text-orange-700 border border-orange-200',
    error: 'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-red-100 text-red-700 border border-red-200',
    info: 'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-blue-100 text-blue-700 border border-blue-200',
    purple: 'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-purple-100 text-purple-700 border border-purple-200',
    orange: 'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-orange-100 text-orange-700 border border-orange-200',
    pink: 'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-pink-100 text-pink-700 border border-pink-200',
    blue: 'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-blue-100 text-blue-700 border border-blue-200',
    gray: 'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-gray-100 text-gray-700 border border-gray-200'
  }

  return (
    <span className={`${variants[variant]} ${children ? 'min-w-[75px]' : 'min-w-[40px]'} justify-center text-xs ${className}`}>
      {icon && <span className="text-current">{icon}</span>}
      {children}
    </span>
  )
}
