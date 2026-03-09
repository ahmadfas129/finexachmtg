'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';

export default function Home() {
  const t = useTranslations('home');

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              {t('title')}
            </h1>
            <p className="text-2xl md:text-3xl mb-8 text-blue-100">
              {t('subtitle')}
            </p>
            <p className="text-lg md:text-xl mb-10 text-blue-50">
              {t('description')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/signup"
                className="bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition shadow-lg"
              >
                {t('getStarted')}
              </Link>
              <Link
                href="/pricing"
                className="bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-600 transition border-2 border-blue-400"
              >
                {t('learnMore')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
            Our Services
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
              <div className="text-blue-600 text-4xl mb-4">📊</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Real-Time Data</h3>
              <p className="text-gray-600">
                Access live market data and financial information from global exchanges.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
              <div className="text-blue-600 text-4xl mb-4">📈</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Advanced Analytics</h3>
              <p className="text-gray-600">
                Powerful tools for technical and fundamental analysis of financial markets.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition">
              <div className="text-blue-600 text-4xl mb-4">🔔</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Market Insights</h3>
              <p className="text-gray-600">
                Expert analysis and insights to help you make informed decisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-900 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands of traders and investors using Finexa Capital Markets
          </p>
          <Link
            href="/pricing"
            className="bg-white text-blue-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition inline-block"
          >
            View Pricing Plans
          </Link>
        </div>
      </section>
    </div>
  );
}
