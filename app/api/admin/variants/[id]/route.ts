import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase'

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const { 
      product_id, 
      name, 
      sku, 
      price, 
      cost_price, 
      stock_quantity, 
      min_stock_level,
      attributes,
      is_active 
    } = body
    
    if (!product_id || !name?.trim() || !sku?.trim()) {
      return NextResponse.json({ 
        success: false, 
        error: 'Product, name, and SKU are required' 
      }, { status: 400 })
    }
    
    const supabase = getSupabaseAdmin()
    
    const { data: variant, error } = await supabase
      .from('product_variants')
      .update({
        product_id,
        name: name.trim(),
        sku: sku.trim(),
        price: parseFloat(price) || 0,
        cost_price: parseFloat(cost_price) || 0,
        stock_quantity: parseInt(stock_quantity) || 0,
        min_stock_level: parseInt(min_stock_level) || 0,
        attributes: attributes || {},
        is_active: is_active !== false,
        updated_at: new Date().toISOString()
      })
      .eq('id', params.id)
      .select()
      .single()
    
    if (error) {
      console.error('Database error:', error)
      if (error.code === '23505') { // Unique constraint violation
        return NextResponse.json({ 
          success: false, 
          error: 'SKU already exists' 
        }, { status: 409 })
      }
      return NextResponse.json({ 
        success: false, 
        error: 'Failed to update variant' 
      }, { status: 500 })
    }
    
    if (!variant) {
      return NextResponse.json({ 
        success: false, 
        error: 'Variant not found' 
      }, { status: 404 })
    }
    
    return NextResponse.json({ 
      success: true, 
      variant 
    })
  } catch (error) {
    console.error('Server error:', error)
    return NextResponse.json({ 
      success: false, 
      error: 'Internal server error' 
    }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = getSupabaseAdmin()
    
    const { error } = await supabase
      .from('product_variants')
      .delete()
      .eq('id', params.id)
    
    if (error) {
      console.error('Database error:', error)
      return NextResponse.json({ 
        success: false, 
        error: 'Failed to delete variant' 
      }, { status: 500 })
    }
    
    return NextResponse.json({ 
      success: true 
    })
  } catch (error) {
    console.error('Server error:', error)
    return NextResponse.json({ 
      success: false, 
      error: 'Internal server error' 
    }, { status: 500 })
  }
}
