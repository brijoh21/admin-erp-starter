'use client'

import React, { useState, useRef, useEffect } from 'react';
import { Eye, EyeOff, Info, ChevronDown } from 'lucide-react';

interface SelectOption {
  value: string;
  label: string;
}

interface ModernInputProps {
  label: string;
  type?: 'text' | 'email' | 'tel' | 'password' | 'number' | 'url' | 'date';
  value?: string;
  onChange: (value: string) => void;
  placeholder?: string;
  required?: boolean;
  error?: string;
  disabled?: boolean;
  className?: string;
  icon?: React.ReactNode;
  showPasswordToggle?: boolean;
  infoText?: string;
  // Select-specific props
  options?: SelectOption[];
  searchable?: boolean;
}

export function ModernInput({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  error,
  disabled = false,
  className = '',
  icon,
  showPasswordToggle = false,
  infoText,
  options,
  searchable = true
}: ModernInputProps) {
  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  
  const safeValue = value ?? '';
  const hasValue = safeValue.length > 0;
  const hasPlaceholder = Boolean(placeholder);
  const isSelectMode = Boolean(options);
  const shouldFloat = focused || hasValue || hasPlaceholder || isSelectMode || type === 'date';
  const inputType = type === 'password' && showPassword ? 'text' : type;
  
  // Filter options based on search term
  const filteredOptions = options?.filter(option =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];
  
  // Get display value for select mode
  const displayValue = isSelectMode 
    ? (options?.find(opt => opt.value === safeValue)?.label || '')
    : safeValue;
  
  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchTerm('');
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  const handleSelectOption = (option: SelectOption) => {
    onChange(option.value);
    setIsOpen(false);
    setSearchTerm('');
    inputRef.current?.blur();
  };
  
  const handleInputClick = () => {
    if (isSelectMode) {
      setIsOpen(!isOpen);
      if (searchable) {
        setSearchTerm('');
      }
    }
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!isSelectMode) {
      onChange(e.target.value);
    }
  };
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isSelectMode) return;
    
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setIsOpen(true);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      setSearchTerm('');
    }
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      {/* Icon */}
      {icon && (
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none z-10">
          {icon}
        </div>
      )}
      
      <input
        ref={inputRef}
        type={isSelectMode ? 'text' : inputType}
        value={isSelectMode ? displayValue : safeValue}
        onChange={handleInputChange}
        onClick={handleInputClick}
        onFocus={() => setFocused(true)}
        onBlur={() => !isSelectMode && setFocused(false)}
        onKeyDown={handleKeyDown}
        placeholder={isSelectMode ? (displayValue || placeholder || 'Select an option') : (type === 'date' ? '' : (hasPlaceholder && !hasValue ? placeholder : ''))}
        required={required}
        disabled={disabled}
        readOnly={isSelectMode}
        className={`
          w-full px-4 text-sm text-gray-900 caret-green-600 bg-white/50 border rounded-lg transition-all duration-300 h-12
          focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 focus:shadow-lg focus:shadow-green-500/10
          disabled:bg-gray-50 disabled:text-gray-500 disabled:border-gray-200
          hover:border-green-300 hover:shadow-md hover:shadow-green-500/5
          ${error ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-gray-200'}
          ${shouldFloat ? 'pt-4 pb-2' : 'py-3'}
          ${icon ? 'pl-11' : ''}
          ${showPasswordToggle || isSelectMode ? 'pr-12' : ''}
          ${isSelectMode ? 'cursor-pointer' : ''}
        `}
      />
      
      <label
        className={`
          absolute left-4 transition-all duration-300 pointer-events-none
          ${shouldFloat 
            ? '-top-2 text-xs bg-white/70 px-2 text-gray-600 font-medium' 
            : 'top-1/2 -translate-y-1/2 text-sm text-gray-400'
          }
          ${focused || isOpen ? 'text-green-600' : ''}
          ${error ? 'text-red-500' : ''}
          ${icon ? 'left-9' : ''}
        `}
      >
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      
      {/* Info icon inside input on the right */}
      {infoText && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            setShowInfo(!showInfo);
          }}
          className={`absolute inset-y-0 flex items-center text-green-500 hover:text-green-600 transition-colors pointer-events-auto ${
            isSelectMode ? 'right-10' : (showPasswordToggle ? 'right-10' : 'right-3')
          }`}
        >
          <Info className="h-4 w-4" />
        </button>
      )}
      
      {/* Password toggle */}
      {showPasswordToggle && type === 'password' && !isSelectMode && (
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
        >
          {showPassword ? (
            <EyeOff className="h-5 w-5" />
          ) : (
            <Eye className="h-5 w-5" />
          )}
        </button>
      )}
      
      {/* Select dropdown arrow */}
      {isSelectMode && (
        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
          <ChevronDown className={`h-5 w-5 text-gray-400 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`} />
        </div>
      )}
      
      {/* Dropdown menu */}
      {isSelectMode && isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-60 overflow-hidden">
          {/* Search bar inside dropdown */}
          {searchable && (
            <div className="p-3 border-b border-gray-200">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search options..."
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          )}
          
          {/* Options list */}
          <div className="max-h-48 overflow-y-auto">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleSelectOption(option)}
                  className={`
                    w-full px-4 py-3 text-left text-sm hover:bg-green-50 transition-colors
                    ${option.value === safeValue ? 'bg-green-100 text-green-700' : 'text-gray-700'}
                  `}
                >
                  {option.label}
                </button>
              ))
            ) : (
              <div className="px-4 py-3 text-sm text-gray-500">
                {searchTerm ? 'No results found' : 'No options available'}
              </div>
            )}
          </div>
        </div>
      )}
      
      {error && (
        <p className="mt-1 text-xs text-red-500">{error}</p>
      )}
      
      {/* Info bubble */}
      {showInfo && infoText && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-gray-900 text-white text-xs rounded-lg p-2 z-50 shadow-lg">
          {infoText}
        </div>
      )}
    </div>
  );
}

interface ModernButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function ModernButton({
  children,
  onClick,
  type = 'button',
  disabled = false,
  loading = false,
  variant = 'primary',
  size = 'md',
  className = ''
}: ModernButtonProps) {
  const baseClasses = `
    group relative overflow-hidden rounded-lg font-medium transition-all duration-300
    transform hover:scale-[1.02] active:scale-[0.98]
    disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100
    before:absolute before:inset-0 before:bg-white/20 
    before:translate-x-[-100%] hover:before:translate-x-[100%]
    before:transition-transform before:duration-700
    before:pointer-events-none
  `;

  const variantClasses = {
    primary: `
      bg-green-600 hover:bg-green-700 active:bg-green-800 text-white
      hover:shadow-lg hover:shadow-green-500/20
    `,
    secondary: `
      bg-gray-600 hover:bg-gray-700 active:bg-gray-800 text-white
      hover:shadow-lg hover:shadow-gray-500/20
    `,
    outline: `
      bg-transparent border-2 border-green-600 text-green-600
      hover:bg-green-600 hover:text-white
      hover:shadow-lg hover:shadow-green-500/20
    `
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm h-10',
    md: 'px-6 py-3 text-base h-12',
    lg: 'px-8 py-4 text-lg h-14'
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        ${baseClasses}
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${className}
      `}
    >
      <span className="relative flex items-center justify-center gap-2 w-full">
        {loading ? (
          <>
            <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            <span>Loading...</span>
          </>
        ) : (
          children
        )}
      </span>
    </button>
  );
}
