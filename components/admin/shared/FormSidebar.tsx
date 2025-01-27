'use client'

import BaseSidebar from './BaseSidebar'

interface FormSidebarProps {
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

export default function FormSidebar({
  isOpen,
  onClose,
  title,
  subtitle,
  children,
  isSubmitting,
  onSubmit,
  submitLabel,
  showSubmitButton
}: FormSidebarProps) {
  return (
    <BaseSidebar
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      subtitle={subtitle}
      isSubmitting={isSubmitting}
      onSubmit={onSubmit}
      submitLabel={submitLabel}
      showSubmitButton={showSubmitButton}
    >
      {children}
    </BaseSidebar>
  )
} 