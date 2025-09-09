const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = 'https://keuhsbyqxdgodysxhuul.supabase.co'
const supabaseServiceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtldWhzYnlxeGRnb2R5c3hodXVsIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NzM3MTE2MCwiZXhwIjoyMDcyOTQ3MTYwfQ.MshH06mg2kBv6D4ejpqbfJbePc-ze-ODimlpWEMYgF0'

const supabase = createClient(supabaseUrl, supabaseServiceKey)

async function createBucket() {
  try {
    // Create the product-images bucket
    const { data, error } = await supabase.storage.createBucket('product-images', {
      public: true,
      allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
      fileSizeLimit: 5242880 // 5MB
    })

    if (error) {
      if (error.message.includes('already exists')) {
        console.log('✅ Bucket "product-images" already exists')
      } else {
        console.error('❌ Error creating bucket:', error)
      }
    } else {
      console.log('✅ Successfully created bucket "product-images":', data)
    }

    // List all buckets to verify
    const { data: buckets, error: listError } = await supabase.storage.listBuckets()
    
    if (listError) {
      console.error('❌ Error listing buckets:', listError)
    } else {
      console.log('📁 Available buckets:', buckets.map(b => b.name))
    }

  } catch (error) {
    console.error('❌ Script error:', error)
  }
}

createBucket()
