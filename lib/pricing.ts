export const PRICING_PLANS = {
  starter: {
    name: 'Starter Plan',
    price: 19,
    priceId: 'price_starter', // Replace with actual Stripe price ID
    features: [
      'Basic market insights',
      'Limited data access',
      'Email support',
      'Monthly reports',
    ],
  },
  professional: {
    name: 'Professional Plan',
    price: 49,
    priceId: 'price_professional', // Replace with actual Stripe price ID
    features: [
      'Advanced analytics',
      'Full data access',
      'Email alerts',
      'Priority support',
      'Weekly reports',
      'Custom dashboards',
    ],
  },
  enterprise: {
    name: 'Enterprise Plan',
    price: 99,
    priceId: 'price_enterprise', // Replace with actual Stripe price ID
    features: [
      'All Professional features',
      'Priority support',
      'Custom reports',
      'Dedicated account manager',
      'API access',
      'White-label options',
    ],
  },
}
