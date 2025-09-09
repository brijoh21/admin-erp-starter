'use client'

import { useState } from 'react'

interface SwitchProps {
  checked: boolean
  onChange: (checked: boolean) => void
  disabled?: boolean
  size?: 'sm' | 'md' | 'lg'
  color?: 'green' | 'blue' | 'purple' | 'orange'
  className?: string
}

// Match the BHRMS switch visual and API (ON/OFF labels, sizes, smooth thumb)
export default function Switch({
  checked,
  onChange,
  disabled = false,
  size = 'md',
  color = 'green',
  className = ''
}: SwitchProps) {
  const [isPressed, setIsPressed] = useState(false)

  const sizeClasses = {
    sm: { track: 'w-14 h-7', thumb: 'w-6 h-6', translate: 'translate-x-7', text: 'text-[11px]' },
    md: { track: 'w-16 h-8', thumb: 'w-7 h-7', translate: 'translate-x-8', text: 'text-xs' },
    lg: { track: 'w-20 h-10', thumb: 'w-9 h-9', translate: 'translate-x-10', text: 'text-sm' }
  } as const

  const colorClasses = {
    green: { on: 'bg-green-500', off: 'bg-gray-300' },
    blue: { on: 'bg-blue-500', off: 'bg-gray-300' },
    purple: { on: 'bg-purple-500', off: 'bg-gray-300' },
    orange: { on: 'bg-orange-500', off: 'bg-gray-300' }
  } as const

  const currentSize = sizeClasses[size]
  const currentColor = colorClasses[color]

  return (
    <div className={`inline-flex items-center ${className}`}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => { if (!disabled) onChange(!checked) }}
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        onMouseLeave={() => setIsPressed(false)}
        className={`relative inline-flex ${currentSize.track} rounded-full transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:shadow-lg active:scale-95'} ${checked ? currentColor.on : currentColor.off} shadow-inner`}
      >
        {/* ON label */}
        <span className={`absolute left-2 top-1/2 -translate-y-1/2 font-bold text-white ${currentSize.text} transition-opacity duration-300 ${checked ? 'opacity-100' : 'opacity-0'}`}>ON</span>
        {/* OFF label */}
        <span className={`absolute right-2 top-1/2 -translate-y-1/2 font-bold text-gray-600 ${currentSize.text} transition-opacity duration-300 ${!checked ? 'opacity-100' : 'opacity-0'}`}>OFF</span>

        {/* Thumb */}
        <span
          className={`${currentSize.thumb} pointer-events-none inline-block rounded-full bg-white shadow-lg border border-gray-200 transition-all duration-500 ease-out transform top-0.5 absolute ${checked ? currentSize.translate : 'translate-x-0.5'} ${isPressed && !disabled ? 'scale-110' : ''} drop-shadow-md ${checked ? 'shadow-green-200' : 'shadow-gray-200'}`}
          style={{ transition: 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s ease-in-out' }}
        />
      </button>
    </div>
  )
}
