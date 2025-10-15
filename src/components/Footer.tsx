'use client';

import { useLanguage } from '@/lib/language-context';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="enhanced-surface border-t enhanced-border py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-white text-sm font-inter">
            {t('footerText')}
          </p>
        </div>
      </div>
    </footer>
  );
}
