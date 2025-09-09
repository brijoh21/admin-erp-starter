'use client'

import React, { useState, ReactNode, useMemo, useCallback, useEffect, useRef } from 'react'
import { 
  MagnifyingGlass, 
  Plus, 
  Lightning, 
  CaretLeft, 
  CaretRight,
  FunnelSimple,
  FileXls,
  FileCsv,
  CaretDown,
  Upload,
  Download,
  Printer,
  Eye,
  Pencil,
  Trash
} from 'phosphor-react'
import { CustomCheckbox } from '@/components/ui/custom-checkbox';
// import { ActionMenu, ActionMenuItem } from '@/components/common/ActionMenu';

// Simple debounce function
function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): T & { cancel: () => void } {
  let timeout: NodeJS.Timeout | null = null;

  const debounced = ((...args: any[]) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  }) as T & { cancel: () => void };

  debounced.cancel = () => {
    if (timeout) {
      clearTimeout(timeout);
      timeout = null;
    }
  };

  return debounced;
}

interface Column<T> {
  accessor: keyof T | 'actions'
  header: string | (() => ReactNode)
  cell?: (item: T, index?: number) => ReactNode
  width?: string
  minWidth?: string
  maxWidth?: string
  align?: 'left' | 'center' | 'right'
  sortable?: boolean
  sticky?: 'left' | 'right' | boolean
  hideOnMobile?: boolean
  priority?: number // Higher number = higher priority to show
}

interface TableProps<T> {
  columns: Column<T>[]
  data: T[]
  onRowClick?: (item: T) => void
  showSearch?: boolean
  searchPlaceholder?: string
  searchValue?: string // NEW: Allow parent to control search input value
  onSearch?: (query: string) => void
  showFilters?: boolean
  onFilter?: () => void
  showAddButton?: boolean
  addButtonLabel?: string
  onAdd?: () => void
  // Export buttons
  showExportButtons?: boolean
  onExportExcel?: () => void
  onExportCSV?: () => void
  onPrint?: () => void
  // Import functionality
  showImportButton?: boolean
  onImportCSV?: () => void
  onDownloadSample?: () => void
  showApplyImport?: boolean
  onApplyImport?: () => void
  importedFileName?: string
  // Dual CTA buttons
  primaryCTA?: {
    label: string
    onClick: () => void
    disabled?: boolean
    icon?: ReactNode
    actionType?: 'checkin' | 'checkout' | 'disabled'
  }
  secondaryCTA?: {
    label: string
    onClick: () => void
    disabled?: boolean
    icon?: ReactNode
    actionType?: 'checkin' | 'checkout' | 'disabled'
  }
  // Date range filter
  showDateFilter?: boolean
  dateFilter?: {
    startDate?: string
    endDate?: string
    onDateChange: (startDate: string, endDate: string) => void
    label?: string
  }
  customFilter?: {
    component: ReactNode
  }
  pagination?: {
    currentPage: number
    totalPages: number
    totalItems: number
    itemsPerPage: number
    onPageChange: (page: number) => void
    onItemsPerPageChange?: (itemsPerPage: number) => void
    itemsPerPageOptions?: number[]
  }
  loading?: boolean
  emptyMessage?: string
  className?: string
  showRowSelector?: boolean
  showSerialNumber?: boolean // NEW: show SL/SR column even if no row selector
  rowIdAccessor?: keyof T
  onSelectionChange?: (selected: Set<string>) => void
  actions?: Array<{
    icon: ReactNode
    label: string
    onClick: (row: T) => void
    color?: string
    show?: (row: T) => boolean
  }> // NEW: standardized actions column
  onSort?: (accessor: keyof T) => void
  sortColumn?: keyof T
  sortDirection?: 'asc' | 'desc'
  // Legacy props for backward compatibility
  customActionButton?: {
    label: string
    onClick: () => void
    disabled?: boolean
    icon?: ReactNode
    actionType?: 'checkin' | 'checkout' | 'disabled'
  }
  itemsPerPageOptions?: number[]
  onItemsPerPageChange?: (itemsPerPage: number) => void
  showItemsPerPageFilter?: boolean
  horizontalScroll?: boolean
  tableMinWidth?: string
  responsiveBreakpoint?: 'sm' | 'md' | 'lg' | 'xl'
}

// Reusable Table Components for other parts of the app
interface ReusableTableColumn {
  key: string;
  label: string;
  className?: string;
}

interface ReusableTableProps {
  columns: ReusableTableColumn[];
  children: React.ReactNode;
  className?: string;
}

interface TableBodyProps {
  children: React.ReactNode;
}

interface TableRowProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

interface TableCellProps {
  children: React.ReactNode;
  className?: string;
}

// Modern Avatar Component
interface AvatarProps {
  src?: string;
  name: string;
  size?: 'sm' | 'md' | 'lg';
}

