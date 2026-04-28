"use client";

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, Settings, User, Chrome as Home, LogOut } from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path;
  };

  const handleLogout = () => {
    localStorage.removeItem('userSession');
    localStorage.removeItem('userProfile');
    localStorage.removeItem('assessmentResults');
    window.location.href = '/';
  };
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f0f9f0' }}>
      {/* Top Header - Improved for better mobile responsiveness */}
      <header className="bg-white shadow-sm border-b px-3 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4">
        <div className="flex items-center justify-between">
          <div className="min-w-0 flex-1">
            <h1 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-gray-800 truncate">Dashboard</h1>
            <p className="text-xs sm:text-sm text-gray-600 hidden sm:block">Discover your Ayurvedic body constitution</p>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-3 md:space-x-4">
            <Link href="/" title="Home" className="group relative">
              <Home className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-600 hover:text-gray-800 cursor-pointer transition-colors" />
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Home
              </div>
            </Link>
            <div className="group relative">
              <Bell className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-600 hover:text-gray-800 cursor-pointer transition-colors" />
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Notifications
              </div>
              <div className="absolute -top-1 -right-1 w-2 h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-[0.6rem] hidden sm:inline">3</span>
              </div>
            </div>
            <Link href="/dashboard/settings" title="Settings" className="group relative">
              <Settings className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-600 hover:text-gray-800 cursor-pointer transition-colors" />
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Settings
              </div>
            </Link>
            <Link href="/dashboard/profile" title="Profile" className="group relative">
              <User className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-600 hover:text-gray-800 cursor-pointer transition-colors" />
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Profile
              </div>
            </Link>
            <button onClick={handleLogout} title="Logout" className="group relative">
              <LogOut className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-gray-600 hover:text-red-600 cursor-pointer transition-colors" />
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                Logout
              </div>
            </button>
          </div>
        </div>
      </header>

      <div className="flex flex-col md:flex-row">
        {/* Sidebar */}
        <div className="w-full md:w-16 lg:w-64 min-h-screen transition-all duration-300" style={{ backgroundColor: '#2d5a3d' }}>
          <div className="p-4 sm:p-6">
            <div className="flex items-center space-x-2 mb-6 sm:mb-8">
              <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-sm sm:text-base">🕉</span>
              </div>
              <span className="text-white font-semibold hidden md:inline-block lg:inline">AyurInsight</span>
            </div>
          </div>
          <nav className="py-3 sm:py-4 md:py-6">
            <ul className="space-y-1 sm:space-y-2">
              <li>
                <Link 
                  href="/dashboard" 
                  className={`flex items-center px-3 sm:px-4 md:px-6 py-2 sm:py-3 text-white font-medium transition-colors ${
                    isActive('/dashboard') ? 'bg-green-600 border-r-4 border-green-400' : 'hover:bg-green-600 hover:bg-opacity-50'
                  }`}
                >
                  <span className="mr-0 sm:mr-2 md:mr-3 flex-shrink-0 text-sm sm:text-base">📊</span>
                  <span className="hidden md:inline text-sm sm:text-base">Dashboard</span>
                </Link>
              </li>
              <li>
                <Link 
                  href="/health-analysis/assessment" 
                  className={`flex items-center px-3 sm:px-6 py-3 text-white transition-colors ${
                    isActive('/health-analysis/assessment') ? 'bg-green-600 border-r-4 border-green-400' : 'hover:bg-green-600 hover:bg-opacity-50'
                  }`}
                >
                  <span className="mr-0 sm:mr-3 flex-shrink-0">⚖️</span>
                  <span className="hidden md:inline">Dosha Analysis</span>
                </Link>
              </li>
              <li>
                <Link 
                  href="/dashboard/health-reports" 
                  className={`flex items-center px-3 sm:px-6 py-3 text-white transition-colors ${
                    isActive('/dashboard/health-reports') ? 'bg-green-600 border-r-4 border-green-400' : 'hover:bg-green-600 hover:bg-opacity-50'
                  }`}
                >
                  <span className="mr-0 sm:mr-3 flex-shrink-0">📋</span>
                  <span className="hidden md:inline">Health Reports</span>
                </Link>
              </li>
              <li>
                <Link 
                  href="/diet-recommendations" 
                  className={`flex items-center px-3 sm:px-6 py-3 text-white transition-colors ${
                    isActive('/diet-recommendations') ? 'bg-green-600 border-r-4 border-green-400' : 'hover:bg-green-600 hover:bg-opacity-50'
                  }`}
                >
                  <span className="mr-0 sm:mr-3 flex-shrink-0">🍽️</span>
                  <span className="hidden md:inline">Diet Recommendations</span>
                </Link>
              </li>
              <li>
                <Link 
                  href="/dashboard/yoga-wellness" 
                  className={`flex items-center px-3 sm:px-6 py-3 text-white transition-colors ${
                    isActive('/dashboard/yoga-wellness') ? 'bg-green-600 border-r-4 border-green-400' : 'hover:bg-green-600 hover:bg-opacity-50'
                  }`}
                >
                  <span className="mr-0 sm:mr-3 flex-shrink-0">🧘</span>
                  <span className="hidden md:inline">Yoga & Wellness</span>
                </Link>
              </li>
              <li>
                <Link 
                  href="/health-analysis/history" 
                  className={`flex items-center px-3 sm:px-6 py-3 text-white transition-colors ${
                    isActive('/health-analysis/history') ? 'bg-green-600 border-r-4 border-green-400' : 'hover:bg-green-600 hover:bg-opacity-50'
                  }`}
                >
                  <span className="mr-0 sm:mr-3 flex-shrink-0">📈</span>
                  <span className="hidden md:inline">History</span>
                </Link>
              </li>
              <li>
                <Link 
                  href="/dashboard/profile" 
                  className={`flex items-center px-3 sm:px-6 py-3 text-white transition-colors ${
                    isActive('/dashboard/profile') ? 'bg-green-600 border-r-4 border-green-400' : 'hover:bg-green-600 hover:bg-opacity-50'
                  }`}
                >
                  <span className="mr-0 sm:mr-3 flex-shrink-0">👤</span>
                  <span className="hidden md:inline">Profile</span>
                </Link>
              </li>
              <li>
                <Link 
                  href="/dashboard/settings" 
                  className={`flex items-center px-3 sm:px-6 py-3 text-white transition-colors ${
                    isActive('/dashboard/settings') ? 'bg-green-600 border-r-4 border-green-400' : 'hover:bg-green-600 hover:bg-opacity-50'
                  }`}
                >
                  <span className="mr-0 sm:mr-3 flex-shrink-0">⚙️</span>
                  <span className="hidden md:inline">Settings</span>
                </Link>
              </li>
              <li>
                <button 
                  onClick={handleLogout}
                  className="w-full flex items-center px-3 sm:px-6 py-3 text-white hover:bg-red-600 hover:bg-opacity-50 transition-colors"
                >
                  <span className="mr-0 sm:mr-3 flex-shrink-0">🚪</span>
                  <span className="hidden md:inline">Log Out</span>
                </button>
              </li>
            </ul>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-2 sm:p-3 md:p-4 lg:p-6 overflow-x-hidden">
          <div className="container-responsive w-full max-w-full mx-auto px-2 sm:px-3 md:px-4 lg:px-6">
            <div className="overflow-x-auto">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}