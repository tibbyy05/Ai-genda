import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.VITE_SUPABASE_URL
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY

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
    return
  }

  console.log('✓ Profile created')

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
    return
  }

  console.log('✓ Subscription created')
  console.log('\n✅ Test account created successfully!')
  console.log('\nLogin credentials:')
  console.log('Email:', testEmail)
  console.log('Password:', testPassword)
  console.log('\nAccess the portal at: /portal/login')
}

createTestAccount()
