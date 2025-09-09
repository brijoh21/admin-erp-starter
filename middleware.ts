import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()
  const supabase = createMiddlewareClient({ req, res })

  try {
    // If trying to access old login route, redirect to admin login
    if (req.nextUrl.pathname === '/login') {
      return NextResponse.redirect(new URL('/admin/login', req.url))
    }

    // Temporarily disable middleware protection to test redirect
    // TODO: Fix middleware session handling later
    // Check if the route is an admin route (but not login)
    // if (req.nextUrl.pathname.startsWith('/admin') && !req.nextUrl.pathname.startsWith('/admin/login')) {
    //   const {
    //     data: { session },
    //   } = await supabase.auth.getSession()

    //   console.log('Middleware checking session for:', req.nextUrl.pathname, 'Session exists:', !!session)

    //   // If no session, redirect to login
    //   if (!session) {
    //     console.log('No session found, redirecting to login')
    //     return NextResponse.redirect(new URL('/admin/login', req.url))
    //   } else {
    //     console.log('Session found, allowing access to:', req.nextUrl.pathname)
    //   }
    // }

    // Let login page handle its own logic without middleware interference
  } catch (error) {
    console.error('Middleware error:', error)
    // On error, let the request through to avoid infinite loops
  }

  return res
}

export const config = {
  matcher: ['/admin/:path*', '/login']
}