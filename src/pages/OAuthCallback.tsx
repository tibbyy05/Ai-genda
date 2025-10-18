import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { exchangeCodeForTokens } from '../lib/googleOAuth'

function OAuthCallback() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [status, setStatus] = useState<'processing' | 'success' | 'error'>('processing')
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    handleOAuthCallback()
  }, [])

  const handleOAuthCallback = async () => {
    try {
      const code = searchParams.get('code')
      const state = searchParams.get('state')
      const error = searchParams.get('error')

      if (error) {
        throw new Error(`OAuth error: ${error}`)
      }

      if (!code || !state) {
        throw new Error('Missing code or state parameter')
      }

      const { data: stateData, error: stateError } = await supabase
        .from('oauth_states')
        .select('user_id')
        .eq('state', state)
        .maybeSingle()

      if (stateError || !stateData) {
        throw new Error('Invalid state parameter')
      }

      const tokens = await exchangeCodeForTokens(code)

      const { error: insertError } = await supabase
        .from('oauth_tokens')
        .upsert({
          user_id: stateData.user_id,
          provider: 'google',
          access_token: tokens.access_token,
          refresh_token: tokens.refresh_token,
          token_expiry: new Date(Date.now() + tokens.expires_in * 1000).toISOString(),
          scopes: tokens.scope.split(' ')
        }, {
          onConflict: 'user_id,provider'
        })

      if (insertError) {
        throw insertError
      }

      await supabase
        .from('oauth_states')
        .delete()
        .eq('state', state)

      setStatus('success')

      // Notify original tab and redirect
      if (window.opener && !window.opener.closed) {
        window.opener.postMessage({ type: 'oauth_success' }, window.location.origin)
      }

      setTimeout(() => {
        window.location.href = '/portal/dashboard'
      }, 1500)
    } catch (error) {
      console.error('OAuth callback error:', error)
      setStatus('error')
      setErrorMessage(error instanceof Error ? error.message : 'An error occurred')

      setTimeout(() => {
        navigate('/portal/dashboard')
      }, 3000)
    }
  }

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      padding: '20px',
      textAlign: 'center'
    }}>
      {status === 'processing' && (
        <>
          <div style={{
            width: '50px',
            height: '50px',
            border: '4px solid #f3f3f3',
            borderTop: '4px solid #3b82f6',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }} />
          <h2 style={{ marginTop: '20px' }}>Connecting your Google account...</h2>
          <p>Please wait while we complete the connection.</p>
        </>
      )}

      {status === 'success' && (
        <>
          <div style={{
            width: '50px',
            height: '50px',
            backgroundColor: '#10b981',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '30px'
          }}>✓</div>
          <h2 style={{ marginTop: '20px', color: '#10b981' }}>Successfully connected!</h2>
          <p>Redirecting you back to the portal...</p>
        </>
      )}

      {status === 'error' && (
        <>
          <div style={{
            width: '50px',
            height: '50px',
            backgroundColor: '#ef4444',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '30px'
          }}>✕</div>
          <h2 style={{ marginTop: '20px', color: '#ef4444' }}>Connection failed</h2>
          <p>{errorMessage}</p>
          <p style={{ marginTop: '10px', fontSize: '14px', color: '#666' }}>
            Redirecting to portal...
          </p>
        </>
      )}

      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  )
}

export default OAuthCallback
