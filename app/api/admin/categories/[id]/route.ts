import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase'

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const { name, description, color, is_active } = body
    
    if (!name?.trim()) {
      return NextResponse.json({ 
        success: false, 
        error: 'Category name is required' 
      }, { status: 400 })
    }
    
    const supabase = getSupabaseAdmin()
    
    const { data: category, error } = await supabase
      .from('categories')
      .update({
        name: name.trim(),
        description: description?.trim() || null,
        color: color || 'blue',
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
          error: 'Category name already exists' 
        }, { status: 409 })
      }
      return NextResponse.json({ 
        success: false, 
        error: 'Failed to update category' 
      }, { status: 500 })
    }
    
    if (!category) {
      return NextResponse.json({ 
        success: false, 
        error: 'Category not found' 
      }, { status: 404 })
    }
    
    return NextResponse.json({ 
      success: true, 
      category 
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
    
    // Check if category is being used by products
    const { data: products, error: checkError } = await supabase
      .from('products')
      .select('id')
      .eq('category', params.id)
      .limit(1)
    
    if (checkError) {
      console.error('Database error:', checkError)
      return NextResponse.json({ 
        success: false, 
        error: 'Failed to check category usage' 
      }, { status: 500 })
    }
    
    if (products && products.length > 0) {
      return NextResponse.json({ 
        success: false, 
        error: 'Cannot delete category that is being used by products' 
      }, { status: 409 })
    }
    
    const { error } = await supabase
      .from('categories')
      .delete()
      .eq('id', params.id)
    
    if (error) {
      console.error('Database error:', error)
      return NextResponse.json({ 
        success: false, 
        error: 'Failed to delete category' 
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
