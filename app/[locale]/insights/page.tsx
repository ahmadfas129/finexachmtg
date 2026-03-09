'use client';

import { useTranslations } from 'next-intl';

export default function InsightsPage() {
  const t = useTranslations('nav');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('insights')}</h1>
          <p className="text-xl text-blue-100">Expert Analysis & Market Intelligence</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="text-blue-600 text-sm font-semibold mb-2">MARKET ANALYSIS</div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">Global Equity Markets Rally on Economic Data</h3>
            <p className="text-gray-600 mb-4">
              Major indices posted strong gains as positive economic indicators boosted investor confidence...
            </p>
            <div className="text-sm text-gray-500">March 9, 2026</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="text-blue-600 text-sm font-semibold mb-2">FIXED INCOME</div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">Bond Yields Stabilize Amid Central Bank Signals</h3>
            <p className="text-gray-600 mb-4">
              Government bond yields showed signs of stabilization following recent central bank communications...
            </p>
            <div className="text-sm text-gray-500">March 8, 2026</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="text-blue-600 text-sm font-semibold mb-2">COMMODITIES</div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">Oil Prices Surge on Supply Concerns</h3>
            <p className="text-gray-600 mb-4">
              Crude oil prices jumped significantly as geopolitical tensions raised concerns about supply disruptions...
            </p>
            <div className="text-sm text-gray-500">March 7, 2026</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="text-blue-600 text-sm font-semibold mb-2">FOREX</div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">Dollar Strengthens Against Major Currencies</h3>
            <p className="text-gray-600 mb-4">
              The US dollar gained ground against major currencies as investors sought safe-haven assets...
            </p>
            <div className="text-sm text-gray-500">March 6, 2026</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="text-blue-600 text-sm font-semibold mb-2">CRYPTO</div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">Digital Assets Show Resilience</h3>
            <p className="text-gray-600 mb-4">
              Cryptocurrency markets demonstrated resilience with Bitcoin and major altcoins posting modest gains...
            </p>
            <div className="text-sm text-gray-500">March 5, 2026</div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <div className="text-blue-600 text-sm font-semibold mb-2">RESEARCH</div>
            <h3 className="text-xl font-bold mb-3 text-gray-900">Q1 2026 Market Outlook</h3>
            <p className="text-gray-600 mb-4">
              Our comprehensive analysis of market trends and investment opportunities for the first quarter...
            </p>
            <div className="text-sm text-gray-500">March 1, 2026</div>
          </div>
        </div>

        <div className="bg-blue-900 text-white p-8 rounded-lg text-center">
          <h2 className="text-3xl font-bold mb-4">Subscribe to Our Research</h2>
          <p className="text-xl mb-6 text-blue-100">
            Get exclusive market insights and analysis delivered to your inbox
          </p>
          <button className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition">
            Subscribe Now
          </button>
        </div>
      </div>
    </div>
  );
}
