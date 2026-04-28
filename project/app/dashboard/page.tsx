"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import DashboardLayout from '@/components/DashboardLayout';
import { getProfile } from '@/lib/api';
import { useLanguage } from '@/lib/contexts/LanguageContext';
import QuickActionsPanel from '@/app/components/QuickActionsPanel';
import TodaysFocusPanel from '@/app/components/TodaysFocusPanel';
import HealthMetricsPanel from '@/app/components/HealthMetricsPanel';
import DoshaConstitutionCard from '@/app/components/DoshaConstitutionCard';
import AIHealthInsightsPanel from '@/app/components/AIHealthInsightsPanel';
import WelcomeBanner from '@/app/components/WelcomeBanner';
import WellnessInsightsPanel from '@/app/components/WellnessInsightsPanel';
import AssessmentHistoryPanel from '@/app/components/AssessmentHistoryPanel';
import DoshaBalancePanel from '@/app/components/DoshaBalancePanel';
import QuickActionPanel from '@/app/components/QuickActionPanel';
import TodaysTasksPanel from '@/app/components/TodaysTasksPanel';
import ReviewsSection from '@/components/ReviewsSection';

interface AssessmentResults {
  percentages: {
    vata: number;
    pitta: number;
    kapha: number;
  };
  primaryDosha: string;
  completedAt: string;
  cancerStatusComment?: string;
}

interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  height: string;
  weight: string;
  bloodGroup: string;
  address: string;
  emergencyContact: string;
  occupation: string;
  medicalHistory: string;
  allergies: string;
  currentMedications: string;
}

interface BackendProfile {
  user_id: number;
  preferences: Record<string, any>;
  history: any;
}

