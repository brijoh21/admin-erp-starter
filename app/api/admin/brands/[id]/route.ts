import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = getSupabaseAdmin()
    
    const { data: brand, error } = await supabase
      .from('brands')
      .select('*')
      .eq('id', params.id)
      .single()

    if (error) {
      console.error('Error fetching brand:', error)
      return NextResponse.json({ error: 'Brand not found' }, { status: 404 })
    }

    return NextResponse.json({ data: brand })
  } catch (error) {
    console.error('Error in brand GET:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const { name, description, logo_url, website_url, is_active } = body

    if (!name || name.trim() === '') {
      return NextResponse.json({ error: 'Brand name is required' }, { status: 400 })
    }

    const supabase = getSupabaseAdmin()
    
    const { data: brand, error } = await supabase
      .from('brands')
      .update({
        name: name.trim(),
        description: description?.trim() || null,
        logo_url: logo_url?.trim() || null,
        website_url: website_url?.trim() || null,
        is_active: is_active ?? true,
        updated_at: new Date().toISOString()
      })
      .eq('id', params.id)
      .select()
      .single()

    if (error) {
      console.error('Error updating brand:', error)
      if (error.code === '23505') {
        return NextResponse.json({ error: 'Brand name already exists' }, { status: 409 })
      }
      return NextResponse.json({ error: 'Failed to update brand' }, { status: 500 })
    }

    return NextResponse.json({ data: brand })
  } catch (error) {
    console.error('Error in brand PUT:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const supabase = getSupabaseAdmin()
    
    // Check if brand is being used by any products
    const { data: products, error: checkError } = await supabase
      .from('products')
      .select('id')
      .eq('brand_id', params.id)
      .limit(1)

    if (checkError) {
      console.error('Error checking brand usage:', checkError)
      return NextResponse.json({ error: 'Failed to verify brand usage' }, { status: 500 })
    }

    if (products && products.length > 0) {
      return NextResponse.json({ 
        error: 'Cannot delete brand that is being used by products' 
      }, { status: 409 })
    }

    const { error } = await supabase
      .from('brands')
      .delete()
      .eq('id', params.id)

    if (error) {
      console.error('Error deleting brand:', error)
      return NextResponse.json({ error: 'Failed to delete brand' }, { status: 500 })
    }

    return NextResponse.json({ message: 'Brand deleted successfully' })
  } catch (error) {
    console.error('Error in brand DELETE:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
