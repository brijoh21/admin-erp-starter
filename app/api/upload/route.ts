import { NextResponse } from 'next/server'
import { v2 as cloudinary } from 'cloudinary'

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || 'dstecu1ai',
  api_key: process.env.CLOUDINARY_API_KEY || '312444721858776',
  api_secret: process.env.CLOUDINARY_API_SECRET || 'qxMC4mfSazSbq77zNVuC2eWEf-A'
})

async function deleteOldImage(imageUrl: string) {
  try {
    if (imageUrl && imageUrl.includes('cloudinary')) {
      const publicId = imageUrl.split('/').pop()?.split('.')[0]
      if (publicId) {
        await cloudinary.uploader.destroy(`restaurant/categories/${publicId}`)
      }
    }
  } catch (error) {
    console.error('Error deleting old image:', error)
    // Don't throw error, just log it
  }
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as Blob | null
    const oldImageUrl = formData.get('oldImageUrl') as string | null
    
    if (!file) {
      return NextResponse.json(
        { success: false, error: 'No file provided' },
        { status: 400 }
      )
    }

    // Convert blob to base64
    const buffer = Buffer.from(await file.arrayBuffer())
    const base64String = `data:${file.type};base64,${buffer.toString('base64')}`

    // Upload to Cloudinary
    const uploadResponse = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload(
        base64String,
        {
          folder: 'restaurant/categories',
          resource_type: 'auto'
        },
        (error, result) => {
          if (error) reject(error)
          else resolve(result)
        }
      )
    })

    // If upload successful and there's an old image, delete it
    if (oldImageUrl) {
      await deleteOldImage(oldImageUrl)
    }

    return NextResponse.json({
      success: true,
      url: (uploadResponse as any).secure_url
    })

  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to upload file',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
} 