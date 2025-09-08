'use client'

import React, { useRef } from 'react'

interface CustomRadioProps {
  checked?: boolean
  onChange?: (checked: boolean) => void
  id?: string
  className?: string
}

export function CustomRadio({
  checked = false,
  onChange,
  id,
  className = ''
}: CustomRadioProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleChange = () => {
    onChange?.(!checked)
  }

  return (
    <div className={`relative ${className}`} style={{ minWidth: 28, minHeight: 28 }}>
      <input
        ref={inputRef}
        id={id}
        type="radio"
        checked={checked}
        onChange={handleChange}
        className="sr-only"
      />
      <label
        htmlFor={id}
        className="cursor-pointer flex items-center justify-center"
      >
        <div className={`
          relative w-7 h-7 rounded-full border-2 transition-all duration-300 ease-in-out
          transform hover:scale-110 active:scale-95
          ${checked
            ? 'bg-gradient-to-br from-orange-500 to-orange-600 border-orange-500 shadow-lg shadow-orange-500/30'
            : 'bg-white border-gray-300 hover:border-orange-400 hover:shadow-md'}
        `}>
          <div className={`
            absolute inset-0 rounded-full flex items-center justify-center transition-all duration-300
            ${checked ? 'opacity-100' : 'opacity-0'}
          `}>
            <div className="w-3 h-3 rounded-full bg-white border-2 border-orange-600 mx-auto my-auto" style={{ background: checked ? '#fff' : 'transparent' }} />
          </div>
          {/* Ripple effect */}
          <div className={`
            absolute inset-0 rounded-full bg-orange-400 transition-all duration-500
            ${checked ? 'animate-ping opacity-20' : 'opacity-0'}
          `} />
        </div>
      </label>
    </div>
  )
} 