import { config } from 'dotenv';
config();

const SUPABASE_URL = process.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.VITE_SUPABASE_ANON_KEY;

const testRecord = {
  name: "Test User",
  email: "testuser@example.com",
  phone: "(555) 123-4567",
  message: "Business: Test Business\n\nThis is a test message to verify email functionality.",
  created_at: new Date().toISOString()
};

async function testEmail() {
  try {
    const response = await fetch(
      `${SUPABASE_URL}/functions/v1/sync-to-google-sheets`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${SUPABASE_ANON_KEY}`
        },
        body: JSON.stringify({ record: testRecord })
      }
    );

    const result = await response.json();
    console.log('Response status:', response.status);
    console.log('Response:', result);

    if (!response.ok) {
      console.error('Error:', result);
    } else {
      console.log('Success! Check your email at ai.genda@yahoo.com');
    }
  } catch (error) {
    console.error('Error:', error.message);
  }
}

testEmail();
