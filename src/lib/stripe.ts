import { loadStripe } from '@stripe/stripe-js'

const stripePublishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY

console.log('Stripe key (first 20 chars):', stripePublishableKey?.substring(0, 20))

if (!stripePublishableKey) {
  throw new Error('Missing Stripe publishable key')
}

if (!stripePublishableKey.startsWith('pk_')) {
  throw new Error('Invalid Stripe publishable key format')
}

export const stripePromise = loadStripe(stripePublishableKey).then(stripe => {
  console.log('Stripe loaded successfully:', !!stripe)
  return stripe
})
