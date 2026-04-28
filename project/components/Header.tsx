'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/lib/contexts/LanguageContext';
import { useTheme } from '@/lib/contexts/ThemeContext';
import { Sun, Moon, Menu, X, Navigation } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const { t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-gradient-to-r from-green-50 to-emerald-50 dark:bg-gradient-to-r dark:from-gray-900 dark:to-gray-800 shadow-sm border-b border-green-100 dark:border-gray-700 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src="/Logo.jpg"
              alt="AyurvedaAI logo"
              width={40}
              height={40}
              className="rounded-lg shadow-lg object-contain w-8 h-8 sm:w-10 sm:h-10"
              priority
            />
            <span className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white text-flexible">
              {t('ayurvedaAI')}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              href="/" 
              className="text-green-700 dark:text-gray-300 hover:text-green-800 dark:hover:text-green-400 transition-colors font-medium"
            >
              {t('home')}
            </Link>
            <Link 
              href="/features" 
              className="text-green-700 dark:text-gray-300 hover:text-green-800 dark:hover:text-green-400 transition-colors font-medium"
            >
              {t('features')}
            </Link>
            <Link 
              href="/how-it-works" 
              className="text-green-700 dark:text-gray-300 hover:text-green-800 dark:hover:text-green-400 transition-colors font-medium"
            >
              {t('howItWorks')}
            </Link>
            <Link 
              href="/about" 
              className="text-green-700 dark:text-gray-300 hover:text-green-800 dark:hover:text-green-400 transition-colors font-medium"
            >
              {t('about')}
            </Link>
            <Link 
              href="/contact" 
              className="text-green-700 dark:text-gray-300 hover:text-green-800 dark:hover:text-green-400 transition-colors font-medium"
            >
              {t('contact')}
            </Link>
            {/* Navigation Guide - visible on desktop */}
            <div className="relative group">
              <button className="flex items-center space-x-1 text-green-700 dark:text-gray-300 hover:text-green-800 dark:hover:text-green-400 transition-colors font-medium">
                <Navigation className="w-4 h-4" />
                <span>Guide</span>
              </button>
              <div className="absolute left-0 mt-2 w-64 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Navigation Guide</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                    Need help finding something? Ask our AI assistant or use these quick links:
                  </p>
                  <div className="space-y-2">
                    <Link 
                      href="/auth/signup" 
                      className="block text-sm text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300 transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Get Started with Assessment
                    </Link>
                    <Link 
                      href="/features" 
                      className="block text-sm text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300 transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      Explore Features
                    </Link>
                    <Link 
                      href="/how-it-works" 
                      className="block text-sm text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300 transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      How It Works
                    </Link>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      For personalized guidance, chat with our AI assistant
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </nav>

          {/* Right side buttons */}
          <div className="flex items-center space-x-4">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-green-100 dark:bg-gray-800 hover:bg-green-200 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-green-600" />
              )}
            </button>

            {/* Desktop Auth Buttons */}
            <div className="hidden md:flex items-center space-x-3">
              <Link
                href="/auth/signin"
                className="px-4 py-2 text-green-700 dark:text-gray-300 hover:text-green-800 dark:hover:text-green-400 transition-colors font-medium"
              >
                {t('signIn')}
              </Link>
              <Link
                href="/auth/signup"
                className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-200 shadow-md hover:shadow-lg"
              >
                {t('getStarted')}
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-green-100 dark:bg-gray-800 hover:bg-green-200 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="w-5 h-5 text-green-600 dark:text-gray-300" />
              ) : (
                <Menu className="w-5 h-5 text-green-600 dark:text-gray-300" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-green-100 dark:border-gray-700 bg-green-25">
            <nav className="flex flex-col space-y-3">
              <Link 
                href="/" 
                className="px-3 py-2 text-green-700 dark:text-gray-300 hover:text-green-800 hover:bg-green-100 dark:hover:text-green-400 transition-colors rounded-md mx-3 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('home')}
              </Link>
              <Link 
                href="/features" 
                className="px-3 py-2 text-green-700 dark:text-gray-300 hover:text-green-800 hover:bg-green-100 dark:hover:text-green-400 transition-colors rounded-md mx-3 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('features')}
              </Link>
              <Link 
                href="/how-it-works" 
                className="px-3 py-2 text-green-700 dark:text-gray-300 hover:text-green-800 hover:bg-green-100 dark:hover:text-green-400 transition-colors rounded-md mx-3 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('howItWorks')}
              </Link>
              <Link 
                href="/about" 
                className="px-3 py-2 text-green-700 dark:text-gray-300 hover:text-green-800 hover:bg-green-100 dark:hover:text-green-400 transition-colors rounded-md mx-3 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('about')}
              </Link>
              <Link 
                href="/contact" 
                className="px-3 py-2 text-green-700 dark:text-gray-300 hover:text-green-800 hover:bg-green-100 dark:hover:text-green-400 transition-colors rounded-md mx-3 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {t('contact')}
              </Link>
              {/* Mobile Navigation Guide */}
              <div className="px-3 py-2 mx-3">
                <h3 className="font-semibold text-green-700 dark:text-gray-300 mb-2 flex items-center">
                  <Navigation className="w-4 h-4 mr-2" />
                  Navigation Guide
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                  Need help? Ask our AI assistant or use these quick links:
                </p>
                <div className="space-y-2">
                  <Link 
                    href="/auth/signup" 
                    className="block text-sm text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Get Started with Assessment
                  </Link>
                  <Link 
                    href="/features" 
                    className="block text-sm text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Explore Features
                  </Link>
                  <Link 
                    href="/how-it-works" 
                    className="block text-sm text-green-600 dark:text-green-400 hover:text-green-800 dark:hover:text-green-300 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    How It Works
                  </Link>
                </div>
              </div>
              <div className="flex flex-col space-y-2 pt-3 border-t border-green-100 dark:border-gray-700 mx-3">
                <Link
                  href="/auth/signin"
                  className="px-3 py-2 text-green-700 dark:text-gray-300 hover:text-green-800 hover:bg-green-100 dark:hover:text-green-400 transition-colors rounded-md font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t('signIn')}
                </Link>
                <Link
                  href="/auth/signup"
                  className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-200 shadow-md text-center font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t('getStarted')}
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}