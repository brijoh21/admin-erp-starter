'use client'

import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { File, KeyRound, User, X } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { ModernInput, ModernButton } from '@/components/ui/modern-input'
import { useAuth } from '@/components/Providers'


// Predefined credentials for development
const DEFAULT_CREDENTIALS = {
  username: 'super@admin.com',
  password: 'admin123'
}



export default function LoginPage() {
  const router = useRouter()
  const { signIn, user, session, loading: authLoading } = useAuth()
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [credentials, setCredentials] = useState(DEFAULT_CREDENTIALS)

  // Note: Redirect logic is handled by middleware to prevent conflicts

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    
    try {
      console.log('Attempting to sign in with:', credentials.username)
      const { error: signInError } = await signIn(credentials.username, credentials.password)

      if (signInError) {
        console.error('Login error:', signInError)
        setError(`Login failed: ${signInError.message || 'Invalid email or password'}`)
        setIsLoading(false)
        return
      }

      console.log('Sign in successful, redirecting to dashboard')
      
      // Show success message and redirect immediately
      setIsLoading(false)
      
      // Multiple redirect methods to ensure it works
      window.location.href = '/admin/dashboard'
      
      // Fallback redirect after a short delay
      setTimeout(() => {
        if (window.location.pathname !== '/admin/dashboard') {
          console.log('Fallback redirect triggered')
          window.location.replace('/admin/dashboard')
        }
      }, 500)
      
    } catch (error) {
      console.error('Unexpected login error:', error)
      setError('An unexpected error occurred during login')
      setIsLoading(false)
    }
  }

  // Don't show loading screen - always show the login form
  // The middleware will handle redirects if user is already authenticated

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-white to-green-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-50">
        <div className="absolute inset-0" style={{ 
          backgroundImage: 'radial-gradient(circle at 1px 1px, #16a34a 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      {/* Content */}
      <div className="relative w-full max-w-lg px-6 py-8 bg-white/70 backdrop-blur-xl rounded-lg shadow-xl border border-white/20">
        {/* Logo and Dynamic Title */}
        <div className="text-center mb-6">
          <div className="flex justify-center mb-3">
            <div className="h-12 w-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center shadow-lg">
              <File className="h-6 w-6 text-white" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            ERP Admin Portal
          </h1>
          <p className="text-gray-600 text-sm">
            Comprehensive Enterprise Resource Planning System
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="p-4 rounded-lg bg-red-50 border border-red-200">
              <p className="text-sm text-red-600 text-center">{error}</p>
            </div>
          )}

          {/* Email Input */}
          <ModernInput
            label="Email"
            type="email"
            value={credentials.username}
            onChange={(value) => setCredentials(prev => ({ ...prev, username: value }))}
            required
            className="mb-4"
          />

          {/* Password Input */}
          <ModernInput
            label="Password"
            type="password"
            value={credentials.password}
            onChange={(value) => setCredentials(prev => ({ ...prev, password: value }))}
            showPasswordToggle
            required
            className="mb-6"
          />

          {/* Submit Button */}
          <ModernButton
            type="submit"
            disabled={isLoading}
            loading={isLoading}
            variant="primary"
            size="md"
            className="w-full mt-8"
          >
            Sign in
          </ModernButton>

          {/* Development Note */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">
              Use the prefilled credentials to sign in
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}