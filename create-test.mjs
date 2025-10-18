import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://vjiybpiuquttbaimywbt.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZqaXlicGl1cXV0dGJhaW15d2J0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA3MjE2NDEsImV4cCI6MjA3NjI5NzY0MX0.NTCaR5KcpTBoOBk7yQZBeeBjLbdgkrnZYLL4ZcNZHyo'

const supabase = createClient(supabaseUrl, supabaseAnonKey)

const testEmail = 'test@aigenda.app'
const testPassword = 'Test123456!'

console.log('Creating test account...')

const { data, error } = await supabase.auth.signUp({
  email: testEmail,
  password: testPassword,
})

if (error) {
  console.error('Error:', error.message)
} else {
  console.log('\n✅ Test account created!')
  console.log('\nLogin credentials:')
  console.log('Email:', testEmail)
  console.log('Password:', testPassword)
}
