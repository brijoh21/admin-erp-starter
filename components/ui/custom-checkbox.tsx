'use client'

import React, { useRef, useEffect } from 'react'
import { Check, Minus } from 'phosphor-react'

interface CustomCheckboxProps {
  checked?: boolean
  indeterminate?: boolean
  onChange?: (checked: boolean) => void
  id?: string
  className?: string
}

export function CustomCheckbox({ 
  checked = false, 
  indeterminate = false,
  onChange, 
  id, 
  className = '' 
}: CustomCheckboxProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate
    }
  }, [indeterminate])

  const handleChange = () => {
    onChange?.(!checked)
  }

  const getDisplayState = () => {
    if (indeterminate) return 'indeterminate'
    if (checked) return 'checked'
    return 'unchecked'
  }

  const displayState = getDisplayState()

  return (
    <div className={`relative ${className}`}>
      <input
        ref={inputRef}
        id={id}
        type="checkbox"
        checked={checked}
        onChange={handleChange}
        className="sr-only"
      />
      <label
        htmlFor={id}
        className="cursor-pointer flex items-center justify-center"
      >
        <div className={`
          relative w-5 h-5 rounded-md border-2 transition-all duration-300 ease-in-out
          transform hover:scale-110 active:scale-95
          ${(displayState === 'checked' || displayState === 'indeterminate')
            ? 'bg-gradient-to-br from-blue-500 to-blue-600 border-blue-500 shadow-lg shadow-blue-500/30' 
            : 'bg-white border-gray-300 hover:border-blue-400 hover:shadow-md'
          }
        `}>
          <div className={`
            absolute inset-0 rounded-md transition-all duration-300
            ${(displayState === 'checked' || displayState === 'indeterminate') ? 'opacity-100' : 'opacity-0'}
          `}>
            {displayState === 'indeterminate' ? (
              <Minus 
                size={12} 
                weight="bold"
                className="text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
              />
            ) : (
              <Check 
                size={12} 
                weight="bold"
                className="text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
              />
            )}
          </div>
          {/* Ripple effect */}
          <div className={`
            absolute inset-0 rounded-md bg-blue-400 transition-all duration-500
            ${(displayState === 'checked' || displayState === 'indeterminate') ? 'animate-ping opacity-20' : 'opacity-0'}
          `} />
        </div>
      </label>
    </div>
  )
} 