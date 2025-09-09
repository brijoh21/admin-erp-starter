import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase'

export async function GET() {
  try {
    const supabase = getSupabaseAdmin()
    
    const { data: brands, error } = await supabase
      .from('brands')
      .select('*')
      .order('name', { ascending: true })

    if (error) {
      console.error('Error fetching brands:', error)
      return NextResponse.json({ error: 'Failed to fetch brands' }, { status: 500 })
    }

    return NextResponse.json({ data: brands })
  } catch (error) {
    console.error('Error in brands GET:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, description, logo_url, website_url, is_active } = body

    if (!name || name.trim() === '') {
      return NextResponse.json({ error: 'Brand name is required' }, { status: 400 })
    }

    const supabase = getSupabaseAdmin()
    
    const { data: brand, error } = await supabase
      .from('brands')
      .insert({
        name: name.trim(),
        description: description?.trim() || null,
        logo_url: logo_url?.trim() || null,
        website_url: website_url?.trim() || null,
        is_active: is_active ?? true
      })
      .select()
      .single()

    if (error) {
      console.error('Error creating brand:', error)
      if (error.code === '23505') {
        return NextResponse.json({ error: 'Brand name already exists' }, { status: 409 })
      }
      return NextResponse.json({ error: 'Failed to create brand' }, { status: 500 })
    }

    return NextResponse.json({ data: brand }, { status: 201 })
  } catch (error) {
    console.error('Error in brands POST:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
