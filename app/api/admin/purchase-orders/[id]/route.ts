import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = getSupabaseAdmin()
    
    const { data: purchaseOrder, error } = await supabase
      .from('purchase_orders')
      .select(`
        *,
        supplier:suppliers!purchase_orders_supplier_id_fkey (
          name,
          email,
          phone
        ),
        items:purchase_order_items (
          id,
          product_id,
          quantity,
          unit_cost,
          total_cost,
          received_quantity,
          product:products (
            name,
            sku
          )
        )
      `)
      .eq('id', params.id)
      .single()

    if (error) {
      console.error('Error fetching purchase order:', error)
      return NextResponse.json({ error: 'Purchase order not found' }, { status: 404 })
    }

    return NextResponse.json({ data: purchaseOrder })
  } catch (error) {
    console.error('Error in purchase order GET:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const { supplier_id, expected_delivery, status, notes } = body

    const supabase = getSupabaseAdmin()
    
    const { data: purchaseOrder, error } = await supabase
      .from('purchase_orders')
      .update({
        supplier_id: supplier_id || null,
        expected_delivery: expected_delivery || null,
        status: status || 'pending',
        notes: notes?.trim() || null,
        updated_at: new Date().toISOString()
      })
      .eq('id', params.id)
      .select()
      .single()

    if (error) {
      console.error('Error updating purchase order:', error)
      return NextResponse.json({ error: 'Failed to update purchase order' }, { status: 500 })
    }

    return NextResponse.json({ data: purchaseOrder })
  } catch (error) {
    console.error('Error in purchase order PUT:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = getSupabaseAdmin()
    
    const { error } = await supabase
      .from('purchase_orders')
      .delete()
      .eq('id', params.id)

    if (error) {
      console.error('Error deleting purchase order:', error)
      return NextResponse.json({ error: 'Failed to delete purchase order' }, { status: 500 })
    }

    return NextResponse.json({ message: 'Purchase order deleted successfully' })
  } catch (error) {
    console.error('Error in purchase order DELETE:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
