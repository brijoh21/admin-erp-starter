import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase'

export async function GET() {
  try {
    const supabase = getSupabaseAdmin()
    
    const { data: purchaseOrders, error } = await supabase
      .from('purchase_orders')
      .select(`
        *,
        supplier:suppliers!purchase_orders_supplier_id_fkey (
          name,
          email,
          phone
        )
      `)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching purchase orders:', error)
      return NextResponse.json({ error: 'Failed to fetch purchase orders' }, { status: 500 })
    }

    return NextResponse.json({ data: purchaseOrders })
  } catch (error) {
    console.error('Error in purchase orders GET:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { supplier_id, expected_delivery, status, notes } = body

    if (!supplier_id) {
      return NextResponse.json({ error: 'Supplier is required' }, { status: 400 })
    }

    const supabase = getSupabaseAdmin()
    
    // Generate PO number
    const { data: lastPO } = await supabase
      .from('purchase_orders')
      .select('po_number')
      .order('created_at', { ascending: false })
      .limit(1)

    let poNumber = 'PO-0001'
    if (lastPO && lastPO.length > 0) {
      const lastNumber = parseInt(lastPO[0].po_number.split('-')[1])
      poNumber = `PO-${String(lastNumber + 1).padStart(4, '0')}`
    }

    // Get supplier name
    const { data: supplier } = await supabase
      .from('suppliers')
      .select('name')
      .eq('id', supplier_id)
      .single()

    const { data: purchaseOrder, error } = await supabase
      .from('purchase_orders')
      .insert({
        po_number: poNumber,
        supplier_id,
        user_id: '00000000-0000-0000-0000-000000000000', // TODO: Get from auth
        total_amount: 0, // Will be calculated from items
        status: status || 'pending',
        expected_delivery: expected_delivery || null,
        notes: notes?.trim() || null
      })
      .select()
      .single()

    if (error) {
      console.error('Error creating purchase order:', error)
      return NextResponse.json({ error: 'Failed to create purchase order' }, { status: 500 })
    }

    return NextResponse.json({ data: purchaseOrder }, { status: 201 })
  } catch (error) {
    console.error('Error in purchase orders POST:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
