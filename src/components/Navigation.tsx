'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';
import { Language } from '@/lib/translations';

export default function Navigation() {
  const { language, setLanguage, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const languages: { code: Language; name: string }[] = [
    { code: 'en', name: 'EN' },
    { code: 'ms', name: 'BM' },
    { code: 'zh', name: '中文' },
  ];

  return (
    <nav className="enhanced-surface backdrop-blur-sm border-b enhanced-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-white hover:text-blue-200 transition-colors font-inter enhanced-text-shadow">
            {t('heroTitle')}
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-white hover:text-blue-200 transition-colors font-medium font-inter">
              {t('home')}
            </Link>
            <Link href="/services" className="text-white hover:text-blue-200 transition-colors font-medium font-inter">
              {t('services')}
            </Link>
            <Link href="/about" className="text-white hover:text-blue-200 transition-colors font-medium font-inter">
              {t('about')}
            </Link>
            <Link href="/contact" className="text-white hover:text-blue-200 transition-colors font-medium font-inter">
              {t('contact')}
            </Link>
            <Link href="/admin" className="text-white hover:text-blue-200 transition-colors font-medium font-inter">
              {t('admin')}
            </Link>

            {/* Language Switcher */}
            <div className="flex items-center space-x-2 border-l enhanced-border pl-4">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-300 font-inter ${
                    language === lang.code
                      ? 'bg-white text-blue-900 enhanced-shadow'
                      : 'text-white hover:bg-white hover:bg-opacity-10 hover:scale-105'
                  }`}
                >
                  {lang.name}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-blue-200 transition-colors"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t enhanced-border">
            <div className="flex flex-col space-y-4">
              <Link
                href="/"
                className="text-white hover:text-blue-200 transition-colors font-medium font-inter"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('home')}
              </Link>
              <Link
                href="/services"
                className="text-white hover:text-blue-200 transition-colors font-medium font-inter"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('services')}
              </Link>
              <Link
                href="/about"
                className="text-white hover:text-blue-200 transition-colors font-medium font-inter"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('about')}
              </Link>
              <Link
                href="/contact"
                className="text-white hover:text-blue-200 transition-colors font-medium font-inter"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('contact')}
              </Link>
              <Link
                href="/admin"
                className="text-white hover:text-blue-200 transition-colors font-medium font-inter"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('admin')}
              </Link>

              {/* Mobile Language Switcher */}
              <div className="flex items-center space-x-2 pt-4 border-t enhanced-border">
                <span className="text-white text-sm font-medium font-inter">Language:</span>
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className={`px-2 py-1 rounded text-sm font-medium transition-colors font-inter ${
                      language === lang.code
                        ? 'bg-white text-blue-900'
                        : 'text-white hover:bg-white hover:bg-opacity-10'
                    }`}
                  >
                    {lang.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
