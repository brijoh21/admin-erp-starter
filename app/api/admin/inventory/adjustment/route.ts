import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      product_id, 
      location, 
      adjustment_quantity, 
      adjustment_type, 
      reason,
      reorder_point,
      max_stock_level 
    } = body

    if (!product_id || !location || !adjustment_quantity || !adjustment_type) {
      return NextResponse.json({ 
        error: 'Product, location, adjustment quantity, and type are required' 
      }, { status: 400 })
    }

    const supabase = getSupabaseAdmin()
    
    // Check if inventory record exists for this product and location
    const { data: existingInventory, error: checkError } = await supabase
      .from('inventory')
      .select('*')
      .eq('product_id', product_id)
      .eq('location', location)
      .single()

    if (checkError && checkError.code !== 'PGRST116') {
      console.error('Error checking existing inventory:', checkError)
      return NextResponse.json({ error: 'Failed to check inventory' }, { status: 500 })
    }

    const adjustmentAmount = adjustment_type === 'increase' ? adjustment_quantity : -adjustment_quantity

    if (existingInventory) {
      // Update existing inventory record
      const newQuantityOnHand = existingInventory.quantity_on_hand + adjustmentAmount
      
      if (newQuantityOnHand < 0) {
        return NextResponse.json({ 
          error: 'Adjustment would result in negative stock' 
        }, { status: 400 })
      }

      const { error: updateError } = await supabase
        .from('inventory')
        .update({
          quantity_on_hand: newQuantityOnHand,
          reorder_point: reorder_point || existingInventory.reorder_point,
          max_stock_level: max_stock_level || existingInventory.max_stock_level,
          last_counted_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })
        .eq('id', existingInventory.id)

      if (updateError) {
        console.error('Error updating inventory:', updateError)
        return NextResponse.json({ error: 'Failed to update inventory' }, { status: 500 })
      }
    } else {
      // Create new inventory record
      if (adjustment_type === 'decrease') {
        return NextResponse.json({ 
          error: 'Cannot decrease stock for non-existent inventory record' 
        }, { status: 400 })
      }

      const { error: insertError } = await supabase
        .from('inventory')
        .insert({
          product_id,
          location,
          quantity_on_hand: adjustment_quantity,
          quantity_reserved: 0,
          reorder_point: reorder_point || 10,
          max_stock_level: max_stock_level || 1000,
          last_counted_at: new Date().toISOString(),
          last_restocked_at: new Date().toISOString()
        })

      if (insertError) {
        console.error('Error creating inventory:', insertError)
        return NextResponse.json({ error: 'Failed to create inventory record' }, { status: 500 })
      }
    }

    // TODO: Create inventory adjustment log entry
    // This would track all adjustments for audit purposes

    return NextResponse.json({ 
      message: 'Stock adjustment processed successfully' 
    }, { status: 200 })
  } catch (error) {
    console.error('Error in inventory adjustment POST:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
