"use client";

import { useLanguage } from '@/lib/contexts/LanguageContext';
import { useTheme } from '@/lib/contexts/ThemeContext';

export default function Hero() {
  const { t } = useLanguage();
  const { theme } = useTheme();

  return (
    <section className={`relative h-screen sm:h-96 transition-colors duration-300 ${
      theme === 'dark' 
        ? 'bg-gradient-to-r from-gray-900 to-gray-800' 
        : 'bg-gradient-to-r from-amber-900 to-amber-800'
    }`}>
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(/Hero.jpg)',
        }}
      >
        <div className={`absolute inset-0 transition-colors duration-300 ${
          theme === 'dark' ? 'bg-black bg-opacity-70' : 'bg-black bg-opacity-50'
        }`}></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-center sm:justify-start">
        <div className="text-white max-w-2xl text-center sm:text-left px-4 sm:px-0">
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 leading-tight">
            {t('heroTitle')}<br />
            {t('heroSubtitle')}
          </h1>
          <p className="text-sm sm:text-base md:text-lg mb-4 sm:mb-6 opacity-90 leading-relaxed">
            {t('heroDescription')}
          </p>
          <button className="bg-green-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-md hover:bg-green-700 transition-all duration-300 font-medium text-sm sm:text-base shadow-lg hover:shadow-xl transform hover:scale-105 w-full sm:w-auto min-h-[40px] sm:min-h-[48px]">
            <a href="/auth/signin" className="block">{t('startAnalysis')}</a>
          </button>
        </div>
      </div>
    </section>
  );
}