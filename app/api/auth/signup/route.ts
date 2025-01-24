import { NextResponse } from 'next/server'
import { hash } from 'bcryptjs'
import prisma from '@/lib/prisma'

export async function POST(req: Request) {
  try {
    const body = await req.json()
    console.log('Received signup request:', { ...body, password: '[REDACTED]' })
    const { name, email, phone, password } = body

    // Input validation
    if (!name || !email || !phone || !password) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Check existing customer
    const existingCustomer = await prisma.customer.findUnique({
      where: { email }
    })

    if (existingCustomer) {
      return NextResponse.json(
        { success: false, error: 'Email already registered' },
        { status: 400 }
      )
    }

    // Hash password
    const hashedPassword = await hash(password, 12)

    try {
      // Create customer
      const customer = await prisma.customer.create({
        data: {
          fullName: name,
          email,
          phoneNumber: phone,
          password: hashedPassword,
          status: 'active',
          totalOrders: 0,
          totalSpent: 0,
          discount: 0,
          isDefault: false
        }
      })

      // Remove password from response
      const { password: _, ...customerData } = customer

      return NextResponse.json(
        { 
          success: true, 
          message: 'Account created successfully',
          user: customerData 
        },
        { status: 201 }
      )

    } catch (prismaError) {
      console.error('Prisma error:', prismaError)
      return NextResponse.json(
        { success: false, error: 'Failed to create account in database' },
        { status: 500 }
      )
    }

  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { success: false, error: 'Something went wrong' },
      { status: 500 }
    )
  }
} 