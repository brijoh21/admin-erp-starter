const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = 'https://keuhsbyqxdgodysxhuul.supabase.co'
const supabaseServiceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtldWhzYnlxeGRnb2R5c3hodXVsIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc1NzM3MTE2MCwiZXhwIjoyMDcyOTQ3MTYwfQ.MshH06mg2kBv6D4ejpqbfJbePc-ze-ODimlpWEMYgF0'

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
})

async function syncUsers() {
  try {
    console.log('🔄 Syncing Supabase Auth users with database...')

    // Get all auth users
    const { data: authUsers, error: authError } = await supabase.auth.admin.listUsers()
    
    if (authError) {
      console.error('❌ Error getting auth users:', authError)
      return
    }

    console.log('👥 Found auth users:', authUsers.users.length)

    // Clear existing users and insert new ones with auth UUIDs
    const { error: deleteError } = await supabase
      .from('users')
      .delete()
      .neq('id', '00000000-0000-0000-0000-000000000000') // Delete all

    if (deleteError) {
      console.error('❌ Error clearing users:', deleteError)
      return
    }

    // Insert users with auth UUIDs
    for (const authUser of authUsers.users) {
      const role = authUser.user_metadata?.role || 'cashier'
      const name = authUser.user_metadata?.name || authUser.email.split('@')[0]
      
      const permissions = role === 'super_admin' ? {
        "dashboard": {"read": true}, 
        "products": {"read": true, "write": true, "delete": true}, 
        "inventory": {"read": true, "write": true, "delete": true}, 
        "pos": {"read": true, "write": true}, 
        "purchases": {"read": true, "write": true, "delete": true}, 
        "invoices": {"read": true, "write": true, "delete": true}, 
        "reports": {"read": true}, 
        "settings": {"read": true, "write": true}
      } : {
        "dashboard": {"read": true}, 
        "products": {"read": true}, 
        "pos": {"read": true, "write": true}, 
        "invoices": {"read": true}
      }

      const { error: insertError } = await supabase
        .from('users')
        .insert({
          id: authUser.id,
          email: authUser.email,
          password_hash: 'supabase_managed', // Not needed since Supabase handles auth
          name: name,
          role: role,
          permissions: permissions,
          is_active: true
        })

      if (insertError) {
        console.error(`❌ Error inserting user ${authUser.email}:`, insertError)
      } else {
        console.log(`✅ Synced user: ${authUser.email} (${role})`)
      }
    }

    console.log('🎉 User sync completed!')

  } catch (error) {
    console.error('❌ Script error:', error)
  }
}

syncUsers()
