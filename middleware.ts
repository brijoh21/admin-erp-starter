import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getToken } from 'next-auth/jwt'

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname
  const token = await getToken({ 
    req: request,
    secret: process.env.NEXTAUTH_SECRET 
  })

  // Public paths that don't require authentication
  const publicPaths = ['/login']
  
  // If it's a public path and user is logged in, redirect to dashboard
  if (publicPaths.includes(path) && token) {
    return NextResponse.redirect(new URL('/admin/dashboard', request.url))
  }

  // If root path, redirect to admin dashboard if logged in, otherwise to login
  if (path === '/') {
    return NextResponse.redirect(new URL(token ? '/admin/dashboard' : '/login', request.url))
  }

  // Protect admin routes
  if (path.startsWith('/admin') && !token) {
    const loginUrl = new URL('/login', request.url)
    loginUrl.searchParams.set('callbackUrl', path)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/',
    '/login',
    '/admin/:path*',
  ],
} 