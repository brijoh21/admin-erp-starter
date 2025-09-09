import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = getSupabaseAdmin()
    
    const { data: inventory, error } = await supabase
      .from('inventory')
      .select(`
        *,
        product:products!inventory_product_id_fkey (
          id,
          name,
          sku
        )
      `)
      .eq('id', params.id)
      .single()

    if (error) {
      console.error('Error fetching inventory:', error)
      return NextResponse.json({ error: 'Inventory record not found' }, { status: 404 })
    }

    return NextResponse.json({ data: inventory })
  } catch (error) {
    console.error('Error in inventory GET:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const { 
      quantity_on_hand,
      quantity_reserved,
      reorder_point,
      max_stock_level 
    } = body

    const supabase = getSupabaseAdmin()
    
    const { data: inventory, error } = await supabase
      .from('inventory')
      .update({
        quantity_on_hand: quantity_on_hand || 0,
        quantity_reserved: quantity_reserved || 0,
        reorder_point: reorder_point || 0,
        max_stock_level: max_stock_level || 0,
        updated_at: new Date().toISOString()
      })
      .eq('id', params.id)
      .select()
      .single()

    if (error) {
      console.error('Error updating inventory:', error)
      return NextResponse.json({ error: 'Failed to update inventory' }, { status: 500 })
    }

    return NextResponse.json({ data: inventory })
  } catch (error) {
    console.error('Error in inventory PUT:', error)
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
      .from('inventory')
      .delete()
      .eq('id', params.id)

    if (error) {
      console.error('Error deleting inventory:', error)
      return NextResponse.json({ error: 'Failed to delete inventory record' }, { status: 500 })
    }

    return NextResponse.json({ message: 'Inventory record deleted successfully' })
  } catch (error) {
    console.error('Error in inventory DELETE:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
