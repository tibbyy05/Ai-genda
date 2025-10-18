export interface PlanConfig {
  id: string
  name: string
  displayName: string
  price: number
  priceId: string
  period: string
  description: string
  features: string[]
  popular?: boolean
}

export const PLANS: Record<string, PlanConfig> = {
  basic: {
    id: 'basic',
    name: 'Starter Plan',
    displayName: 'Starter',
    price: 99,
    priceId: 'price_1SJQZkKDniZiIQ9B0G1xUEwr',
    period: 'month',
    description: 'Perfect for small businesses getting started',
    features: [
      '14-day free trial',
      '100 calls per month',
      '200 text messages',
      'Basic appointment scheduling',
      '5 languages supported',
      'Call analytics dashboard',
      'Fully customized setup by our team'
    ],
    popular: false
  },
  professional: {
    id: 'professional',
    name: 'Professional Plan',
    displayName: 'Professional',
    price: 199,
    priceId: 'price_1SJQa6KDniZiIQ9B80Lzd0fb',
    period: 'month',
    description: 'Ideal for growing businesses',
    features: [
      '14-day free trial',
      '500 calls per month',
      '1,000 text messages',
      'Advanced scheduling & reminders',
      '20+ languages supported',
      'Email support',
      'Priority support',
      'Advanced analytics & insights',
      'Custom AI training',
      'Fully customized setup by our team'
    ],
    popular: true
  },
  enterprise: {
    id: 'enterprise',
    name: 'Enterprise Plan',
    displayName: 'Enterprise',
    price: 399,
    priceId: 'price_1SJQaLKDniZiIQ9BxVHuu6ZF',
    period: 'month',
    description: 'For businesses that need unlimited scale',
    features: [
      '14-day free trial',
      'Unlimited calls',
      'Unlimited text messages',
      'Full calendar sync',
      '50+ languages supported',
      '24/7 dedicated support',
      'Premium analytics suite',
      'CRM integration',
      'All integrations included',
      'Custom voice & personality',
      'API access',
      'White-label options',
      'Fully customized setup by our team'
    ],
    popular: false
  }
}

export const getPlan = (planId: string): PlanConfig | undefined => {
  return PLANS[planId]
}

export const getAllPlans = (): PlanConfig[] => {
  return Object.values(PLANS)
}
