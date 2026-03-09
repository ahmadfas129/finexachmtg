'use client';

import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { useState, useTransition } from 'react';
import { useRouter, usePathname } from 'next/navigation';

export default function Navbar() {
  const t = useTranslations('nav');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Español' },
    { code: 'fr', name: 'Français' },
    { code: 'de', name: 'Deutsch' },
    { code: 'it', name: 'Italiano' },
    { code: 'pt', name: 'Português' },
    { code: 'nl', name: 'Nederlands' },
    { code: 'ru', name: 'Русский' },
    { code: 'zh', name: '中文' },
    { code: 'ja', name: '日本語' },
    { code: 'ko', name: '한국어' },
    { code: 'ar', name: 'العربية' },
    { code: 'hi', name: 'हिन्दी' },
    { code: 'ur', name: 'اردو' },
    { code: 'tr', name: 'Türkçe' },
    { code: 'id', name: 'Bahasa Indonesia' },
    { code: 'th', name: 'ไทย' },
    { code: 'vi', name: 'Tiếng Việt' },
    { code: 'pl', name: 'Polski' },
    { code: 'sv', name: 'Svenska' },
  ];

  const changeLanguage = (newLocale: string) => {
    startTransition(() => {
      // Get the current path without the locale prefix
      const pathWithoutLocale = pathname.replace(`/${locale}`, '');
      // Navigate to the new locale
      router.push(`/${newLocale}${pathWithoutLocale || ''}`);
    });
  };

  return (
    <nav className="bg-gradient-to-r from-blue-900 to-blue-700 text-white sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href={`/${locale}`} className="text-2xl font-bold">
            Finexa Capital
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href={`/${locale}`} className="hover:text-blue-200 transition">{t('home')}</Link>
            <Link href={`/${locale}/markets`} className="hover:text-blue-200 transition">{t('markets')}</Link>
            <Link href={`/${locale}/products`} className="hover:text-blue-200 transition">{t('products')}</Link>
            <Link href={`/${locale}/insights`} className="hover:text-blue-200 transition">{t('insights')}</Link>
            <Link href={`/${locale}/pricing`} className="hover:text-blue-200 transition">{t('pricing')}</Link>
            <Link href={`/${locale}/contact`} className="hover:text-blue-200 transition">{t('contact')}</Link>
            <Link href={`/${locale}/login`} className="hover:text-blue-200 transition">{t('login')}</Link>
            <Link href={`/${locale}/signup`} className="bg-white text-blue-900 px-4 py-2 rounded-md hover:bg-blue-50 transition">{t('signup')}</Link>
            <Link href={`/${locale}/admin/login`} className="bg-yellow-500 text-blue-900 px-4 py-2 rounded-md hover:bg-yellow-400 transition font-semibold">{t('adminLogin')}</Link>
            
            {/* Language Selector */}
            <select
              value={locale}
              onChange={(e) => changeLanguage(e.target.value)}
              disabled={isPending}
              className="bg-blue-800 text-white px-3 py-2 rounded-md border border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:opacity-50"
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href={`/${locale}`} className="block py-2 hover:text-blue-200">{t('home')}</Link>
            <Link href={`/${locale}/markets`} className="block py-2 hover:text-blue-200">{t('markets')}</Link>
            <Link href={`/${locale}/products`} className="block py-2 hover:text-blue-200">{t('products')}</Link>
            <Link href={`/${locale}/insights`} className="block py-2 hover:text-blue-200">{t('insights')}</Link>
            <Link href={`/${locale}/pricing`} className="block py-2 hover:text-blue-200">{t('pricing')}</Link>
            <Link href={`/${locale}/contact`} className="block py-2 hover:text-blue-200">{t('contact')}</Link>
            <Link href={`/${locale}/login`} className="block py-2 hover:text-blue-200">{t('login')}</Link>
            <Link href={`/${locale}/signup`} className="block py-2 hover:text-blue-200">{t('signup')}</Link>
            <Link href={`/${locale}/admin/login`} className="block py-2 bg-yellow-500 text-blue-900 px-4 rounded-md">{t('adminLogin')}</Link>
            
            <select
              value={locale}
              onChange={(e) => changeLanguage(e.target.value)}
              disabled={isPending}
              className="w-full bg-blue-800 text-white px-3 py-2 rounded-md border border-blue-600 disabled:opacity-50"
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
    </nav>
  );
}
