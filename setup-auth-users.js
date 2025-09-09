const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = 'https://keuhsbyqxdgodysxhuul.supabase.co'
const supabaseServiceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtldWhzYnlxeGRnb2R5c3hodXVsIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NzM3MTE2MCwiZXhwIjoyMDcyOTQ3MTYwfQ.MshH06mg2kBv6D4ejpqbfJbePc-ze-ODimlpWEMYgF0'

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})

async function createAuthUsers() {
  try {
    console.log('🔄 Creating admin users in Supabase Auth...')

    // Create Super Admin user
    const { data: superAdmin, error: superAdminError } = await supabase.auth.admin.createUser({
      email: 'super@admin.com',
      password: 'admin123',
      email_confirm: true,
      user_metadata: {
        name: 'Super Admin',
        role: 'super_admin'
      }
    })

    if (superAdminError) {
      if (superAdminError.message.includes('already registered')) {
        console.log('✅ Super Admin user already exists')
      } else {
        console.error('❌ Error creating Super Admin:', superAdminError)
      }
    } else {
      console.log('✅ Successfully created Super Admin user:', superAdmin.user.email)
    }

    // Create Cashier user
    const { data: cashier, error: cashierError } = await supabase.auth.admin.createUser({
      email: 'cashier@user.com',
      password: 'cashier123',
      email_confirm: true,
      user_metadata: {
        name: 'Cashier User',
        role: 'cashier'
      }
    })

    if (cashierError) {
      if (cashierError.message.includes('already registered')) {
        console.log('✅ Cashier user already exists')
      } else {
        console.error('❌ Error creating Cashier:', cashierError)
      }
    } else {
      console.log('✅ Successfully created Cashier user:', cashier.user.email)
    }

    console.log('🎉 Auth setup completed!')

  } catch (error) {
    console.error('❌ Script error:', error)
  }
}

createAuthUsers()
