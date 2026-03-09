'use client';

import { useTranslations } from 'next-intl';

export default function ProductsPage() {
  const t = useTranslations('nav');

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t('products')}</h1>
          <p className="text-xl text-blue-100">Comprehensive Financial Data Solutions</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <div className="text-5xl mb-4">📊</div>
            <h3 className="text-2xl font-bold mb-4 text-blue-900">Market Data Platform</h3>
            <p className="text-gray-600 mb-4">
              Real-time and historical market data across all major asset classes with low-latency delivery.
            </p>
            <ul className="space-y-2 text-gray-700">
              <li>✓ Real-time streaming data</li>
              <li>✓ Historical database</li>
              <li>✓ Market depth & order book</li>
              <li>✓ Custom data feeds</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg">
            <div className="text-5xl mb-4">📈</div>
            <h3 className="text-2xl font-bold mb-4 text-blue-900">Analytics Suite</h3>
            <p className="text-gray-600 mb-4">
              Advanced analytical tools for technical and fundamental analysis of financial instruments.
            </p>
            <ul className="space-y-2 text-gray-700">
              <li>✓ Technical indicators</li>
              <li>✓ Chart patterns recognition</li>
              <li>✓ Fundamental metrics</li>
              <li>✓ Risk analytics</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg">
            <div className="text-5xl mb-4">🔔</div>
            <h3 className="text-2xl font-bold mb-4 text-blue-900">Alert System</h3>
            <p className="text-gray-600 mb-4">
              Customizable alerts and notifications to stay informed about market movements.
            </p>
            <ul className="space-y-2 text-gray-700">
              <li>✓ Price alerts</li>
              <li>✓ Technical indicator alerts</li>
              <li>✓ News alerts</li>
              <li>✓ Multi-channel delivery</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg">
            <div className="text-5xl mb-4">🔌</div>
            <h3 className="text-2xl font-bold mb-4 text-blue-900">API Access</h3>
            <p className="text-gray-600 mb-4">
              RESTful and WebSocket APIs for seamless integration with your applications.
            </p>
            <ul className="space-y-2 text-gray-700">
              <li>✓ REST API</li>
              <li>✓ WebSocket streaming</li>
              <li>✓ Comprehensive documentation</li>
              <li>✓ Client libraries</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
