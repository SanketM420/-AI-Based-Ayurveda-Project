"use client";

import { useLanguage } from '@/lib/contexts/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="py-8 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-green-800 to-teal-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-8">
          <div className="bg-green-50 p-4 rounded-lg">
            <h4 className="font-bold text-green-800 mb-3 text-base sm:text-lg">{t('quickLinks')}</h4>
            <ul className="space-y-2 text-sm sm:text-base text-green-700">
              <li><a href="/" className="hover:text-green-900 transition-colors">{t('home')}</a></li>
              <li><a href="/about" className="hover:text-green-900 transition-colors">{t('healthAnalysis')}</a></li>
              <li><a href="/about" className="hover:text-green-900 transition-colors">{t('about')}</a></li>
              <li><a href="/contact" className="hover:text-green-900 transition-colors">{t('contact')}</a></li>
            </ul>
          </div>

          <div className="bg-teal-50 p-4 rounded-lg">
            <h4 className="font-bold text-teal-800 mb-3 text-base sm:text-lg">{t('resources')}</h4>
            <ul className="space-y-2 text-sm sm:text-base text-teal-700">
              <li><a href="#" className="hover:text-teal-900 transition-colors">{t('ayurvedaResearch')}</a></li>
              <li><a href="#" className="hover:text-teal-900 transition-colors">{t('healthGuidelines')}</a></li>
              <li><a href="#" className="hover:text-teal-900 transition-colors">{t('privacyPolicy')}</a></li>
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-1 bg-emerald-50 p-4 rounded-lg">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-teal-600 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold">🕉</span>
              </div>
              <span className="text-emerald-800 font-semibold text-lg">AyurInsights</span>
            </div>
            <p className="text-emerald-700 text-sm sm:text-base leading-relaxed">
              {t('bridgingAncientWisdom')}
            </p>
          </div>
        </div>

        <div className="text-center pt-4 border-t border-green-700 bg-gradient-to-r from-green-900 to-teal-900">
          <p className="text-sm sm:text-base text-green-100">
            © 2025 AyurInsights. {t('allRightsReserved')}
          </p>
        </div>
      </div>
    </footer>
  );
}