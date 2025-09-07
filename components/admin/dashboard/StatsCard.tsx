'use client'

import React from 'react'
import { TrendUp, TrendDown } from 'phosphor-react'

interface StatsCardProps {
  title: string
  value: string
  subtitle: string
  icon: React.ComponentType<any>
  bgGradient: string
  iconColor: string
  trend: {
    value: number
    isPositive: boolean
  }
  currency?: string
}

export default function StatsCard({
  title,
  value,
  subtitle,
  icon: IconComponent,
  bgGradient,
  iconColor,
  trend,
  currency
}: StatsCardProps) {
  return (
    <div className="group relative">
      {/* Main Card */}
      <div className={`
        relative overflow-hidden rounded-xl border border-white/20 shadow-lg
        ${bgGradient}
        transform transition-all duration-300 ease-out
        hover:scale-[1.02] hover:shadow-2xl hover:-translate-y-1
        cursor-pointer
        h-32
      `}>
        {/* Content Container */}
        <div className="relative z-10 p-4 text-white h-full flex flex-col justify-between">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-xs font-semibold text-white/80 uppercase tracking-wide mb-1">
                {title}
              </h3>
              <div className="flex items-baseline gap-1">
                {currency && (
                  <span className="text-sm font-bold text-white/90">{currency}</span>
                )}
                <p className="text-2xl font-bold text-white leading-none">
                  {value}
                </p>
              </div>
            </div>
            
            {/* Trend Indicator - Top Right */}
            <div className={`
              flex items-center px-2 py-1 rounded-full text-xs font-bold
              backdrop-blur-sm border border-white/20
              ${trend.isPositive 
                ? 'bg-white/20 text-white' 
                : 'bg-white/15 text-white/90'
              }
              transition-all duration-300 group-hover:bg-white/30
            `}>
              {trend.isPositive ? (
                <TrendUp size={12} className="mr-1" weight="bold" />
              ) : (
                <TrendDown size={12} className="mr-1" weight="bold" />
              )}
              <span>{trend.isPositive ? '+' : ''}{trend.value}%</span>
            </div>
          </div>

          {/* Subtitle - Bottom */}
          <p className="text-xs text-white/70 font-medium">
            {subtitle}
          </p>
        </div>

        {/* Glassy Decorative Container - Bottom Right */}
        <div className="absolute -bottom-4 -right-4 w-16 h-16 rounded-xl backdrop-blur-sm border border-white/10 bg-white/5 transform rotate-12 transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 shadow-2xl">
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-20 h-20 rounded-full bg-white/5 transform translate-x-10 -translate-y-10 transition-transform duration-700 group-hover:translate-x-8 group-hover:-translate-y-8"></div>
        <div className="absolute bottom-0 left-0 w-12 h-12 rounded-full bg-white/5 transform -translate-x-6 translate-y-6 transition-transform duration-700 group-hover:-translate-x-4 group-hover:translate-y-4"></div>
        
        {/* Gradient Overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      {/* Shadow for floating effect */}
      <div className={`
        absolute inset-0 rounded-xl blur-xl opacity-0 group-hover:opacity-25 
        transition-opacity duration-300 -z-10
        ${bgGradient}
        transform translate-y-4 scale-95
      `}></div>
    </div>
  )
}