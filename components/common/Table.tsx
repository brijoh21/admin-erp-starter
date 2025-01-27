'use client'

import { ReactNode } from 'react'

interface Column<T> {
  header: string
  accessor: keyof T | 'actions'
  cell?: (item: T) => ReactNode
}

interface TableProps<T> {
  columns: Column<T>[]
  data: T[]
  onRowClick?: (item: T) => void
}

export default function Table<T>({ columns, data, onRowClick }: TableProps<T>) {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-100">
              {columns.map((column, index) => (
                <th
                  key={String(column.accessor)}
                  scope="col"
                  className={`
                    py-4 text-left
                    ${index === 0 ? 'pl-6 pr-3' : index === columns.length - 1 ? 'pl-3 pr-6' : 'px-3'}
                    ${column.accessor === 'actions' ? 'w-20' : ''}
                  `}
                >
                  {column.accessor === 'actions' ? (
                    <span className="sr-only">{column.header}</span>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        {column.header}
                      </span>
                    </div>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {data.map((item, rowIndex) => (
              <tr
                key={rowIndex}
                onClick={() => onRowClick?.(item)}
                className={`
                  hover:bg-gray-50/50 transition-colors
                  ${onRowClick ? 'cursor-pointer' : ''}
                `}
              >
                {columns.map((column, colIndex) => (
                  <td
                    key={String(column.accessor)}
                    className={`
                      py-4 
                      ${colIndex === 0 ? 'pl-6 pr-3' : colIndex === columns.length - 1 ? 'pl-3 pr-6' : 'px-3'}
                      ${column.accessor === 'actions' ? 'text-right' : ''}
                    `}
                  >
                    {column.cell 
                      ? column.cell(item)
                      : column.accessor !== 'actions' 
                        ? String(item[column.accessor])
                        : null
                    }
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
} 