'use server'

import { NextResponse } from 'next/server'

const vendors = [
  {
    id: '1',
    name: 'Tech Solutions LLC',
    email: 'contact@techsolutions.com',
    phone: '+971 50 123 4567',
    totalInvoices: 45,
    totalAmount: 125000,
    category: 'IT Services',
    status: 'active'
  },
  {
    id: '2',
    name: 'Office Supplies Co',
    email: 'sales@officesupplies.com',
    phone: '+971 55 234 5678',
    totalInvoices: 32,
    totalAmount: 45000,
    category: 'Office Supplies',
    status: 'active'
  },
  {
    id: '3',
    name: 'Marketing Experts',
    email: 'info@marketingexperts.com',
    phone: '+971 52 345 6789',
    totalInvoices: 28,
    totalAmount: 85000,
    category: 'Marketing',
    status: 'inactive'
  }
]

export async function GET(request: Request) {
  try {
    // Check if we want the full vendor data or just the dropdown data
    const { searchParams } = new URL(request.url)
    const type = searchParams.get('type')

    if (type === 'dropdown') {
      // For the dropdown, we only need id and name
      const vendorsForDropdown = vendors.map(({ id, name }) => ({ id, name }))
      return NextResponse.json(vendorsForDropdown)
    }

    // Return full vendor data for the vendors page
    return NextResponse.json(vendors)
  } catch (error) {
    console.error('Error fetching vendors:', error)
    return NextResponse.json(
      { error: 'Failed to fetch vendors' },
      { status: 500 }
    )
  }
} 