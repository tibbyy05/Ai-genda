import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://oezdfnltknfyzljfagkn.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9lemRmbmx0a25meXpsamZhZ2tuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA3MjA0NDIsImV4cCI6MjA3NjI5NjQ0Mn0.oJG16NYxSWMNcL8Tn99VuQBTkim7fDJn9P9zSNrXmQg'

const supabase = createClient(supabaseUrl, supabaseAnonKey)

async function createTestAccount() {
  console.log('Creating test account...')

  const testEmail = 'test@example.com'
  const testPassword = 'test123456'

  const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
    email: testEmail,
    password: testPassword,
  })

  if (signUpError) {
    console.error('Error creating account:', signUpError.message)
    return
  }

  if (!signUpData.user) {
    console.error('No user data returned')
    return
  }

  console.log('✓ User account created:', testEmail)
  console.log('User ID:', signUpData.user.id)

  const { error: profileError } = await supabase
    .from('profiles')
    .insert([{
      id: signUpData.user.id,
      email: testEmail,
      full_name: 'Test User',
      phone: '(555) 123-4567',
    }])

  if (profileError) {
    console.error('Error creating profile:', profileError.message)
  } else {
    console.log('✓ Profile created')
  }

  const { error: subError } = await supabase
    .from('subscriptions')
    .insert([{
      user_id: signUpData.user.id,
      plan_name: 'Professional',
      plan_price: 149,
      status: 'active',
      payment_method_last4: '4242',
      payment_method_type: 'card',
      billing_email: testEmail,
    }])

  if (subError) {
    console.error('Error creating subscription:', subError.message)
  } else {
    console.log('✓ Subscription created')
  }

  console.log('\n✅ Test account created successfully!')
  console.log('\nLogin credentials:')
  console.log('Email:', testEmail)
  console.log('Password:', testPassword)
  console.log('\nAccess the portal at: /portal/login')
}

createTestAccount()