export default function Dashboard() {
  const { language } = useLanguage();
  const [results, setResults] = useState<AssessmentResults | null>(null);
  const [hasAssessment, setHasAssessment] = useState(false);
  const [userName, setUserName] = useState('User');
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeFocus, setActiveFocus] = useState('diet'); // For Today's Focus buttons
  const [healthData, setHealthData] = useState({
    heartRate: 72,
    steps: 8542,
    sleepHours: 7.5,
    waterIntake: 6
  });
  // State for goals and progress tracking
  const [goals, setGoals] = useState<any[]>([]);
  const [progressData, setProgressData] = useState({
    streak: 0,
    completedGoals: 0,
    totalGoals: 0,
    weeklyImprovement: 0
  });
  const router = useRouter();

  useEffect(() => {
    // Check authentication
    const checkAuthentication = () => {
      const userSession = localStorage.getItem('userSession');
      if (!userSession) {
        router.push('/auth/signin');
        return;
      }
    };

    const fetchUserData = async () => {
      try {
        // Get user profile from localStorage
        const userProfileData = localStorage.getItem('userProfile');
        if (userProfileData) {
          const profile: UserProfile = JSON.parse(userProfileData);
          setUserProfile(profile);
          setUserName(profile.fullName?.split(' ')[0] || 'User');
        }

        // Get assessment results
        const savedResults = localStorage.getItem('assessmentResults');
        if (savedResults) {
          const assessmentData: AssessmentResults = JSON.parse(savedResults);
          setResults(assessmentData);
          setHasAssessment(true);
        }
        
        // Fetch from backend for the most up-to-date data
        try {
          const backendProfile: BackendProfile = await getProfile() as BackendProfile;
          // Update user profile with backend data, but preserve email from login
          if (userProfileData) {
            const profile: UserProfile = JSON.parse(userProfileData);
            const updatedProfile = {
              ...profile,
              ...backendProfile.preferences,
              email: profile.email || backendProfile.preferences.email || ''
            };
            setUserProfile(updatedProfile);
            // Also update localStorage with the merged data
            localStorage.setItem('userProfile', JSON.stringify(updatedProfile));
          }
        } catch (err) {
          console.error('Failed to fetch backend profile:', err);
        }
      } catch (err) {
        console.error('Error fetching user data:', err);
      } finally {
        setLoading(false);
      }
    };

    checkAuthentication();
    fetchUserData();
  }, [router]);

  // Load health data from localStorage on component mount
  useEffect(() => {
    const savedHealthData = localStorage.getItem('healthData');
    if (savedHealthData) {
      setHealthData(JSON.parse(savedHealthData));
    }
  }, []);

  // Load goals and progress data from localStorage
  useEffect(() => {
    const savedGoals = JSON.parse(localStorage.getItem('wellnessGoals') || '[]');
    setGoals(savedGoals);
    
    // Calculate progress data
    const completedGoals = savedGoals.filter((goal: any) => goal.completed).length;
    const totalGoals = savedGoals.length;
    
    setProgressData({
      streak: parseInt(localStorage.getItem('dayStreak') || '0'),
      completedGoals,
      totalGoals,
      weeklyImprovement: parseInt(localStorage.getItem('weeklyImprovement') || '0')
    });
  }, []);

  // Function to handle manual health data input
  const handleHealthDataInput = (type: string) => {
    const value = prompt(language === 'kannada' ? `ನಿಮ್ಮ ${type} ನಮೂದಿಸಿ:` : `Enter your ${type}:`);
    if (value) {
      const numericValue = parseFloat(value);
      if (!isNaN(numericValue)) {
        const updatedHealthData = {
          ...healthData,
          [type]: numericValue
        };
        setHealthData(updatedHealthData);
        // Save to localStorage for persistence
        localStorage.setItem('healthData', JSON.stringify(updatedHealthData));
      }
    }
  };

  // Function to set new goals
  const setNewGoal = () => {
    const goal = prompt(language === 'kannada' ? 'ನಿಮ್ಮ ಹೊಸ ಆರೋಗ್ಯ ಗುರಿಯನ್ನು ನಮೂದಿಸಿ:' : 'Enter your new wellness goal:');
    if (goal) {
      // Save goal to localStorage
      const goals = JSON.parse(localStorage.getItem('wellnessGoals') || '[]');
      const newGoal = {
        id: Date.now(),
        text: goal,
        createdAt: new Date().toISOString(),
        completed: false
      };
      goals.push(newGoal);
      localStorage.setItem('wellnessGoals', JSON.stringify(goals));
      
      // Update state
      setGoals(goals);
      setProgressData(prev => ({
        ...prev,
        totalGoals: goals.length,
        completedGoals: goals.filter((g: any) => g.completed).length
      }));
      
      alert(language === 'kannada' ? `ಗುರಿ ಹೊಂದಿಸಲಾಗಿದೆ: ${goal}\nಇದನ್ನು ನಿಮ್ಮ ಪ್ರಗತಿ ವಿಭಾಗದಲ್ಲಿ ಟ್ರ್ಯಾಕ್ ಮಾಡಲಾಗುತ್ತದೆ.` : `Goal set: ${goal}\nThis will be tracked in your progress section.`);
    }
  };

  // Function to handle device connection (simulated)
  const connectDevice = () => {
    alert(language === 'kannada' ? 'ಸಾಧನ ಸಂಪರ್ಕ ವೈಶಿಷ್ಟ್ಯವು ಶೀಘ್ರದಲ್ಲೇ ಬರುತ್ತದೆ!\nಪ್ರಸ್ತುತ, ಮೇಲಿನ ಬಟನ್‌ಗಳನ್ನು ಬಳಸಿಕೊಂಡು ನೀವು ಕೈಯಾರೆ ನಿಮ್ಮ ಆರೋಗ್ಯ ಡೇಟಾವನ್ನು ನಮೂದಿಸಬಹುದು.' : 'Device connection feature coming soon!\nFor now, you can manually enter your health data using the buttons above.');
  };

  // Function to schedule follow-up
  const scheduleFollowUp = () => {
    alert(language === 'kannada' ? 'ಅನುಸರಣ ನೇಮಕಾತಿ ಮಾಡಲಾಗುತ್ತಿದೆ...\nಈ ವೈಶಿಷ್ಟ್ಯವನ್ನು ಭವಿಷ್ಯದ ನವೀಕರಣದಲ್ಲಿ ಅನ್ವಯಿಸಲಾಗುತ್ತದೆ.' : 'Scheduling follow-up appointment...\nThis feature will be implemented in a future update.');
  };

  // Function to learn about dosha
  const learnAboutDosha = () => {
    router.push('/dashboard/yoga-wellness');
  };

  // Function to view full report
  const viewFullReport = () => {
    router.push('/dashboard/health-reports');
  };

  // Function to view today's tips
  const viewTodaysTips = () => {
    router.push('/dashboard/yoga-wellness');
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex justify-center items-center h-32 sm:h-48 md:h-64">
          <div className="animate-spin rounded-full h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 border-b-2 border-green-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  if (!hasAssessment || !results) {
    // Show empty state if no assessment completed
    return (
      <DashboardLayout>
        <div className="space-y-6">
          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-teal-500 to-green-500 text-white rounded-xl p-6 shadow-lg">
            <h2 className="text-xl font-bold mb-2">{language === 'kannada' ? 'ನಿಮ್ಮ ಆರೋಗ್ಯ ಪ್ರಯಾಣಕ್ಕೆ ಸ್ವಾಗತ' : 'Welcome to Your Wellness Journey'}</h2>
            <p className="text-teal-100">
              {language === 'kannada' ? 'ಆಯುರ್ವೇದವು ಪ್ರಾಚೀನ ಆಯುರ್ವೇದಿಕ ಜ್ಞಾನವನ್ನು ಆಧುನಿಕ ಆರೋಗ್ಯ ಮೇಲ್ವಿಚಾರಣೆಯೊಂದಿಗೆ ಸಂಯೋಜಿಸುತ್ತದೆ, ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ದೇಹ ಸಂವಿಧಾನಕ್ಕೆ ಹೊಂದಿಸಲಾದ ವೈಯಕ್ತಿಕ ಆರೋಗ್ಯ ಮಾರ್ಗಸೂಚಿಯನ್ನು ಒದಗಿಸುತ್ತದೆ.' : 'Ayurvedic combines ancient Ayurvedic wisdom with modern health monitoring to provide personalized wellness guidance tailored to your unique body constitution.'}
            </p>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
            {/* Left Column */}
            <div className="space-y-3 sm:space-y-4 md:space-y-6">
              {/* Dosha Balance */}
              <div className="card-flexible">
                <DoshaBalancePanel />
              </div>
              {/* Assessment History */}
              <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-xl p-3 sm:p-4 md:p-6 shadow-lg card-flexible">
                <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-800 mb-2 sm:mb-3 md:mb-4">{language === 'kannada' ? 'ಮೌಲ್ಯಮಾಪನ ಇತಿಹಾಸ' : 'Assessment History'}</h3>
                <div className="text-center py-4 sm:py-6 md:py-8">
                  <div className="text-gray-500 mb-2 sm:mb-3 md:mb-4 text-2xl sm:text-3xl md:text-4xl">📊</div>
                  <p className="text-gray-700 text-[0.6rem] xs:text-xs sm:text-sm mb-2 sm:mb-3 md:mb-4 leading-relaxed">
                    {language === 'kannada' ? 'ಮೌಲ್ಯಮಾಪನ ಇತಿಹಾಸವಿಲ್ಲ\nನಿಮ್ಮ ಮೌಲ್ಯಮಾಪನ ಇತಿಹಾಸ ಮತ್ತು\nಆರೋಗ್ಯ ಪ್ರವೃತ್ತಿಗಳು ಇಲ್ಲಿ ಕಾಣಿಸಿಕೊಳ್ಳುತ್ತವೆ\ನೀವು ನಿಮ್ಮ ಆರೋಗ್ಯ ಪ್ರಯಾಣವನ್ನು ಪ್ರಾರಂಭಿಸಿದ ನಂತರ.' : 'No Assessment History\nYour assessment history and\nhealth trends will appear here once\nyou begin your wellness journey.'}
                  </p>
                  <button 
                    onClick={() => router.push('/health-analysis/assessment')}
                    className="bg-gradient-to-r from-gray-600 to-gray-700 text-white px-3 py-1.5 sm:px-4 sm:py-2 md:px-4 md:py-2 rounded-lg text-[0.6rem] xs:text-xs sm:text-sm hover:from-gray-700 hover:to-gray-800 transition-all shadow-md btn-flexible"
                  >
                    {language === 'kannada' ? 'ಮೌಲ್ಯಮಾಪನ ಪ್ರಾರಂಭಿಸಿ' : 'Start Assessment'}
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-3 sm:space-y-4 md:space-y-6">
              {/* Quick Action */}
              <div className="card-flexible">
                <QuickActionPanel />
              </div>
              {/* Wellness Insights */}
              <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-xl p-3 sm:p-4 md:p-6 shadow-lg card-flexible">
                <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-800 mb-2 sm:mb-3 md:mb-4">{language === 'kannada' ? 'ಆರೋಗ್ಯ ಒಳನೋಟಗಳು' : 'Wellness Insights'}</h3>
                <div className="text-center py-3 sm:py-4 md:py-6">
                  <div className="text-gray-500 mb-2 sm:mb-3 md:mb-4 text-2xl sm:text-3xl md:text-4xl">💡</div>
                  <p className="text-gray-700 text-[0.6rem] xs:text-xs sm:text-sm leading-relaxed">
                    {language === 'kannada' ? 'ವೈಯಕ್ತಿಕ ಒಳನೋಟಗಳು ಕಾಯಬೇಕಿವೆ\nಸಾಧನಗಳನ್ನು ಸಂಪರ್ಕಿಸಿ ಮತ್ತು ಪೂರ್ಣಗೊಳಿಸಿ\nವಿವರವಾದ ಒಳನೋಟಗಳು ಮತ್ತು ಪ್ರಗತಿ ಟ್ರ್ಯಾಕಿಂಗ್ ಅನ್ನು ಅನ್‌ಲಾಕ್ ಮಾಡಲು ಮೌಲ್ಯಮಾಪನಗಳು.' : 'Personalized Insights Await\nConnect devices and complete\nassessments to unlock detailed\nwellness insights and progress tracking.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  // Show results dashboard after assessment completion
  const getDoshaColor = (dosha: string) => {
    switch (dosha) {
      case 'vata': return '#8b5cf6';
      case 'pitta': return '#f97316';
      case 'kapha': return '#10b981';
      default: return '#6b7280';
    }
  };

  const getDoshaDescription = (primaryDosha: string) => {
    switch (primaryDosha) {
      case 'vata':
        return language === 'kannada' 
          ? "ನೀವು ವಾತ ಸಂವಿಧಾನವನ್ನು ಹೊಂದಿದ್ದೀರಿ, ಇದರ ಅರ್ಥ ನೀವು ಸಹಜವಾಗಿ ಸೃಜನಶೀಲ ಮತ್ತು ಶಕ್ತಿಶಾಲಿಯಾಗಿದ್ದೀರಿ, ತ್ವರಿತ ಮನಸ್ಸು ಮತ್ತು ಸಕ್ರಿಯ ಜೀವನಶೈಲಿಯೊಂದಿಗೆ. ನೀವು ಆತಂಕ ಮತ್ತು ಜೀರ್ಣಕ್ರಿಯೆಯ ಅನಿಯಮಿತತೆಗೆ ಒಳಗಾಗಬಹುದು."
          : "You have a Vata constitution, which means you're naturally creative and energetic, with a quick mind and active lifestyle. You may be prone to anxiety and digestive irregularities.";
      case 'pitta':
        return language === 'kannada'
          ? "ನೀವು ಪಿತ್ತ ಸಂವಿಧಾನವನ್ನು ಹೊಂದಿದ್ದೀರಿ, ಇದರ ಅರ್ಥ ನೀವು ಸಹಜವಾಗಿ ಉದ್ದೇಶಪೂರ್ಣ ಮತ್ತು ಕೇಂದ್ರೀಕರಿಸಲ್ಪಟ್ಟವರಾಗಿದ್ದೀರಿ, ಬಲವಾದ ಜೀರ್ಣಕ್ರಿಯೆ ಮತ್ತು ನಾಯಕತ್ವದ ಗುಣಗಳೊಂದಿಗೆ. ನೀವು ಕೋಪ ಮತ್ತು ಬಿಸಿ ಸಂಬಂಧಿತ ಅಸಮತೋಲನಗಳಿಗೆ ಒಳಗಾಗಬಹುದು."
          : "You have a Pitta constitution, which means you're naturally driven and focused, with strong digestion and leadership qualities. You may be prone to anger and heat-related imbalances.";
      case 'kapha':
        return language === 'kannada'
          ? "ನೀವು ಕಫ ಸಂವಿಧಾನವನ್ನು ಹೊಂದಿದ್ದೀರಿ, ಇದರ ಅರ್ಥ ನೀವು ಸಹಜವಾಗಿ ಶಾಂತ ಮತ್ತು ಸ್ಥಿರವಾಗಿದ್ದೀರಿ, ಬಲವಾದ ಪ್ರತಿರೋಧಶಕ್ತಿ ಮತ್ತು ಧೈರ್ಯಶೀಲತೆಯೊಂದಿಗೆ. ನೀವು ತೂಕ ಹೆಚ್ಚಳ ಮತ್ತು ನಿಧಾನತೆಗೆ ಒಳಗಾಗಬಹುದು."
          : "You have a Kapha constitution, which means you're naturally calm and stable, with strong immunity and endurance. You may be prone to weight gain and sluggishness.";
      default:
        return language === 'kannada'
          ? "ನೀವು ಸಮತೋಲಿತ ದೋಷಗಳೊಂದಿಗೆ ಮಿಶ್ರ ಸಂವಿಧಾನವನ್ನು ಹೊಂದಿದ್ದೀರಿ."
          : "You have a mixed constitution with balanced doshas.";
    }
  };

  const primaryDosha = results.primaryDosha.charAt(0).toUpperCase() + results.primaryDosha.slice(1);

  // Function to get focus recommendations based on dosha
  const getFocusRecommendations = () => {
    switch (activeFocus) {
      case 'diet':
        return {
          title: language === 'kannada' ? "ಆಹಾರ ಶಿಫಾರಸುಗಳು" : "Dietary Recommendations",
          tips: language === 'kannada' ? [
            "ಬೆಚ್ಚಗಿನ ಓಟ್ಸ್‌ನೊಂದಿಗೆ ದಾಲ್ಚಿನ್ನಿಯನ್ನು ಪ್ರಾರಂಭಿಸಿ",
            "ಸಿಹಿ, ಹುಳಿ ಮತ್ತು ಉಪ್ಪು ರುಚಿಗಳನ್ನು ಸೇರಿಸಿ",
            "ತಣ್ಣನೆಯ ಪಾನೀಯಗಳು ಮತ್ತು ಕಚ್ಚಾ ಆಹಾರವನ್ನು ತಪ್ಪಿಸಿ",
            "ಮಧ್ಯಾಹ್ನದ ಊಟವನ್ನು ನಿಮ್ಮ ದೊಡ್ಡ ಊಟವಾಗಿ ಮಾಡಿ"
          ] : [
            "Start with warm oatmeal with cinnamon",
            "Include sweet, sour, and salty tastes",
            "Avoid cold drinks and raw foods",
            "Have your largest meal at lunch"
          ]
        };
      case 'lifestyle':
        return {
          title: language === 'kannada' ? "ಜೀವನಶೈಲಿ ಅಭ್ಯಾಸಗಳು" : "Lifestyle Practices",
          tips: language === 'kannada' ? [
            "ಸ್ಥಿರವಾದ ದೈನಂದಿನ ದಿನಚರಿಯನ್ನು ಸ್ಥಾಪಿಸಿ",
            "ಬೆಳಗ್ಗೆ ಎಣ್ಣೆಯ ಮಸಾಜ್ (ಅಭ್ಯಂಗ) ಅನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ",
            "ಆಪ್ಟಿಮಲ್ ವಿಶ್ರಾಂತಿಗಾಗಿ 10 PM ಗೆ ಮೊನ್ನೆ ಹೋಗಿ",
            "ಊಟದ ನಂತರ ಚಿಕ್ಕ ನಡೆಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳಿ"
          ] : [
            "Establish a consistent daily routine",
            "Practice oil massage (abhyanga) in the morning",
            "Go to bed before 10 PM for optimal rest",
            "Take short walks after meals"
          ]
        };
      case 'yoga':
        return {
          title: language === 'kannada' ? "ಯೋಗ & ಧ್ಯಾನ" : "Yoga & Meditation",
          tips: language === 'kannada' ? [
            "ಪರ್ವತ ಆಸನದಂತಹ ಗ್ರೌಂಡಿಂಗ್ ಆಸನಗಳನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ",
            "ಶಾಂತವಾದ ಉಸಿರಾಟದ ವ್ಯಾಯಾಮಗಳನ್ನು ಸೇರಿಸಿ",
            "10-ನಿಮಿಷದ ಧ್ಯಾನ ಸೆಷನ್‌ಗಳನ್ನು ಪ್ರಯತ್ನಿಸಿ",
            "ನಿಧಾನವಾಗಿ, ಮನಸ್ಸಿನಿಂದ ಚಲನೆಗಳ ಮೇಲೆ ಗಮನ ಕೇಂದ್ರೀಕರಿಸಿ"
          ] : [
            "Practice grounding poses like Mountain Pose",
            "Include calming breathing exercises",
            "Try 10-minute meditation sessions",
            "Focus on slow, mindful movements"
          ]
        };
      default:
        return {
          title: language === 'kannada' ? "ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ" : "General Wellness",
          tips: language === 'kannada' ? [
            "ದಿನವಿಡೀ ಸಾಕಷ್ಟು ನೀರನ್ನು ಕುಡಿಯಿರಿ",
            "ಪ್ರತಿದಿನ ಕೃತಜ್ಞತೆಯನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ",
            "ನಿತ್ಯ ಸ್ವಭಾವದೊಂದಿಗೆ ಸ್ವಭಾವವನ್ನು ಸಂಪರ್ಕಿಸಿ",
            "ಸಾಮಾಜಿಕ ಸಂಪರ್ಕಗಳನ್ನು ಉಳಿಸಿ"
          ] : [
            "Stay hydrated throughout the day",
            "Practice gratitude daily",
            "Connect with nature regularly",
            "Maintain social connections"
          ]
        };
    }
  };

  const focusRecommendations = getFocusRecommendations();

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Banner */}
        <WelcomeBanner userName={userName} primaryDosha={primaryDosha} results={results} />
        
        {/* Dosha Constitution Card */}
        <DoshaConstitutionCard results={results} />
        
        {/* Health Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
          {/* Health Metrics */}
          <HealthMetricsPanel
            healthData={healthData}
            onHealthDataInput={handleHealthDataInput}
          />
          {/* Today's Focus */}
          <TodaysFocusPanel
            activeFocus={activeFocus}
            setActiveFocus={setActiveFocus}
            focusRecommendations={focusRecommendations}
          />
        </div>

        {/* AI Health Insights and Progress Tracking */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
          {/* AI Health Insights */}
          <AIHealthInsightsPanel results={results} />
          
          {/* Progress Tracking */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-3 sm:p-4 md:p-6 shadow-lg">
            <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-800 mb-2 sm:mb-3 md:mb-4">{language === 'kannada' ? 'ಪ್ರಗತಿ ಟ್ರ್ಯಾಕಿಂಗ್' : 'Progress Tracking'}</h3>
            <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4 mb-3 sm:mb-4 md:mb-6">
              <div className="text-center bg-white rounded-lg p-1.5 sm:p-2 md:p-3 shadow-sm">
                <p className="text-xl sm:text-2xl md:text-3xl font-bold text-teal-600">{progressData.streak}</p>
                <p className="text-[0.6rem] xs:text-xs sm:text-sm text-gray-600">{language === 'kannada' ? 'ದಿನದ ಸರಣಿ' : 'Day Streak'}</p>
              </div>
              <div className="text-center bg-white rounded-lg p-1.5 sm:p-2 md:p-3 shadow-sm">
                <p className="text-xl sm:text-2xl md:text-3xl font-bold text-teal-600">{progressData.completedGoals}/{progressData.totalGoals}</p>
                <p className="text-[0.6rem] xs:text-xs sm:text-sm text-gray-600">{language === 'kannada' ? 'ಗುರಿಗಳು ಪೂರ್ಣಗೊಂಡವು' : 'Goals Completed'}</p>
              </div>
              <div className="text-center bg-white rounded-lg p-1.5 sm:p-2 md:p-3 shadow-sm">
                <p className="text-xl sm:text-2xl md:text-3xl font-bold text-teal-600">+{progressData.weeklyImprovement}</p>
                <p className="text-[0.6rem] xs:text-xs sm:text-sm text-gray-600">{language === 'kannada' ? 'ಸಾಪ್ತಾಹಿಕ ಸುಧಾರಣೆ' : 'Weekly Improvement'}</p>
              </div>
            </div>
            <div className="mb-2 sm:mb-3 md:mb-4">
              <div className="w-full bg-gray-200 rounded-full h-1.5 sm:h-2 md:h-3">
                <div className="bg-gradient-to-r from-teal-500 to-green-500 h-1.5 sm:h-2 md:h-3 rounded-full" style={{ width: `${progressData.totalGoals > 0 ? (progressData.completedGoals / progressData.totalGoals) * 100 : 0}%` }}></div>
              </div>
              <p className="text-[0.6rem] xs:text-xs sm:text-sm text-gray-600 mt-1">{language === 'kannada' ? `${progressData.totalGoals > 0 ? Math.round((progressData.completedGoals / progressData.totalGoals) * 100) : 0}% ಸಾಪ್ತಾಹಿಕ ಗುರಿಗಳಲ್ಲಿ ಪೂರ್ಣಗೊಂಡಿದೆ` : `${progressData.totalGoals > 0 ? Math.round((progressData.completedGoals / progressData.totalGoals) * 100) : 0}% of weekly goals completed`}</p>
            </div>
          </div>
        </div>

        {/* Quick Actions and Today's Tasks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
          <QuickActionsPanel
            healthData={healthData}
            onHealthDataInput={handleHealthDataInput}
            onSetNewGoal={setNewGoal}
            onConnectDevice={connectDevice}
            onScheduleFollowUp={scheduleFollowUp}
            onLearnAboutDosha={learnAboutDosha}
            onViewFullReport={viewFullReport}
            onViewTodaysTips={viewTodaysTips}
          />

          {/* Today's Tasks */}
          <TodaysTasksPanel />
        </div>

        {/* New Components - Daily Diet Plan and Navigation Guide */}
        <div className="grid grid-cols-1 gap-3 sm:gap-4 md:gap-6">
          <div className="md:col-span-2">
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-3 sm:p-4 md:p-6 shadow-lg">
              <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-800 mb-2 sm:mb-3 md:mb-4">
                {language === 'kannada' ? 'ಆಯುರ್ವೇದಿಕ ಜ್ಞಾನ ಮತ್ತು ಮಾರ್ಗದರ್ಶನ' : 'Ayurvedic Knowledge & Guidance'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
                <div className="bg-white rounded-lg p-2 sm:p-3 md:p-4 shadow-sm">
                  <h4 className="font-semibold text-gray-700 mb-1.5 sm:mb-2">
                    {language === 'kannada' ? 'ದೈನಿಕ ಆಹಾರ ಯೋಜನೆ' : 'Daily Diet Plan'}
                  </h4>
                  <p className="text-[0.6rem] xs:text-xs sm:text-sm text-gray-600 mb-1.5 sm:mb-2 md:mb-3">
                    {language === 'kannada' ? 
                      'ನಿಮ್ಮ ದೋಷಕ್ಕೆ ಅನುಗುಣವಾದ ದೈನಿಕ ಆಹಾರ ಶಿಫಾರಸುಗಳು' : 
                      'Daily diet recommendations tailored to your dosha'}
                  </p>
                  <button 
                    onClick={() => router.push('/dashboard/diet-plan')}
                    className="text-green-600 hover:text-green-800 text-[0.6rem] xs:text-xs sm:text-sm font-medium"
                  >
                    {language === 'kannada' ? 'ಪೂರ್ಣ ಯೋಜನೆಯನ್ನು ವೀಕ್ಷಿಸಿ' : 'View Full Plan'}
                  </button>
                </div>
                <div className="bg-white rounded-lg p-2 sm:p-3 md:p-4 shadow-sm">
                  <h4 className="font-semibold text-gray-700 mb-1.5 sm:mb-2">
                    {language === 'kannada' ? 'ನ್ಯಾವಿಗೇಶನ್ ಮಾರ್ಗದರ್ಶಿ' : 'Navigation Guide'}
                  </h4>
                  <p className="text-[0.6rem] xs:text-xs sm:text-sm text-gray-600 mb-1.5 sm:mb-2 md:mb-3">
                    {language === 'kannada' ? 
                      'ಆಯುರ್ವೇದಿಕ ಆರೋಗ್ಯ ಪ್ರಯಾಣದಲ್ಲಿ ನೀವು ಬಯಸುವುದನ್ನು ಕಂಡುಹಿಡಿಯಲು ಸಹಾಯ' : 
                      'Help finding what you need in your Ayurvedic health journey'}
                  </p>
                  <button 
                    onClick={() => router.push('/dashboard')}
                    className="text-green-600 hover:text-green-800 text-[0.6rem] xs:text-xs sm:text-sm font-medium"
                  >
                    {language === 'kannada' ? 'ಮಾರ್ಗದರ್ಶನವನ್ನು ವೀಕ್ಷಿಸಿ' : 'View Guide'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Reviews Section */}
        <div className="mt-6">
          <ReviewsSection />
        </div>
      </div>
    </DashboardLayout>
  );
}