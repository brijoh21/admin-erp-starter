import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { triggerOrderEvent, EVENTS } from '@/utils/pusher'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const cursor = searchParams.get('cursor')
    const limit = parseInt(searchParams.get('limit') || '25')
    const status = searchParams.get('status')
    
    // Build where clause
    const where: any = {
      source: {
        in: ['POS', 'ACC', 'WEB']
      }
    }
    
    if (status && status !== 'all') {
      where.status = status
    }

    // Get orders with cursor-based pagination
    const orders = await prisma.order.findMany({
      where,
      take: limit + 1, // Take one extra to check if there are more
      ...(cursor && {
        cursor: {
          id: cursor
        },
        skip: 1 // Skip the cursor
      }),
      select: {
        id: true,
        orderNumber: true,
        source: true,
        status: true,
        customerDetails: true,
        paymentMethod: true,
        paymentStatus: true,
        summary: true,
        items: true,
        totalAmount: true,
        createdAt: true,
        updatedAt: true,
        customer: {
          select: {
            fullName: true,
            phoneNumber: true
          }
        },
        kdsOrder: {
          select: {
            id: true,
            status: true,
            priority: true,
            timeline: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    let nextCursor: string | null = null
    if (orders.length > limit) {
      const nextItem = orders.pop() // Remove the extra item
      nextCursor = nextItem?.id || null
    }

    // Transform dates to ISO strings and ensure all required fields exist
    const transformedOrders = orders.map(order => ({
      ...order,
      createdAt: order.createdAt.toISOString(),
      updatedAt: order.updatedAt.toISOString(),
      customerDetails: order.customerDetails || {},
      items: order.items || [],
      summary: order.summary || {
        subtotal: 0,
        discount: 0,
        serviceCharge: 0,
        vat: 0,
        total: order.totalAmount || 0
      }
    }))

    // Trigger Pusher event for real-time updates
    await triggerOrderEvent(EVENTS.ORDER_UPDATED, transformedOrders)

    return NextResponse.json({
      success: true,
      orders: transformedOrders,
      nextCursor,
      total: transformedOrders.length
    })

  } catch (error) {
    console.error('Error fetching orders:', error)
    return NextResponse.json({
      success: false,
      error: 'Failed to fetch orders'
    }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json()
    
    const order = await prisma.order.create({
      data,
      include: {
        customer: true,
        kdsOrder: true
      }
    })

    // Trigger Pusher event for new order
    await triggerOrderEvent(EVENTS.NEW_ORDER, order)

    return NextResponse.json(order)
  } catch (error) {
    console.error('Error creating order:', error)
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    )
  }
}

export async function PUT(request: Request) {
  try {
    const data = await request.json()
    const { id, ...updateData } = data

    const order = await prisma.order.update({
      where: { id },
      data: updateData,
      include: {
        customer: true,
        kdsOrder: true
      }
    })

    // Trigger Pusher event for order update
    await triggerOrderEvent(EVENTS.ORDER_UPDATED, order)

    return NextResponse.json(order)
  } catch (error) {
    console.error('Error updating order:', error)
    return NextResponse.json(
      { error: 'Failed to update order' },
      { status: 500 }
    )
  }
}

export async function PATCH(request: Request) {
  try {
    const data = await request.json()
    const { id, status } = data

    const order = await prisma.order.update({
      where: { id },
      data: { status },
      include: {
        customer: true,
        kdsOrder: true
      }
    })

    // Trigger Pusher event for status change
    await triggerOrderEvent(EVENTS.ORDER_STATUS_CHANGED, { orderId: id, status })

    return NextResponse.json(order)
  } catch (error) {
    console.error('Error updating order status:', error)
    return NextResponse.json(
      { error: 'Failed to update order status' },
      { status: 500 }
    )
  }
} 