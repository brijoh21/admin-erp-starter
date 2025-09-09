import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search')

    const supabaseAdmin = getSupabaseAdmin()
    
    let query = supabaseAdmin
      .from('products')
      .select(`
        *,
        brand:brands!products_brand_id_fkey (
          name
        )
      `)
      .eq('is_active', true)
      .order('name')

    // Add search filter if provided
    if (search && search.trim()) {
      query = query.or(`name.ilike.%${search}%,sku.ilike.%${search}%,barcode.ilike.%${search}%`)
    }

    const { data: products, error } = await query

    if (error) {
      throw error
    }

    return NextResponse.json({
      success: true,
      data: products || []
    })
  } catch (error) {
    console.error('Error fetching POS products:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch products' },
      { status: 500 }
    )
  }
}
