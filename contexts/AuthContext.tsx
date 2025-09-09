'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { User, Session } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'

interface UserProfile {
  id: string
  email: string
  name: string
  role: 'super_admin' | 'admin' | 'cashier'
  permissions: Record<string, any>
  is_active: boolean
}

interface AuthContextType {
  user: User | null
  userProfile: UserProfile | null
  session: Session | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<{ error?: any }>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  userProfile: null,
  session: null,
  loading: true,
  signIn: async () => ({}),
  signOut: async () => {},
})

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: React.ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  // Fetch user profile from our database
  const fetchUserProfile = async (userId: string) => {
    try {
      console.log('Fetching user profile for userId:', userId)
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single()

      if (error) {
        console.error('Error fetching user profile:', error)
        return null
      }

      console.log('User profile fetched successfully:', data)
      return data as UserProfile
    } catch (error) {
      console.error('Error fetching user profile:', error)
      return null
    }
  }

  // Initialize auth state
  useEffect(() => {
    let mounted = true
    
    // Force loading to false after 3 seconds to prevent infinite loading
    const forceLoadingFalse = setTimeout(() => {
      if (mounted) {
        console.log('Force setting loading to false after timeout')
        setLoading(false)
      }
    }, 3000)
    
    // Get initial session
    const initializeAuth = async () => {
      try {
        console.log('Initializing auth...')
        const { data: { session }, error } = await supabase.auth.getSession()
        
        if (!mounted) return
        
        if (error) {
          console.error('Error getting session:', error)
        } else if (session) {
          console.log('Initial session found:', session.user.email)
          setSession(session)
          setUser(session.user)
          
          // Fetch user profile
          const profile = await fetchUserProfile(session.user.id)
          if (mounted) {
            setUserProfile(profile)
          }
        } else {
          console.log('No initial session found')
        }
      } catch (error) {
        console.error('Error initializing auth:', error)
      } finally {
        if (mounted) {
          console.log('Auth initialization complete, setting loading to false')
          setLoading(false)
          clearTimeout(forceLoadingFalse)
        }
      }
    }

    initializeAuth()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (!mounted) return
        
        console.log('Auth state changed:', event, session?.user?.email)
        
        setSession(session)
        setUser(session?.user ?? null)
        
        if (session?.user) {
          console.log('Fetching user profile for:', session.user.id)
          // Fetch user profile
          const profile = await fetchUserProfile(session.user.id)
          if (mounted) {
            setUserProfile(profile)
          }
          
          // If we're on the login page and user just signed in, redirect to dashboard
          if (mounted && event === 'SIGNED_IN' && typeof window !== 'undefined' && window.location.pathname === '/admin/login') {
            console.log('User signed in, redirecting from login page to dashboard')
            setTimeout(() => {
              window.location.href = '/admin/dashboard'
            }, 1000)
          }
        } else {
          setUserProfile(null)
        }
        
        console.log('Setting loading to false after auth state change')
        setLoading(false)
      }
    )

    return () => {
      mounted = false
      clearTimeout(forceLoadingFalse)
      subscription.unsubscribe()
    }
  }, [])

  const signIn = async (email: string, password: string) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        return { error }
      }

      return { data }
    } catch (error) {
      return { error }
    }
  }

  const signOut = async () => {
    try {
      await supabase.auth.signOut()
      setUser(null)
      setUserProfile(null)
      setSession(null)
    } catch (error) {
      console.error('Error signing out:', error)
    }
  }

  const value = {
    user,
    userProfile,
    session,
    loading,
    signIn,
    signOut,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
