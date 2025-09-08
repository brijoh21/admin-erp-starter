'use client'

import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { File, KeyRound, User, X } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { ModernInput, ModernButton } from '@/components/ui/modern-input'


// Predefined credentials for development
const DEFAULT_CREDENTIALS = {
  username: 'admin',
  password: 'admin123'
}



export default function LoginPage() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [credentials, setCredentials] = useState(DEFAULT_CREDENTIALS)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    
    try {
      const response = await signIn('credentials', {
        username: credentials.username,
        password: credentials.password,
        redirect: false,
      })

      if (response?.error) {
        setError('Invalid credentials')
      } else {
        // Show success notification with green theme
        toast.custom(
          (t) => (
            <div
              className={`${
                t.visible ? 'animate-in fade-in slide-in-from-top-2 zoom-in-95 duration-300' : 'animate-out fade-out slide-out-to-top-2 zoom-out-95 duration-200'
              } max-w-md w-full bg-green-50 rounded-lg pointer-events-auto flex border border-green-200 transform-gpu`}
            >
              <div className="flex-1 w-0 p-4">
                <div className="flex items-start">
                  <div className="flex-shrink-0 pt-0.5">
                    <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center animate-bounce">
                      <User className="h-6 w-6 text-green-600 animate-pulse" />
                    </div>
                  </div>
                  <div className="ml-3 flex-1">
                    <p className="text-sm font-medium text-green-900">
                      Login Successful
                    </p>
                    <p className="mt-1 text-sm text-green-700">
                      Welcome back! Redirecting to dashboard...
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex border-l border-green-200">
                <button
                  onClick={() => toast.dismiss(t.id)}
                  className="w-full border border-transparent rounded-none rounded-r-lg p-4 flex items-center justify-center text-sm font-medium text-green-600 hover:text-green-500 focus:outline-none transform transition-transform hover:scale-110 active:scale-95"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
          ),
          {
            duration: 3000,
            position: 'top-center',
          }
        )
        
        // Small delay to show the notification before redirect
        setTimeout(() => {
          router.push('/admin/dashboard')
        }, 1000)
      }
    } catch (error) {
      console.error('Login error:', error)
      setError('An error occurred during login')
      
      // Show error notification with improved styling
      toast.custom(
        (t) => (
          <div
            className={`${
              t.visible ? 'animate-in fade-in slide-in-from-top-2 zoom-in-95 duration-300' : 'animate-out fade-out slide-out-to-top-2 zoom-out-95 duration-200'
            } max-w-md w-full bg-red-50 rounded-lg pointer-events-auto flex border border-red-200 transform-gpu`}
          >
            <div className="flex-1 w-0 p-4">
              <div className="flex items-start">
                <div className="flex-shrink-0 pt-0.5">
                  <div className="h-10 w-10 rounded-full bg-red-100 flex items-center justify-center animate-bounce">
                    <X className="h-6 w-6 text-red-600 animate-pulse" />
                  </div>
                </div>
                <div className="ml-3 flex-1">
                  <p className="text-sm font-medium text-red-900">
                    Login Failed
                  </p>
                  <p className="mt-1 text-sm text-red-700">
                    An error occurred during login. Please try again.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex border-l border-red-200">
              <button
                onClick={() => toast.dismiss(t.id)}
                className="w-full border border-transparent rounded-none rounded-r-lg p-4 flex items-center justify-center text-sm font-medium text-red-600 hover:text-red-500 focus:outline-none transform transition-transform hover:scale-110 active:scale-95"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
        ),
          {
            duration: 4000,
            position: 'top-center',
          }
        )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-white to-green-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-50">
        <div className="absolute inset-0" style={{ 
          backgroundImage: 'radial-gradient(circle at 1px 1px, #10b981 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      {/* Content */}
      <div className="relative w-full max-w-md px-6 py-12 bg-white/70 backdrop-blur-xl rounded-lg shadow-xl border border-white/20">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="h-16 w-16 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center shadow-lg transform -rotate-6 hover:rotate-0 transition-transform duration-300">
              <File className="h-8 w-8 text-white" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back!</h2>
          <p className="text-gray-600">Sign in to your account to continue</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="p-4 rounded-lg bg-red-50 border border-red-200">
              <p className="text-sm text-red-600 text-center">{error}</p>
            </div>
          )}

          {/* Username Input */}
          <ModernInput
            label="Username"
            type="text"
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