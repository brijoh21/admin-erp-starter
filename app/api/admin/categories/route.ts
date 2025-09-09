import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase'

export async function GET() {
  try {
    const supabase = getSupabaseAdmin()
    
    const { data: categories, error } = await supabase
      .from('categories')
      .select('*')
      .order('name', { ascending: true })
    
    if (error) {
      console.error('Database error:', error)
      return NextResponse.json({ 
        success: false, 
        error: 'Failed to fetch categories' 
      }, { status: 500 })
    }
    
    return NextResponse.json({ 
      success: true, 
      categories: categories || [] 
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
      .insert([{
        name: name.trim(),
        description: description?.trim() || null,
        color: color || 'blue',
        is_active: is_active !== false
      }])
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
        error: 'Failed to create category' 
      }, { status: 500 })
    }
    
    return NextResponse.json({ 
      success: true, 
      category 
    }, { status: 201 })
  } catch (error) {
    console.error('Server error:', error)
    return NextResponse.json({ 
      success: false, 
      error: 'Internal server error' 
    }, { status: 500 })
  }
}
