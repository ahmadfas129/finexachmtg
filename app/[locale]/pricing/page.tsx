'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { PRICING_PLANS } from '@/lib/pricing';

export default function PricingPage() {
  const t = useTranslations('pricing');
  const [loading, setLoading] = useState<string | null>(null);

  const handleSubscribe = async (planName: string) => {
    setLoading(planName);
    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan: planName }),
      });

      const data = await res.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        alert('Error creating checkout session');
      }
    } catch (error) {
      console.error('Subscription error:', error);
      alert('Failed to initiate checkout');
    } finally {
      setLoading(null);
    }
  };

  const plans = [
    {
      key: 'starter',
      ...PRICING_PLANS.starter,
      name: t('starter'),
    },
    {
      key: 'professional',
      ...PRICING_PLANS.professional,
      name: t('professional'),
      featured: true,
    },
    {
      key: 'enterprise',
      ...PRICING_PLANS.enterprise,
      name: t('enterprise'),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('title')}</h1>
          <p className="text-xl text-blue-100">{t('subtitle')}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan: any) => (
            <div
              key={plan.key}
              className={`bg-white rounded-2xl shadow-lg overflow-hidden ${
                plan.featured ? 'ring-4 ring-blue-500 transform scale-105' : ''
              }`}
            >
              {plan.featured && (
                <div className="bg-blue-500 text-white text-center py-2 font-semibold">
                  MOST POPULAR
                </div>
              )}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-5xl font-bold text-gray-900">${plan.price}</span>
                  <span className="text-gray-600">{t('monthly')}</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature: string, index: number) => (
                    <li key={index} className="flex items-start">
                      <svg
                        className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => handleSubscribe(plan.key)}
                  disabled={loading === plan.key}
                  className={`w-full py-4 px-6 rounded-lg font-semibold text-lg transition ${
                    plan.featured
                      ? 'bg-blue-600 hover:bg-blue-700 text-white'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                  } disabled:opacity-50`}
                >
                  {loading === plan.key ? 'Loading...' : t('subscribe')}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 text-gray-600">
          <p>All plans include 14-day free trial. Cancel anytime.</p>
          <p className="mt-2">Secure payment powered by Stripe</p>
        </div>
      </div>
    </div>
  );
}
