'use client'

import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { FormEvent, useState } from 'react'
import { File, KeyRound, User, Loader2, Eye, EyeOff, X } from 'lucide-react'
import { toast } from 'react-hot-toast'
import Image from 'next/image'

// Predefined credentials for development
const DEFAULT_CREDENTIALS = {
  username: 'admin',
  password: 'admin123'
}

// Add keyframes for animations
const toastAnimation = {
  enter: 'transform transition-all duration-300 ease-out',
  enterFrom: 'opacity-0 scale-95 translate-y-2',
  enterTo: 'opacity-100 scale-100 translate-y-0',
  leave: 'transform transition-all duration-200 ease-in',
  leaveFrom: 'opacity-100 scale-100 translate-y-0',
  leaveTo: 'opacity-0 scale-95 translate-y-2',
}

export default function LoginPage() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [credentials, setCredentials] = useState(DEFAULT_CREDENTIALS)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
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
        // Show success notification with improved styling
        toast.custom(
          (t: any) => (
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
        (t: any) => (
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
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-50">
        <div className="absolute inset-0" style={{ 
          backgroundImage: 'radial-gradient(circle at 1px 1px, #3b82f6 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      {/* Content */}
      <div className="relative w-full max-w-md px-6 py-12 bg-white/70 backdrop-blur-xl rounded-lg shadow-xl border border-white/20">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="h-16 w-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg transform -rotate-6 hover:rotate-0 transition-transform duration-300">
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
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <User className="h-5 w-5 text-gray-400" />
            </div>
            <input
              id="username"
              name="username"
              type="text"
              value={credentials.username}
              onChange={(e) => setCredentials(prev => ({ ...prev, username: e.target.value }))}
              placeholder=" "
              className="block w-full pl-11 pr-4 py-3 bg-white/50 border border-gray-200 rounded-md
                focus:ring-2 focus:ring-blue-500 focus:border-transparent
                text-gray-900 text-sm transition-all
                hover:border-gray-300 peer"
            />
            <label
              htmlFor="username"
              className="absolute text-sm text-gray-500 duration-300 transform 
                -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white/70 
                px-2 peer-focus:px-2 peer-focus:text-blue-600 
                peer-placeholder-shown:scale-100 
                peer-placeholder-shown:-translate-y-1/2 
                peer-placeholder-shown:top-1/2 
                peer-focus:top-2 peer-focus:scale-75 
                peer-focus:-translate-y-4 left-9"
            >
              Username
            </label>
          </div>

          {/* Password Input */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <KeyRound className="h-5 w-5 text-gray-400" />
            </div>
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={credentials.password}
              onChange={(e) => setCredentials(prev => ({ ...prev, password: e.target.value }))}
              placeholder=" "
              className="block w-full pl-11 pr-12 py-3 bg-white/50 border border-gray-200 rounded-md
                focus:ring-2 focus:ring-blue-500 focus:border-transparent
                text-gray-900 text-sm transition-all
                hover:border-gray-300 peer"
            />
            <label
              htmlFor="password"
              className="absolute text-sm text-gray-500 duration-300 transform 
                -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-white/70 
                px-2 peer-focus:px-2 peer-focus:text-blue-600 
                peer-placeholder-shown:scale-100 
                peer-placeholder-shown:-translate-y-1/2 
                peer-placeholder-shown:top-1/2 
                peer-focus:top-2 peer-focus:scale-75 
                peer-focus:-translate-y-4 left-9"
            >
              Password
            </label>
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
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="group h-10 w-full bg-blue-600 text-white rounded-md flex items-center gap-2 
              hover:bg-blue-700 active:bg-blue-800
              transition-all duration-300
              transform hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/20
              active:scale-[0.98] active:shadow-md
              relative overflow-hidden
              before:absolute before:inset-0 before:bg-blue-400/20 
              before:translate-x-[-100%] hover:before:translate-x-[100%]
              before:transition-transform before:duration-700
              before:pointer-events-none
              disabled:opacity-70 disabled:cursor-not-allowed
              disabled:hover:scale-100 disabled:hover:shadow-none mt-8"
          >
            <span className="relative flex items-center justify-center gap-2 w-full">
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <span>Sign in</span>
              )}
            </span>
          </button>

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