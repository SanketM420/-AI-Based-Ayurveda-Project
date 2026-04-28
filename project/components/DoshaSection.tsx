'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/contexts/LanguageContext';
import { useTheme } from '@/lib/contexts/ThemeContext';

export default function DoshaSection() {
  const { t } = useLanguage();
  const { theme } = useTheme();

  return (
    <section className={`py-16 px-6 relative overflow-hidden transition-colors duration-300 ${
      theme === 'dark' 
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' 
        : 'bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50'
    }`}>
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5">
        <div className="absolute top-10 left-10 text-6xl">🕉️</div>
        <div className="absolute top-20 right-20 text-4xl">🌿</div>
        <div className="absolute bottom-20 left-20 text-5xl">🧘‍♀️</div>
        <div className="absolute bottom-10 right-10 text-4xl">🌸</div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-10 sm:mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full mb-4 sm:mb-6 shadow-lg">
            <span className="text-2xl sm:text-3xl text-white">🕉️</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4 sm:mb-6 leading-tight">
            {t('understandDosha').split(' ').slice(0, 2).join(' ')} <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">{t('understandDosha').split(' ').slice(2).join(' ')}</span>
          </h2>
          <p className="text-base sm:text-xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            {t('doshaDescription')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-10 sm:mb-16">
          {/* Vata Card */}
          <div className={`group rounded-2xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-purple-100 hover:border-purple-300 relative overflow-hidden ${
            theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white'
          }`}>
            <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-br from-purple-100 to-purple-200 rounded-full -translate-y-12 sm:-translate-y-16 translate-x-12 sm:translate-x-16 opacity-50"></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl mb-4 sm:mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <span className="text-xl sm:text-2xl text-white">💨</span>
              </div>
              
              <h3 className={`text-xl sm:text-2xl font-bold mb-3 sm:mb-4 group-hover:text-purple-600 transition-colors ${
                theme === 'dark' ? 'text-white' : 'text-gray-800'
              }`}>
                {t('vata')}
              </h3>
              
              <div className="mb-3 sm:mb-4">
                <span className="inline-flex items-center px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-medium bg-purple-100 text-purple-800 mb-2">
                  Air + Space
                </span>
              </div>
              
              <p className={`leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
              }`}>
                Governs movement, breathing, and nervous system. Creative, energetic, and quick-thinking, 
                but prone to anxiety and irregularity when imbalanced.
              </p>
              
              <div className="space-y-2 text-xs sm:text-sm">
                <div className={`flex items-center ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <span className="w-2 h-2 bg-purple-500 rounded-full mr-2 sm:mr-3"></span>
                  <span>Movement & Circulation</span>
                </div>
                <div className={`flex items-center ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <span className="w-2 h-2 bg-purple-500 rounded-full mr-2 sm:mr-3"></span>
                  <span>Nervous System</span>
                </div>
                <div className={`flex items-center ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <span className="w-2 h-2 bg-purple-500 rounded-full mr-2 sm:mr-3"></span>
                  <span>Creativity & Communication</span>
                </div>
              </div>
            </div>
          </div>

          {/* Pitta Card */}
          <div className={`group rounded-2xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-orange-100 hover:border-orange-300 relative overflow-hidden ${
            theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white'
          }`}>
            <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-br from-orange-100 to-orange-200 rounded-full -translate-y-12 sm:-translate-y-16 translate-x-12 sm:translate-x-16 opacity-50"></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl mb-4 sm:mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <span className="text-xl sm:text-2xl text-white">🔥</span>
              </div>
              
              <h3 className={`text-xl sm:text-2xl font-bold mb-3 sm:mb-4 group-hover:text-orange-600 transition-colors ${
                theme === 'dark' ? 'text-white' : 'text-gray-800'
              }`}>
                {t('pitta')}
              </h3>
              
              <div className="mb-3 sm:mb-4">
                <span className="inline-flex items-center px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-medium bg-orange-100 text-orange-800 mb-2">
                  Fire + Water
                </span>
              </div>
              
              <p className={`leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
              }`}>
                Controls digestion, metabolism, and transformation. Intelligent, focused, and driven, 
                but can become irritable and overheated when out of balance.
              </p>
              
              <div className="space-y-2 text-xs sm:text-sm">
                <div className={`flex items-center ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <span className="w-2 h-2 bg-orange-500 rounded-full mr-2 sm:mr-3"></span>
                  <span>Digestion & Metabolism</span>
                </div>
                <div className={`flex items-center ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <span className="w-2 h-2 bg-orange-500 rounded-full mr-2 sm:mr-3"></span>
                  <span>Body Temperature</span>
                </div>
                <div className={`flex items-center ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <span className="w-2 h-2 bg-orange-500 rounded-full mr-2 sm:mr-3"></span>
                  <span>Intelligence & Focus</span>
                </div>
              </div>
            </div>
          </div>

          {/* Kapha Card */}
          <div className={`group rounded-2xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-green-100 hover:border-green-300 relative overflow-hidden ${
            theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white'
          }`}>
            <div className="absolute top-0 right-0 w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-br from-green-100 to-green-200 rounded-full -translate-y-12 sm:-translate-y-16 translate-x-12 sm:translate-x-16 opacity-50"></div>
            
            <div className="relative z-10">
              <div className="flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl mb-4 sm:mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                <span className="text-xl sm:text-2xl text-white">🌍</span>
              </div>
              
              <h3 className={`text-xl sm:text-2xl font-bold mb-3 sm:mb-4 group-hover:text-green-600 transition-colors ${
                theme === 'dark' ? 'text-white' : 'text-gray-800'
              }`}>
                {t('kapha')}
              </h3>
              
              <div className="mb-3 sm:mb-4">
                <span className="inline-flex items-center px-2 py-1 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-medium bg-green-100 text-green-800 mb-2">
                  Earth + Water
                </span>
              </div>
              
              <p className={`leading-relaxed mb-4 sm:mb-6 text-sm sm:text-base ${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
              }`}>
                Provides structure, stability, and immunity. Calm, steady, and nurturing, 
                but may experience sluggishness and weight gain when imbalanced.
              </p>
              
              <div className="space-y-2 text-xs sm:text-sm">
                <div className={`flex items-center ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2 sm:mr-3"></span>
                  <span>Structure & Stability</span>
                </div>
                <div className={`flex items-center ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2 sm:mr-3"></span>
                  <span>Immunity & Strength</span>
                </div>
                <div className={`flex items-center ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2 sm:mr-3"></span>
                  <span>Emotional Balance</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Element */}
        <div className={`text-center rounded-2xl p-6 sm:p-8 shadow-xl border border-gray-100 ${
          theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white'
        }`}>
          <div className="flex items-center justify-center space-x-2 sm:space-x-4 mb-4 sm:mb-6">
            <div className="w-3 h-3 sm:w-4 sm:h-4 bg-purple-500 rounded-full animate-pulse"></div>
            <div className="w-3 h-3 sm:w-4 sm:h-4 bg-orange-500 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
            <div className="w-3 h-3 sm:w-4 sm:h-4 bg-green-500 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
          </div>
          <h3 className={`text-xl sm:text-2xl font-bold mb-3 sm:mb-4 ${
            theme === 'dark' ? 'text-white' : 'text-gray-800'
          }`}>
            Most people have a combination of doshas
          </h3>
          <p className={`mb-4 sm:mb-6 max-w-2xl mx-auto text-sm sm:text-base ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Your unique constitution is determined by the proportion of each dosha in your body and mind. 
            Understanding your dominant doshas helps create personalized wellness strategies.
          </p>
          <Link 
            href="/auth/signin" 
            className="inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 text-sm sm:text-base"
          >
            <span>Discover Your Dosha Balance</span>
            <span className="text-lg sm:text-xl">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}