function Avatar({ src, name, size = 'md' }: AvatarProps) {
  const sizeClasses = {
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base'
  };

  // Handle undefined/null name gracefully
  const safeName = name || 'Unknown';

  // Generate a color based on the name
  const colors = [
    'bg-blue-500',
    'bg-green-500', 
    'bg-purple-500',
    'bg-pink-500',
    'bg-indigo-500',
    'bg-yellow-500',
    'bg-red-500',
    'bg-teal-500'
  ];
  
  const colorIndex = safeName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % colors.length;
  const bgColor = colors[colorIndex];

  const initials = safeName
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  if (src) {
    return (
      <img
        src={src}
        alt={safeName}
        className={`${sizeClasses[size]} rounded-full object-cover`}
      />
    );
  }

  return (
    <div className={`${sizeClasses[size]} ${bgColor} rounded-full flex items-center justify-center text-white font-semibold`}>
      {initials}
    </div>
  );
}


// Filter Dropdown Component
function FilterDropdown({ onFilter }: { onFilter?: () => void }) {
  const [isOpen, setIsOpen] = useState(false);

  const filterOptions = [
    'Filter by Category',
    'Filter by Status', 
    'Filter by Type',
    'Clear Filters'
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="h-11 px-4 bg-gray-50 border border-gray-200 rounded-lg flex items-center gap-2 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors duration-200"
      >
        <FunnelSimple size={16} />
        Filter
        <CaretDown size={14} className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      
      {isOpen && (
        <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
          {filterOptions.map((option, index) => (
            <button
              key={index}
              onClick={() => {
                onFilter?.();
                setIsOpen(false);
              }}
              className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors duration-200"
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// Items Per Page Dropdown Component
interface ItemsPerPageDropdownProps {
  currentItemsPerPage: number
  options: number[]
  onItemsPerPageChange?: (itemsPerPage: number) => void
}

function ItemsPerPageDropdown({ 
  currentItemsPerPage, 
  options, 
  onItemsPerPageChange 
}: ItemsPerPageDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleOptionSelect = (option: number) => {
    onItemsPerPageChange?.(option)
    setIsOpen(false)
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-gray-700 whitespace-nowrap">Rows per page:</span>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 rounded-lg hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 min-w-[80px] justify-between"
        >
          <span className="text-sm font-medium text-gray-900">{currentItemsPerPage}</span>
          <CaretDown size={14} className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Dropdown menu */}
      {isOpen && (
        <div className="absolute bottom-full right-0 mb-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 w-full">
          {options.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => handleOptionSelect(option)}
              className={`
                w-full px-4 py-2 text-left text-sm hover:bg-blue-50 transition-colors text-gray-700
                ${option === currentItemsPerPage ? 'bg-blue-100 text-blue-700 font-medium' : ''}
                first:rounded-t-lg last:rounded-b-lg
              `}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// Main Table Component (updated with all improvements)
export default function Table<T>({
  columns,
  data,
  onRowClick,
  showSearch = true,
  searchPlaceholder = "Search...",
  searchValue,
  onSearch,
  showFilters = true,
  onFilter,
  showAddButton = true,
  addButtonLabel = "Add member",
  onAdd,
  // Export buttons
  showExportButtons = false,
  onExportExcel,
  onExportCSV,
  onPrint,
  // Import functionality
  showImportButton = false,
  onImportCSV,
  onDownloadSample,
  showApplyImport = false,
  onApplyImport,
  importedFileName,
  // Dual CTA buttons
  primaryCTA,
  secondaryCTA,
  // Date range filter
  showDateFilter = false,
  dateFilter,
  customFilter,
  pagination,
  loading = false,
  emptyMessage = "No data available",
  className = '',
  showRowSelector = false,
  showSerialNumber = false,
  rowIdAccessor = 'id' as keyof T,
  onSelectionChange,
  actions,
  onSort,
  sortColumn,
  sortDirection,
  // Legacy props for backward compatibility
  customActionButton,
  itemsPerPageOptions = [25, 50, 100, 250, 500],
  onItemsPerPageChange,
  showItemsPerPageFilter = false,
  horizontalScroll = true,
  tableMinWidth = 'min-w-full',
  responsiveBreakpoint = 'md'
}: TableProps<T>) {
  const [searchQuery, setSearchQuery] = useState(searchValue || '');
  const [showImportDropdown, setShowImportDropdown] = useState(false);

  // Selection state when row selector enabled
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set())

  // Responsive columns filtering
  const getVisibleColumns = () => {
    if (typeof window === 'undefined') return columns
    
    const breakpoints = {
      sm: 640,
      md: 768, 
      lg: 1024,
      xl: 1280
    }
    
    const currentWidth = window.innerWidth
    const breakpoint = breakpoints[responsiveBreakpoint]
    
    if (currentWidth >= breakpoint) {
      return columns
    }
    
    // On mobile, show columns based on priority and hideOnMobile flag
    return columns
      .filter(col => !col.hideOnMobile)
      .sort((a, b) => (b.priority || 0) - (a.priority || 0))
      .slice(0, 3) // Show max 3 columns on mobile
  }
  
  const [visibleColumns, setVisibleColumns] = React.useState(() => getVisibleColumns())
  
  React.useEffect(() => {
    const handleResize = () => {
      setVisibleColumns(getVisibleColumns())
    }
    
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [columns, responsiveBreakpoint])

  // Sync search input with parent searchValue prop
  useEffect(() => {
    setSearchQuery(searchValue || '');
  }, [searchValue]);

  // Debounced search function
  const debouncedSearch = useCallback(
    debounce((query: string) => {
      onSearch?.(query);
    }, 500),
    [onSearch]
  );

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    debouncedSearch(value);
  };

  // Cleanup debounced function on unmount
  useEffect(() => {
    return () => {
      debouncedSearch.cancel();
    };
  }, [debouncedSearch]);

  const handleRowSelect = (rowId: string, checked: boolean) => {
    const newSet = new Set(selectedRows)
    if (checked) newSet.add(rowId)
    else newSet.delete(rowId)
    setSelectedRows(newSet)
    onSelectionChange?.(newSet)
  }

  const handleRowSelectToggle = (rowId: string) => {
    const isSelected = selectedRows.has(rowId)
    handleRowSelect(rowId, !isSelected)
  }

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      const all = new Set<string>(
        data.map((d) => String((d as any)[rowIdAccessor as string]))
      )
      setSelectedRows(all)
      onSelectionChange?.(all)
    } else {
      setSelectedRows(new Set())
      onSelectionChange?.(new Set())
    }
  }

  // Table cell base class
  const baseCellClass = "px-3 py-3 border-r border-gray-100";

  // Build internal column list with useMemo
  const internalColumns = useMemo(() => {
    const cols: Column<T>[] = [];

    if (showRowSelector || showSerialNumber) {
      cols.push({
        accessor: 'sl' as any,
        sticky: 'left',
        priority: 10, // High priority - always show
        cell: (item: T, index?: number) => {
          const serial = (pagination ? (pagination.currentPage - 1) * pagination.itemsPerPage : 0) + (index || 0) + 1
          const rowId = String((item as any)[rowIdAccessor as string])
          const isSelected = selectedRows.has(rowId)
          return (
            <div 
              className={`flex items-center gap-2 cursor-pointer py-1 px-2 rounded transition-colors ${
                showRowSelector ? 'hover:bg-blue-50' : ''
              }`}
              onClick={(e) => {
                if (showRowSelector) {
                  e.preventDefault()
                  e.stopPropagation()
                  handleRowSelectToggle(rowId)
                }
              }}
            >
              {showRowSelector && (
                <CustomCheckbox
                  checked={isSelected}
                  onChange={(checked) =>
                    handleRowSelect(rowId, checked)
                  }
                />
              )}
              <span className="text-sm font-medium text-gray-500">{serial}</span>
            </div>
          )
        },
        header: () => (
          <div 
            className={`flex items-center gap-2 ${
              showRowSelector ? 'cursor-pointer py-1 px-2 rounded hover:bg-blue-50 transition-colors' : ''
            }`}
            onClick={(e) => {
              if (showRowSelector) {
                e.preventDefault()
                e.stopPropagation()
                const allSelected = selectedRows.size === data.length && data.length > 0
                handleSelectAll(!allSelected)
              }
            }}
          >
            {showRowSelector && (
              <CustomCheckbox
                checked={selectedRows.size === data.length && data.length > 0}
                indeterminate={selectedRows.size > 0 && selectedRows.size < data.length}
                onChange={handleSelectAll}
              />
            )}
            <span className="text-sm font-medium text-gray-500">SL</span>
          </div>
        )
      });
    }

    cols.push(...visibleColumns);

    if (actions && actions.length > 0) {
      cols.push({
        accessor: 'actions' as any,
        header: 'Actions',
        sticky: 'right',
        priority: 1, // Lowest priority
        cell: (row: T) => (
          <div className="flex items-center space-x-1">
            {actions.map((action, idx) => {
              if (action.show && !action.show(row)) return null;
              return (
                <button
                  key={action.label + idx}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    try {
                      action.onClick(row);
                    } catch (error) {
                      console.error('Error in action click handler:', error);
                    }
                  }}
                  className="p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                  title={action.label}
                  type="button"
                >
                  {action.icon}
                </button>
              );
            })}
          </div>
        ),
      });
    }

    return cols;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visibleColumns, actions, showRowSelector, showSerialNumber, data, selectedRows]);

  if (loading) {
    return (
      <div className="h-full flex flex-col bg-white w-full max-w-full overflow-hidden">
        {/* Header Skeleton */}
        <div className="bg-gradient-to-r from-white via-gray-50/80 to-white p-5 border-b border-gray-200/60 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {/* Search bar skeleton */}
              <div className="h-11 w-[320px] bg-gray-200 rounded-lg animate-pulse" />
              
              {/* Filter and export buttons skeleton */}
              <div className="flex items-center gap-2">
                <div className="h-11 w-20 bg-gray-200 rounded-lg animate-pulse" />
                <div className="h-11 w-11 bg-gray-200 rounded-lg animate-pulse" />
                <div className="h-11 w-11 bg-gray-200 rounded-lg animate-pulse" />
              </div>
            </div>
            
            {/* Add button skeleton */}
            <div className="h-11 w-40 bg-gray-200 rounded-lg animate-pulse" />
          </div>
        </div>

        {/* Table Container Skeleton */}
        <div className="flex-1 overflow-hidden w-full relative">
          <div className="h-full overflow-auto w-full max-w-full pb-20">
            <table className="min-w-full table-auto">
              {/* Table Header Skeleton */}
              <thead className="sticky top-0 z-10 bg-white">
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-4 py-4 w-20 border-r border-gray-200">
                    <div className="h-4 bg-gray-200 rounded animate-pulse" />
                  </th>
                  <th className="px-4 py-4 w-64 border-r border-gray-200">
                    <div className="h-4 bg-gray-200 rounded animate-pulse" />
                  </th>
                  <th className="px-4 py-4 w-40 border-r border-gray-200">
                    <div className="h-4 bg-gray-200 rounded animate-pulse" />
                  </th>
                  <th className="px-4 py-4 w-36 border-r border-gray-200">
                    <div className="h-4 bg-gray-200 rounded animate-pulse" />
                  </th>
                  <th className="px-4 py-4 w-48 border-r border-gray-200">
                    <div className="h-4 bg-gray-200 rounded animate-pulse" />
                  </th>
                  <th className="px-4 py-4 w-52 border-r border-gray-200">
                    <div className="h-4 bg-gray-200 rounded animate-pulse" />
                  </th>
                  <th className="px-4 py-4 w-32 text-right border-r border-gray-200">
                    <div className="h-4 bg-gray-200 rounded animate-pulse ml-auto" />
                  </th>
                  <th className="px-4 py-4 w-32 text-right border-r border-gray-200">
                    <div className="h-4 bg-gray-200 rounded animate-pulse ml-auto" />
                  </th>
                  <th className="px-4 py-4 w-32 text-right border-r border-gray-200">
                    <div className="h-4 bg-gray-200 rounded animate-pulse ml-auto" />
                  </th>
                  <th className="px-4 py-4 w-40">
                    <div className="h-4 bg-gray-200 rounded animate-pulse" />
                  </th>
                </tr>
              </thead>
              
              {/* Table Body Skeleton */}
              <tbody className="bg-white divide-y divide-gray-100">
                {Array.from({ length: 10 }).map((_, i) => (
                  <tr key={i} className="group border-b border-gray-100">
                    {/* SL Column */}
                    <td className="px-4 py-4 whitespace-nowrap border-r border-gray-100">
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 bg-gray-200 rounded animate-pulse" />
                        <div className="text-sm font-bold text-gray-200 animate-pulse">00</div>
                      </div>
                    </td>
                    
                                    {/* Name Details Column */}
                <td className="px-4 py-4 whitespace-nowrap border-r border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-200 rounded-full animate-pulse" />
                    <div className="space-y-2">
                      <div className="h-4 bg-gray-200 rounded animate-pulse w-32" />
                      <div className="h-3 bg-gray-200 rounded animate-pulse w-20" />
                    </div>
                  </div>
                </td>

                {/* Code Column */}
                <td className="px-4 py-4 whitespace-nowrap border-r border-gray-100">
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-200 rounded animate-pulse w-24" />
                    <div className="h-3 bg-gray-200 rounded animate-pulse w-16" />
                  </div>
                </td>
                    
                    {/* Type Column */}
                    <td className="px-4 py-4 whitespace-nowrap border-r border-gray-100">
                      <div className="h-6 bg-gray-200 rounded-full animate-pulse w-20" />
                    </td>
                    
                    {/* Guardian Info Column */}
                    <td className="px-4 py-4 whitespace-nowrap border-r border-gray-100">
                      <div className="space-y-2">
                        <div className="h-4 bg-gray-200 rounded animate-pulse w-28" />
                        <div className="h-3 bg-gray-200 rounded animate-pulse w-24" />
                      </div>
                    </td>
                    
                    {/* Date Registered Column */}
                    <td className="px-4 py-4 whitespace-nowrap border-r border-gray-100">
                      <div className="h-4 bg-gray-200 rounded animate-pulse w-20" />
                    </td>
                    
                    {/* Tuition Fee Column */}
                    <td className="px-4 py-4 whitespace-nowrap text-right border-r border-gray-100">
                      <div className="h-4 bg-gray-200 rounded animate-pulse w-20 ml-auto" />
                    </td>
                    
                    {/* Paid Amount Column */}
                    <td className="px-4 py-4 whitespace-nowrap text-right border-r border-gray-100">
                      <div className="h-4 bg-gray-200 rounded animate-pulse w-20 ml-auto" />
                    </td>
                    
                    {/* Balance Column */}
                    <td className="px-4 py-4 whitespace-nowrap text-right border-r border-gray-100">
                      <div className="h-4 bg-gray-200 rounded animate-pulse w-20 ml-auto" />
                    </td>
                    
                    {/* Actions Column */}
                    <td className="px-4 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-blue-100 rounded-lg animate-pulse" />
                        <div className="w-8 h-8 bg-green-100 rounded-lg animate-pulse" />
                        <div className="w-8 h-8 bg-purple-100 rounded-lg animate-pulse" />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination Skeleton */}
          <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-4 flex items-center justify-between z-30 shadow-lg h-20">
            <div className="h-4 bg-gray-200 rounded animate-pulse w-48" />
            <div className="flex items-center gap-2">
              <div className="h-8 w-20 bg-gray-200 rounded animate-pulse" />
              <div className="flex items-center gap-1">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="h-8 w-8 bg-gray-200 rounded animate-pulse" />
                ))}
              </div>
              <div className="h-8 w-16 bg-gray-200 rounded animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`h-full flex flex-col bg-white ${className}`}>
      {/* Modern Header */}
      <div className="bg-gradient-to-r from-white via-gray-50/80 to-white p-5 border-b border-gray-200/60 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {showSearch && (
              <div className="relative group">
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10">
                  <MagnifyingGlass 
                    size={20} 
                    weight="bold"
                    className="text-gray-500 group-hover:text-blue-500 transition-all duration-300 transform group-hover:scale-110 group-focus-within:scale-110 group-focus-within:text-blue-600"
                  />
                </div>
                <input
                  type="text"
                  placeholder={searchPlaceholder}
                  value={searchQuery}
                  onChange={handleSearch}
                  className="h-11 w-[320px] pl-12 pr-4 bg-white/90 backdrop-blur-sm rounded-lg border border-gray-300/60 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 hover:border-gray-400/80 transition-all duration-300 text-gray-700 placeholder-gray-400 transform hover:scale-[1.01] focus:scale-[1.01]"
                />
              </div>
            )}

            {/* Items Per Page Filter - Right after Search */}
            {showItemsPerPageFilter && pagination && (
              <ItemsPerPageDropdown
                currentItemsPerPage={pagination.itemsPerPage}
                options={itemsPerPageOptions}
                onItemsPerPageChange={onItemsPerPageChange}
              />
            )}

            {/* Date Range Filter */}
            {showDateFilter && dateFilter && (
              <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-lg border border-gray-300/60 px-3 py-2">
                <span className="text-sm font-medium text-gray-700">{dateFilter.label || 'Date Range'}:</span>
                <input
                  type="date"
                  value={dateFilter.startDate || ''}
                  onChange={(e) => dateFilter.onDateChange(e.target.value, dateFilter.endDate || '')}
                  className="px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <span className="text-gray-500">to</span>
                <input
                  type="date"
                  value={dateFilter.endDate || ''}
                  onChange={(e) => dateFilter.onDateChange(dateFilter.startDate || '', e.target.value)}
                  className="px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            )}

            {/* Custom Filter Component - After Date Filter */}
            {customFilter && customFilter.component}
            
            {/* Export and Other Buttons */}
            <div className="flex items-center gap-2">
              {/* Filter Button */}
              {showFilters && (
                <button
                  onClick={onFilter}
                  className="h-11 w-11 hover:bg-blue-600 rounded-lg transition-all duration-200 bg-gray-50 border border-gray-200 flex items-center justify-center group hover:border-blue-600 hover:shadow-xl"
                  title="Filters"
                >
                  <FunnelSimple size={18} className="text-gray-600 group-hover:text-white transition-colors duration-200" />
                </button>
              )}

              {/* Excel Export Button */}
              {(showExportButtons || onExportExcel) && onExportExcel && (
                <button
                  onClick={onExportExcel}
                  className="h-11 w-11 hover:bg-green-600 rounded-lg transition-all duration-200 bg-gray-50 border border-gray-200 flex items-center justify-center group hover:border-green-600 hover:shadow-xl"
                  title="Export to Excel"
                >
                  <FileXls size={18} className="text-gray-600 group-hover:text-white transition-colors duration-200" />
                </button>
              )}

              {/* CSV Export Button */}
              {(showExportButtons || onExportCSV) && onExportCSV && (
                <button
                  onClick={onExportCSV}
                  className="h-11 w-11 hover:bg-orange-600 rounded-lg transition-all duration-200 bg-gray-50 border border-gray-200 flex items-center justify-center group hover:border-orange-600 hover:shadow-xl"
                  title="Export to CSV"
                >
                  <FileCsv size={18} className="text-gray-600 group-hover:text-white transition-colors duration-200" />
                </button>
              )}

              {/* Print Button */}
              {(showExportButtons || onPrint) && onPrint && (
                <button
                  onClick={onPrint}
                  className="h-11 w-11 hover:bg-purple-600 rounded-lg transition-all duration-200 bg-gray-50 border border-gray-200 flex items-center justify-center group hover:border-purple-600 hover:shadow-xl"
                  title="Print"
                >
                  <Printer size={18} className="text-gray-600 group-hover:text-white transition-colors duration-200" />
                </button>
              )}

              {/* Import CSV Button */}
              {(showImportButton || onImportCSV) && onImportCSV && (
                <button
                  onClick={onImportCSV}
                  className="h-11 px-4 hover:bg-blue-700 rounded-lg transition-all duration-200 bg-blue-600 border border-blue-600 flex items-center justify-center gap-2 group hover:shadow-xl transform hover:scale-105 active:scale-95 text-white"
                  title="Import CSV"
                >
                  <Upload size={18} className="text-white transition-colors duration-200" />
                  <span className="text-sm font-medium">Import</span>
                </button>
              )}

              {/* Primary CTA Button */}
              {primaryCTA && (
                <button
                  onClick={primaryCTA.onClick}
                  disabled={primaryCTA.disabled}
                  className={`h-11 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 border font-medium text-sm transform ${
                    primaryCTA.disabled 
                      ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                      : primaryCTA.actionType === 'checkin'
                      ? 'bg-green-600 hover:bg-green-700 text-white border-green-600 hover:border-green-700 hover:shadow-xl hover:shadow-green-200 hover:scale-105 active:scale-95'
                      : primaryCTA.actionType === 'checkout'
                      ? 'bg-red-600 hover:bg-red-700 text-white border-red-600 hover:border-red-700 hover:shadow-xl hover:shadow-red-200 hover:scale-105 active:scale-95'
                      : 'bg-blue-600 hover:bg-blue-700 text-white border-blue-600 hover:border-blue-700 hover:shadow-xl hover:scale-105 active:scale-95'
                  }`}
                  title={primaryCTA.label}
                >
                  {primaryCTA.icon}
                  <span>{primaryCTA.label}</span>
                </button>
              )}

              {/* Secondary CTA Button */}
              {secondaryCTA && (
                <button
                  onClick={secondaryCTA.onClick}
                  disabled={secondaryCTA.disabled}
                  className={`h-11 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 border font-medium text-sm transform ${
                    secondaryCTA.disabled 
                      ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                      : secondaryCTA.actionType === 'checkin'
                      ? 'bg-gray-50 hover:bg-green-50 text-green-700 border-green-200 hover:border-green-300 hover:shadow-lg hover:scale-105 active:scale-95'
                      : secondaryCTA.actionType === 'checkout'
                      ? 'bg-gray-50 hover:bg-red-50 text-red-700 border-red-200 hover:border-red-300 hover:shadow-lg hover:scale-105 active:scale-95'
                      : 'bg-gray-50 hover:bg-blue-50 text-blue-700 border-blue-200 hover:border-blue-300 hover:shadow-lg hover:scale-105 active:scale-95'
                  }`}
                  title={secondaryCTA.label}
                >
                  {secondaryCTA.icon}
                  <span>{secondaryCTA.label}</span>
                </button>
              )}

              {/* Legacy Custom Action Button */}
              {customActionButton && (
                <button
                  onClick={customActionButton.onClick}
                  disabled={customActionButton.disabled}
                  className={`h-11 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 border font-medium text-sm transform ${
                    customActionButton.disabled 
                      ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                      : customActionButton.actionType === 'checkin'
                      ? 'bg-green-600 hover:bg-green-700 text-white border-green-600 hover:border-green-700 hover:shadow-xl hover:shadow-green-200 hover:scale-105 active:scale-95'
                      : customActionButton.actionType === 'checkout'
                      ? 'bg-red-600 hover:bg-red-700 text-white border-red-600 hover:border-red-700 hover:shadow-xl hover:shadow-red-200 hover:scale-105 active:scale-95'
                      : 'bg-blue-600 hover:bg-blue-700 text-white border-blue-600 hover:border-blue-700 hover:shadow-xl hover:scale-105 active:scale-95'
                  }`}
                  title={customActionButton.label}
                >
                  {customActionButton.icon}
                  <span>{customActionButton.label}</span>
                </button>
              )}

            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {showApplyImport && (
              <button
                onClick={onApplyImport}
                className="group h-11 px-6 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white rounded-lg flex items-center gap-3 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95 relative overflow-hidden border border-blue-500/50 before:absolute before:inset-0 before:bg-blue-400/20 before:translate-x-[-100%] hover:before:translate-x-[100%] before:transition-transform before:duration-700 before:pointer-events-none"
              >
                <Upload size={18} weight="bold" className="transform transition-all duration-300 group-hover:rotate-12 group-hover:scale-110 relative z-10" />
                <span className="text-sm font-semibold relative z-10">Apply Import</span>
                {importedFileName && (
                  <span className="text-xs text-blue-200 relative z-10">({importedFileName})</span>
                )}
              </button>
            )}
            {showAddButton && (
              <button
                onClick={onAdd}
                className="group h-11 px-6 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white rounded-lg flex items-center gap-3 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95 relative overflow-hidden border border-green-500/50 before:absolute before:inset-0 before:bg-green-400/20 before:translate-x-[-100%] hover:before:translate-x-[100%] before:transition-transform before:duration-700 before:pointer-events-none"
              >
                <Plus size={18} weight="bold" className="transform transition-all duration-300 group-hover:rotate-180 group-hover:scale-110 relative z-10" />
                <span className="text-sm font-semibold relative z-10">{addButtonLabel}</span>
                <Lightning size={14} weight="fill" className="text-green-200 animate-pulse relative z-10" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Table Container - Full height with internal scroll */}
      <div className="flex-1 overflow-hidden w-full relative" style={{ minHeight: '400px' }}>
        <div className={`h-full pb-16 ${horizontalScroll ? 'overflow-auto' : 'overflow-y-auto overflow-x-hidden'} w-full`} style={{ minHeight: '400px' }}>
          <table className="w-full" style={{ 
            tableLayout: 'auto',
            minWidth: 'max-content'
          }}>
            <thead className="sticky top-0 z-10 bg-white">
              <tr className="bg-gray-50 border-b border-gray-200">
                {(internalColumns).map((column, index) => (
                  <th
                    key={String(column.accessor)}
                    scope="col"
                    className={`
                      px-4 py-4 text-xs font-semibold text-gray-700 uppercase tracking-wider
                      ${column.align === 'right'
                        ? 'text-right'
                        : column.align === 'center'
                        ? 'text-center'
                        : 'text-left'}
                      ${index < internalColumns.length - 1 ? 'border-r border-gray-200' : ''}
                      ${column.sticky === 'left' ? 'sticky left-0 bg-white z-20' : ''}
                      ${column.sticky === 'right' ? 'sticky right-0 bg-white z-20' : ''}
                      ${column.sortable ? 'cursor-pointer hover:bg-gray-100 select-none' : ''}
                    `}
                    style={{
                      minWidth: column.sticky ? (column.sticky === 'left' ? '80px' : '120px') : 'auto',
                      width: column.width || 'auto'
                    }}
                  >
                    {typeof column.header === 'function' ? column.header() : (
                      <div
                        role="button"
                        onClick={() => column.sortable && onSort?.(column.accessor as keyof T)}
                        className={`flex items-center gap-1 ${column.sortable ? 'cursor-pointer select-none' : ''}`}
                        aria-sort={sortColumn === column.accessor ? (sortDirection === 'asc' ? 'ascending' : 'descending') : 'none'}
                      >
                        {column.header}
                        {column.sortable && sortColumn === column.accessor && (
                          <span>{sortDirection === 'asc' ? '▲' : '▼'}</span>
                        )}
                      </div>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white">
              {data.length === 0 ? (
                <tr>
                  <td colSpan={internalColumns.length} className="px-4 py-12 text-center text-gray-500">
                    {emptyMessage}
                  </td>
                </tr>
              ) : (
                data.map((item, rowIndex) => {
                  const rowKey = `${String((item as any)[rowIdAccessor as string] ?? 'row')}-${rowIndex}`
                  const isRowSelected = selectedRows.has(String((item as any)[rowIdAccessor as string]))
                  return (
                  <tr
                    key={rowKey}
                    onClick={(e) => {
                      // Only trigger row click if not clicking on checkbox column
                      const target = e.target as HTMLElement
                      const isCheckboxColumn = target.closest('[data-checkbox-column="true"]')
                      if (!isCheckboxColumn && onRowClick) {
                        onRowClick(item)
                      }
                    }}
                    className={`transition-all duration-300 group ${onRowClick ? 'cursor-pointer' : ''} ${
                      isRowSelected 
                        ? 'bg-blue-50 border-t border-b border-t-blue-500 border-b-blue-500 shadow-lg shadow-blue-200/20 relative z-10' 
                        : 'border-b border-gray-100 hover:bg-gray-50'
                    }`}
                    style={{ minHeight: '48px' }}
                  >
                    {internalColumns.map((column, colIndex) => {
                      const content = column.cell 
                        ? column.cell(item, rowIndex)
                        : column.accessor !== 'actions' ? String(item[column.accessor as keyof T]) : null
                      return (
                        <td
                          key={`${String(column.accessor)}-${rowKey}`}
                          data-checkbox-column={column.accessor === 'sl' ? 'true' : undefined}
                          className={`
                            px-4 py-4
                            ${column.accessor === 'actions' ? 'whitespace-nowrap' : ''}
                            ${colIndex < internalColumns.length - 1 ? 'border-r border-gray-100' : ''}
                            ${column.sticky === 'left' ? 'sticky left-0 bg-white z-10' : ''}
                            ${column.sticky === 'right' ? 'sticky right-0 bg-white z-10' : ''}
                            ${isRowSelected ? (column.sticky === 'left' || column.sticky === 'right' ? 'bg-blue-50' : 'bg-blue-50') : (column.sticky === 'left' || column.sticky === 'right' ? 'bg-white' : '')}
                          `}
                          style={{
                            minWidth: column.sticky ? (column.sticky === 'left' ? '80px' : '120px') : 'auto',
                            width: column.width || 'auto'
                          }}
                        >
                          <div className={`${
                            column.align === 'right'
                              ? 'text-right'
                              : column.align === 'center'
                              ? 'text-center'
                              : 'text-left'
                          }`}>
                            {content}
                          </div>
                        </td>
                      )
                    })}
                  </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Sticky Bottom Pagination */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 flex items-center justify-between z-30 shadow-lg h-16">
          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-700 font-normal">
              {pagination ? (
                <>
                  Showing <span className="font-medium text-blue-600">{((pagination.currentPage - 1) * pagination.itemsPerPage) + 1}</span> to{' '}
                  <span className="font-medium text-blue-600">
                    {Math.min(pagination.currentPage * pagination.itemsPerPage, pagination.totalItems)}
                  </span>{' '}
                  of <span className="font-medium text-blue-600">{pagination.totalItems}</span> results
                </>
              ) : (
                'No data available'
              )}
            </div>
            
            {/* Rows per page selector */}
            {pagination && (pagination.onItemsPerPageChange || onItemsPerPageChange) && (
              <ItemsPerPageDropdown
                currentItemsPerPage={pagination.itemsPerPage}
                options={pagination.itemsPerPageOptions || itemsPerPageOptions}
                onItemsPerPageChange={(itemsPerPage) => {
                  pagination.onItemsPerPageChange?.(itemsPerPage)
                  onItemsPerPageChange?.(itemsPerPage)
                }}
              />
            )}
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => pagination?.onPageChange(Math.max((pagination?.currentPage || 1) - 1, 1))}
              disabled={!pagination || pagination.currentPage === 1}
              className="relative inline-flex items-center px-3 py-1.5 rounded-lg border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-blue-50 hover:text-blue-600 disabled:opacity-50 transition-all duration-200"
            >
              <CaretLeft size={14} />
            </button>
            
            <div className="text-sm font-medium text-gray-900">
              {pagination?.currentPage || 1}
            </div>
            
            <button
              onClick={() => pagination?.onPageChange(Math.min((pagination?.currentPage || 1) + 1, pagination?.totalPages || 1))}
              disabled={!pagination || pagination.currentPage === pagination.totalPages}
              className="relative inline-flex items-center px-3 py-1.5 rounded-lg border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-blue-50 hover:text-blue-600 disabled:opacity-50 transition-all duration-200"
            >
              <CaretRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// Export the components
export { Avatar }

// Original reusable components (keeping for backward compatibility)
export function ReusableTable({ columns, children, className = '' }: ReusableTableProps) {
  return (
    <div className={`bg-white rounded-lg border border-gray-200 overflow-hidden h-full flex flex-col ${className}`}>
      <div className="flex-1 overflow-x-auto">
        <table className="min-w-full">
          <ReusableTableHeader columns={columns} />
          {children}
        </table>
      </div>
    </div>
  );
}

function ReusableTableHeader({ columns }: { columns: ReusableTableColumn[] }) {
  return (
    <thead>
      <tr className="bg-gradient-to-r from-blue-50 via-blue-100/60 to-blue-50 border-b border-gray-200">
        {columns.map((column) => (
          <th
            key={column.key}
            className={`px-4 py-4 text-left text-xs font-bold text-gray-700 uppercase tracking-wider ${column.className || ''}`}
          >
            {column.label}
          </th>
        ))}
      </tr>
    </thead>
  );
}

export function TableBody({ children }: TableBodyProps) {
  return (
    <tbody className="bg-white divide-y divide-gray-200">
      {children}
    </tbody>
  );
}

export function TableRow({ children, className = '', onClick }: TableRowProps) {
  return (
    <tr 
      className={`hover:bg-gray-50 transition-colors ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
    >
      {children}
    </tr>
  );
}

export function TableCell({ children, className = '' }: TableCellProps) {
  return (
    <td className={`px-4 py-4 whitespace-nowrap text-sm text-gray-900 ${className}`}>
      {children}
    </td>
  );
}

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  totalItems: number;
  itemsPerPage: number;
}

export function TablePagination({ 
  currentPage, 
  totalPages, 
  onPageChange, 
  totalItems, 
  itemsPerPage 
}: PaginationProps) {
  const pages = [];
  const maxVisible = 5;
  
  let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
  const endPage = Math.min(totalPages, startPage + maxVisible - 1);
  
  if (endPage - startPage + 1 < maxVisible) {
    startPage = Math.max(1, endPage - maxVisible + 1);
  }
  
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <div className="flex items-center justify-between px-4 py-3 bg-white border-t border-gray-200">
      <div className="flex-1 flex justify-between sm:hidden">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
        >
          Previous
        </button>
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
        >
          Next
        </button>
      </div>
      <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-gray-700">
            Showing{' '}
            <span className="font-medium">{(currentPage - 1) * itemsPerPage + 1}</span>{' '}
            to{' '}
            <span className="font-medium">
              {Math.min(currentPage * itemsPerPage, totalItems)}
            </span>{' '}
            of <span className="font-medium">{totalItems}</span> results
          </p>
        </div>
        <div>
          <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
            <button
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
            >
              <CaretLeft size={16} />
            </button>
            
            {pages.map((page) => (
              <button
                key={page}
                onClick={() => onPageChange(page)}
                className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                  page === currentPage
                    ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                    : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                }`}
              >
                {page}
              </button>
            ))}
            
            <button
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
            >
              <CaretRight size={16} />
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
}