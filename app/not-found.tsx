'use client'

import { Home } from 'lucide-react'
import Link from 'next/link'
import { useEffect } from 'react'

export default function NotFound() {
  useEffect(() => {
    // Add a class to the body to prevent scrolling
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [])

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-50">
        <div className="absolute inset-0" style={{ 
          backgroundImage: 'radial-gradient(circle at 1px 1px, #e5e7eb 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      {/* Animated Background Shapes */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div 
          className="absolute -top-4 -left-4 w-24 h-24 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float-slow"
        />
        <div 
          className="absolute top-1/2 -right-4 w-32 h-32 bg-emerald-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float-medium"
        />
        <div 
          className="absolute -bottom-8 left-1/2 w-28 h-28 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float-fast"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-8">
        <div
          className="flex flex-col items-center animate-fade-in"
        >
          {/* Icon */}
          <div className="mb-8">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-100 rounded-full blur-2xl opacity-50 animate-pulse"></div>
              <div className="relative w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg">
                <span className="text-5xl font-bold text-blue-500 animate-bounce-slow">?</span>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <h1 className="text-7xl font-bold text-gray-900 mb-4 font-titillium animate-fade-in-up">404</h1>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2 animate-fade-in-up delay-100">Page Not Found</h2>
          <p className="text-gray-600 mb-8 max-w-md animate-fade-in-up delay-200">
            The page you&apos;re looking for doesn&apos;t exist or has been moved. 
            Please check the URL or navigate back to the homepage.
          </p>

          {/* Action Button */}
          <Link 
            href="/admin/dashboard"
            className="group h-12 px-8 bg-blue-600 text-white rounded-lg flex items-center gap-2 
              hover:bg-blue-700 active:bg-blue-800
              transition-all duration-300
              transform hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/20
              active:scale-[0.98] active:shadow-md
              animate-fade-in-up delay-300"
          >
            <Home className="w-5 h-5" />
            <span>Return Home</span>
          </Link>
        </div>
      </div>
    </div>
  )
}