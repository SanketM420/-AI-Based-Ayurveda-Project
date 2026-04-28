'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/contexts/LanguageContext';
import { Navigation, Home, User, Settings, Clipboard, Utensils, Heart, BarChart } from 'lucide-react';

export default function NavigationGuide() {
  const { language, t } = useLanguage();

  const navigationItems = [
    {
      id: 'dashboard',
      title: language === 'kannada' ? 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್' : 'Dashboard',
      description: language === 'kannada' ? 'ನಿಮ್ಮ ಆರೋಗ್ಯ ಅವಲೋಕನ' : 'Your health overview',
      icon: Home,
      path: '/dashboard'
    },
    {
      id: 'profile',
      title: language === 'kannada' ? 'ಪ್ರೊಫೈಲ್' : 'Profile',
      description: language === 'kannada' ? 'ನಿಮ್ಮ ಖಾತೆ ಮತ್ತು ಆದ್ಯತೆಗಳು' : 'Your account and preferences',
      icon: User,
      path: '/dashboard/profile'
    },
    {
      id: 'settings',
      title: language === 'kannada' ? 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು' : 'Settings',
      description: language === 'kannada' ? 'ಅಪ್ಲಿಕೇಶನ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳು' : 'Application settings',
      icon: Settings,
      path: '/dashboard/settings'
    },
    {
      id: 'reports',
      title: language === 'kannada' ? 'ಆರೋಗ್ಯ ವರದಿಗಳು' : 'Health Reports',
      description: language === 'kannada' ? 'ನಿಮ್ಮ ದೋಷ ವಿಶ್ಲೇಷಣೆ' : 'Your dosha analysis',
      icon: BarChart,
      path: '/dashboard/health-reports'
    },
    {
      id: 'diet',
      title: language === 'kannada' ? 'ಆಹಾರ ಯೋಜನೆ' : 'Diet Plan',
      description: language === 'kannada' ? 'ದೈನಿಕ ಆಹಾರ ಶಿಫಾರಸುಗಳು' : 'Daily diet recommendations',
      icon: Utensils,
      path: '/dashboard/diet-plan'
    },
    {
      id: 'yoga',
      title: language === 'kannada' ? 'ಯೋಗ ಮತ್ತು ಆರೋಗ್ಯ' : 'Yoga & Wellness',
      description: language === 'kannada' ? 'ದೈನಿಕ ಯೋಗ ಅಭ್ಯಾಸಗಳು' : 'Daily yoga practices',
      icon: Heart,
      path: '/dashboard/yoga-wellness'
    },
    {
      id: 'assessment',
      title: language === 'kannada' ? 'ಆರೋಗ್ಯ ವಿಶ್ಲೇಷಣೆ' : 'Health Assessment',
      description: language === 'kannada' ? 'ಹೊಸ ಮೌಲ್ಯಮಾಪನವನ್ನು ಪ್ರಾರಂಭಿಸಿ' : 'Start a new assessment',
      icon: Clipboard,
      path: '/health-analysis/assessment'
    }
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center mb-4">
        <Navigation className="w-5 h-5 text-green-600 mr-2" />
        <h2 className="text-xl font-bold text-gray-800">
          {language === 'kannada' ? 'ನ್ಯಾವಿಗೇಶನ್ ಮಾರ್ಗದರ್ಶಿ' : 'Navigation Guide'}
        </h2>
      </div>
      
      <p className="text-gray-600 mb-6">
        {language === 'kannada' ? 
          'ಆಯುರ್ವೇದಿಕ ಆರೋಗ್ಯ ಪ್ರಯಾಣದಲ್ಲಿ ನೀವು ಬಯಸುವುದನ್ನು ಕಂಡುಹಿಡಿಯಲು ಈ ಮಾರ್ಗದರ್ಶಿಯನ್ನು ಬಳಸಿ:' :
          'Use this guide to find what you\'re looking for in your Ayurvedic health journey:'}
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link 
              key={item.id}
              href={item.path}
              className="flex items-start p-4 border rounded-lg hover:bg-green-50 hover:border-green-300 transition-colors group"
            >
              <div className="bg-green-100 p-2 rounded-lg mr-3 group-hover:bg-green-200 transition-colors">
                <Icon className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 group-hover:text-green-700 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  {item.description}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
      
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
        <p className="text-blue-800">
          {language === 'kannada' ? 
            'ಆಯುರ್ವೇದದ ಬಗ್ಗೆ ಹೆಚ್ಚಿನ ಪ್ರಶ್ನೆಗಳಿದ್ದರೆ, ನಮ್ಮ AI ಸಹಾಯಕರನ್ನು ಕೇಳಿ. ಅವರು ನಿಮಗೆ ವೈಯಕ್ತಿಕ ಮಾರ್ಗದರ್ಶನವನ್ನು ಒದಗಿಸುತ್ತಾರೆ.' :
            'For more questions about Ayurveda, ask our AI assistant. They can provide personalized guidance.'}
        </p>
      </div>
    </div>
  );
}