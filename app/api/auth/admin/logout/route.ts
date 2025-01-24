import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'

export async function POST() {
  const response = NextResponse.json({ success: true })
  
  // Clear all auth cookies
  response.cookies.delete('admin_auth')
  response.cookies.delete('user_data')
  
  return response
} 