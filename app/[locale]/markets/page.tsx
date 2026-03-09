'use client';

import { useTranslations } from 'next-intl';

export default function MarketsPage() {
  const t = useTranslations('nav');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('markets')}</h1>
          <p className="text-xl text-blue-100">Global Financial Markets Data & Analytics</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold mb-4 text-blue-900">Equities</h3>
            <p className="text-gray-600 mb-4">
              Access real-time data for stocks, ETFs, and indices from major global exchanges.
            </p>
            <ul className="space-y-2 text-gray-700">
              <li>✓ NYSE, NASDAQ, LSE</li>
              <li>✓ Real-time quotes</li>
              <li>✓ Historical data</li>
              <li>✓ Market depth</li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold mb-4 text-blue-900">Fixed Income</h3>
            <p className="text-gray-600 mb-4">
              Comprehensive bond market data and analytics for informed fixed income trading.
            </p>
            <ul className="space-y-2 text-gray-700">
              <li>✓ Government bonds</li>
              <li>✓ Corporate bonds</li>
              <li>✓ Yield curves</li>
              <li>✓ Credit ratings</li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold mb-4 text-blue-900">Derivatives</h3>
            <p className="text-gray-600 mb-4">
              Options, futures, and other derivatives data from major exchanges worldwide.
            </p>
            <ul className="space-y-2 text-gray-700">
              <li>✓ Options chains</li>
              <li>✓ Futures contracts</li>
              <li>✓ Greeks calculation</li>
              <li>✓ Volume & open interest</li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold mb-4 text-blue-900">Foreign Exchange</h3>
            <p className="text-gray-600 mb-4">
              Live FX rates and currency market data for major and exotic currency pairs.
            </p>
            <ul className="space-y-2 text-gray-700">
              <li>✓ 150+ currency pairs</li>
              <li>✓ Real-time rates</li>
              <li>✓ Historical data</li>
              <li>✓ Cross rates</li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold mb-4 text-blue-900">Commodities</h3>
            <p className="text-gray-600 mb-4">
              Track prices for energy, metals, agriculture, and other commodity markets.
            </p>
            <ul className="space-y-2 text-gray-700">
              <li>✓ Energy (Oil, Gas)</li>
              <li>✓ Precious metals</li>
              <li>✓ Agricultural</li>
              <li>✓ Industrial metals</li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold mb-4 text-blue-900">Cryptocurrencies</h3>
            <p className="text-gray-600 mb-4">
              Digital asset market data including Bitcoin, Ethereum, and altcoins.
            </p>
            <ul className="space-y-2 text-gray-700">
              <li>✓ 1000+ cryptocurrencies</li>
              <li>✓ Real-time prices</li>
              <li>✓ Market cap data</li>
              <li>✓ Trading volumes</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
