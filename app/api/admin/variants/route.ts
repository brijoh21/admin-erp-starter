import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase'

export async function GET() {
  try {
    const supabase = getSupabaseAdmin()
    
    const { data: variants, error } = await supabase
      .from('product_variants')
      .select(`
        *,
        product:products(name)
      `)
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Database error:', error)
      return NextResponse.json({ 
        success: false, 
        error: 'Failed to fetch variants' 
      }, { status: 500 })
    }
    
    return NextResponse.json({ 
      success: true, 
      variants: variants || [] 
    })
  } catch (error) {
    console.error('Server error:', error)
    return NextResponse.json({ 
      success: false, 
      error: 'Internal server error' 
    }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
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
      .insert([{
        product_id,
        name: name.trim(),
        sku: sku.trim(),
        price: parseFloat(price) || 0,
        cost_price: parseFloat(cost_price) || 0,
        stock_quantity: parseInt(stock_quantity) || 0,
        min_stock_level: parseInt(min_stock_level) || 0,
        attributes: attributes || {},
        is_active: is_active !== false
      }])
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
        error: 'Failed to create variant' 
      }, { status: 500 })
    }
    
    return NextResponse.json({ 
      success: true, 
      variant 
    }, { status: 201 })
  } catch (error) {
    console.error('Server error:', error)
    return NextResponse.json({ 
      success: false, 
      error: 'Internal server error' 
    }, { status: 500 })
  }
}
