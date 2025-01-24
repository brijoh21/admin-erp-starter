'use client'

import { LucideIcon } from 'lucide-react'

interface StatsCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon: LucideIcon
  color: 'default' | 'green' | 'violet' | 'orange'
}

const colorVariants = {
  default: {
    background: 'bg-gradient-to-br from-blue-500 to-blue-600',
    text: 'text-white',
    icon: 'text-white/10',
    shadow: 'shadow-blue-500/20',
    hover: 'hover:shadow-blue-500/40'
  },
  green: {
    background: 'bg-gradient-to-br from-green-500 to-green-600',
    text: 'text-white',
    icon: 'text-white/10',
    shadow: 'shadow-green-500/20',
    hover: 'hover:shadow-green-500/40'
  },
  violet: {
    background: 'bg-gradient-to-br from-violet-500 to-violet-600',
    text: 'text-white',
    icon: 'text-white/10',
    shadow: 'shadow-violet-500/20',
    hover: 'hover:shadow-violet-500/40'
  },
  orange: {
    background: 'bg-gradient-to-br from-orange-500 to-orange-600',
    text: 'text-white',
    icon: 'text-white/10',
    shadow: 'shadow-orange-500/20',
    hover: 'hover:shadow-orange-500/40'
  }
}

export default function StatsCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color = 'default'
}: StatsCardProps) {
  const colors = colorVariants[color]

  return (
    <div 
      className={`
        relative overflow-hidden rounded-xl shadow-lg 
        ${colors.background} ${colors.shadow} 
        p-6 min-w-[240px]
        transition-all duration-300 ease-in-out
        ${colors.hover}
        hover:-translate-y-1
        cursor-pointer
      `}
    >
      {/* Main Content */}
      <div className="relative z-10">
        <p className={`text-sm font-medium ${colors.text} opacity-90`}>
          {title} {title.includes('Revenue') || title.includes('Payments') ? '(AED)' : ''}
        </p>
        <div className="mt-2 flex flex-col">
          <h2 className={`text-xl font-bold ${colors.text} truncate`}>
            {typeof value === 'string' && value.includes('AED') 
              ? value.replace(' (AED)', '').trim()
              : value.toLocaleString()}
          </h2>
          {subtitle && (
            <span className={`text-sm font-medium ${colors.text} opacity-75 mt-1`}>
              {subtitle}
            </span>
          )}
        </div>
      </div>

      {/* Icon */}
      <div 
        className={`
          absolute -right-6 -bottom-6 
          transform rotate-12
          transition-transform duration-300 ease-in-out
          group-hover:rotate-[24deg] group-hover:scale-110
        `}
      >
        <Icon className={`w-24 h-24 ${colors.icon} transition-opacity duration-300`} />
      </div>
    </div>
  )
} 