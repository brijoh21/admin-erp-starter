import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function GET() {
  try {
    const users = await prisma.systemUser.findMany({
      orderBy: { createdAt: 'desc' }
    })
    
    return NextResponse.json({ success: true, data: users })
  } catch (error) {
    console.error('Error fetching users:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch users' },
      { status: 500 }
    )
  }
}

export async function POST(req: Request) {
  try {
    const data = await req.json()
    
    // Check if email already exists
    const existingUser = await prisma.systemUser.findUnique({
      where: { email: data.email }
    })

    if (existingUser) {
      return NextResponse.json({ 
        success: false, 
        error: 'Email already exists' 
      }, { status: 400 })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(data.password, 10)
    
    const user = await prisma.systemUser.create({
      data: {
        ...data,
        password: hashedPassword
      }
    })
    
    // Don't send password back
    const { password: _, ...userWithoutPassword } = user
    
    return NextResponse.json({ 
      success: true, 
      data: userWithoutPassword 
    })
  } catch (error) {
    console.error('Error creating user:', error)
    return NextResponse.json({ 
      success: false, 
      error: 'Failed to create user' 
    }, { status: 500 })
  }
} 