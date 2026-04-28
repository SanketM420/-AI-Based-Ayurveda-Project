"use client";

import { useState, useEffect } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Play, Clock, Target, Calendar, CheckCircle, Circle } from 'lucide-react';
import { getYogaPractices, startYogaPractice, completeYogaPractice, getYogaProgress } from '@/lib/api';
import YogaPracticeDetails from '../../components/YogaPracticeDetails';
import WeeklyScheduleDetails from '../../components/WeeklyScheduleDetails';
import PracticeLibrary from '../../components/PracticeLibrary';
import WeeklySchedule from '../../components/WeeklySchedule';
import ProgressTrackingPanel from '../../components/ProgressTrackingPanel';

export default function YogaWellness() {
  const [completedPractices, setCompletedPractices] = useState<string[]>([]);
  const [selectedWeek, setSelectedWeek] = useState('current');
  const [todayPractices, setTodayPractices] = useState<any[]>([]);
  const [weeklySchedule] = useState([
    { 
      day: 'Monday', 
      focus: 'Grounding & Stability', 
      practices: ['Hatha Yoga', 'Pranayama', 'Meditation'],
      details: {
        description: 'Focus on grounding poses and stability-building asanas to balance Vata energy',
        steps: [
          'Start with 5 minutes of gentle breathing (Dirga Pranayama)',
          'Practice Mountain Pose (Tadasana) for 2 minutes',
          'Flow through 5 rounds of Sun Salutations (Surya Namaskar)',
          'Hold Tree Pose (Vrikshasana) for 30 seconds each side',
          'End with 5 minutes of Corpse Pose (Savasana)'
        ]
      }
    },
    { 
      day: 'Tuesday', 
      focus: 'Strength & Balance', 
      practices: ['Vinyasa Flow', 'Core Work', 'Breathing'],
      details: {
        description: 'Build strength and improve balance with dynamic flowing sequences',
        steps: [
          'Warm up with 5 minutes of joint rotations',
          'Flow through 10 rounds of Sun Salutation A',
          'Practice Warrior I, II, and III poses for 1 minute each',
          'Engage core with 3 rounds of Boat Pose (Navasana)',
          'Cool down with 5 minutes of Alternate Nostril Breathing'
        ]
      }
    },
    { 
      day: 'Wednesday', 
      focus: 'Flexibility & Release', 
      practices: ['Yin Yoga', 'Meditation', 'Relaxation'],
      details: {
        description: 'Deep stretching and relaxation to release tension and improve flexibility',
        steps: [
          'Begin with 3 minutes of mindful breathing',
          'Hold Butterfly Pose (Baddha Konasana) for 3 minutes',
          'Practice Dragon Pose for 2 minutes each side',
          'Hold Child\'s Pose for 3 minutes',
          'End with 10 minutes of guided body scan meditation'
        ]
      }
    },
    { 
      day: 'Thursday', 
      focus: 'Energy & Vitality', 
      practices: ['Power Yoga', 'Pranayama', 'Chanting'],
      details: {
        description: 'Energizing practices to boost vitality and awaken inner strength',
        steps: [
          'Start with 5 minutes of Kapalabhati breathing',
          'Flow through 15 rounds of Sun Salutation B',
          'Practice Chair Pose (Utkatasana) for 1 minute',
          'Engage in 3 rounds of Warrior Flow sequence',
          'End with 5 minutes of Om chanting and meditation'
        ]
      }
    },
    { 
      day: 'Friday', 
      focus: 'Cooling & Calming', 
      practices: ['Restorative Yoga', 'Meditation', 'Yoga Nidra'],
      details: {
        description: 'Cooling and calming practices to balance Pitta and prepare for the weekend',
        steps: [
          'Begin with 5 minutes of cooling Sheetali Pranayama',
          'Practice Supported Forward Fold for 3 minutes',
          'Hold Legs-Up-The-Wall Pose for 5 minutes',
          'Engage in 10 minutes of loving-kindness meditation',
          'End with 15 minutes of Yoga Nidra (guided relaxation)'
        ]
      }
    },
    { 
      day: 'Saturday', 
      focus: 'Integration', 
      practices: ['Mixed Practice', 'Self-reflection', 'Nature Walk'],
      details: {
        description: "Integrate the week's learnings with a mixed practice and self-reflection",
        steps: [
          'Start with 5 minutes of mindful breathing',
          'Practice poses that challenge your balance',
          'Spend 10 minutes in journaling about your week',
          'Take a mindful walk in nature for 20 minutes',
          'End with 5 minutes of gratitude meditation'
        ]
      }
    },
    { 
      day: 'Sunday', 
      focus: 'Rest & Renewal', 
      practices: ['Gentle Yoga', 'Meditation', 'Journaling'],
      details: {
        description: 'Gentle restorative practice for renewal and setting intentions for the week',
        steps: [
          'Begin with 5 minutes of gentle breathing',
          'Practice Cat-Cow for 2 minutes',
          'Hold Supported Child\'s Pose for 5 minutes',
          'Engage in 10 minutes of intention-setting meditation',
          'Spend 15 minutes journaling about upcoming week'
        ]
      }
    }
  ]);
  const [progressStats, setProgressStats] = useState({
    currentStreak: 0,
    totalSessions: 0,
    weeklyGoal: 7,
    completed: 0,
    favoriteStyle: '',
    totalMinutes: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedDayDetails, setSelectedDayDetails] = useState<number | null>(null); // For showing day details
  const [selectedPractice, setSelectedPractice] = useState<any>(null); // For showing practice details

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Get user's dosha type from localStorage or profile
        const userProfile = localStorage.getItem('userProfile');
        const doshaType = userProfile ? JSON.parse(userProfile).dominant_dosha : 'balanced';
        
        // Fetch yoga practices
        const practicesResponse: any = await getYogaPractices(doshaType);
        setTodayPractices(practicesResponse.practices || []);
        
        // Set completed practices
        const completed = (practicesResponse.practices || [])
          .filter((p: any) => p.completed)
          .map((p: any) => p.id.toString());
        setCompletedPractices(completed);
        
        // Fetch progress stats
        const progressResponse: any = await getYogaProgress();
        setProgressStats({
          currentStreak: progressResponse.current_streak || 0,
          totalSessions: progressResponse.total_sessions || 0,
          weeklyGoal: 7,
          completed: Math.min(progressResponse.total_sessions || 0, 7),
          favoriteStyle: progressResponse.favorite_style || 'Hatha Yoga',
          totalMinutes: progressResponse.total_minutes || 0
        });
      } catch (err) {
        setError('Failed to load yoga data');
        console.error('Error fetching yoga data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const togglePracticeCompletion = async (practiceId: string) => {
    try {
      if (completedPractices.includes(practiceId)) {
        // If already completed, we might want to unmark it (optional)
        setCompletedPractices(prev => prev.filter(id => id !== practiceId));
      } else {
        // Mark as completed
        await completeYogaPractice(practiceId);
        setCompletedPractices(prev => [...prev, practiceId]);
        
        // Update progress stats
        setProgressStats(prev => ({
          ...prev,
          totalSessions: prev.totalSessions + 1,
          completed: Math.min(prev.completed + 1, prev.weeklyGoal),
          totalMinutes: prev.totalMinutes + (todayPractices.find(p => p.id.toString() === practiceId)?.duration || 0)
        }));
      }
    } catch (err) {
      setError('Failed to update practice completion');
      console.error('Error updating practice completion:', err);
    }
  };

  const startPractice = async (practiceId: string) => {
    try {
      await startYogaPractice(practiceId);
      alert('Starting practice...');
      // In a real app, this would navigate to a practice timer or video page
    } catch (err) {
      setError('Failed to start practice');
      console.error('Error starting practice:', err);
    }
  };

  // Function to show details for a selected day
  const showDayDetails = (dayIndex: number) => {
    setSelectedDayDetails(dayIndex);
  };

  // Function to close day details
  const closeDayDetails = () => {
    setSelectedDayDetails(null);
  };

  // Function to explore different practice types
  const explorePractice = (practiceType: string) => {
    // In a real app, this would navigate to a specific practice library
    // For now, we'll show an alert with more information
    let message = '';
    switch (practiceType) {
      case 'Vata-Balancing Yoga':
        message = 'Vata-Balancing Yoga focuses on grounding, stabilizing poses that help calm the mind and body. These practices typically include slow, mindful movements, standing poses, and longer holds to provide stability and warmth.\n\nKey Poses:\n- Mountain Pose (Tadasana)\n- Tree Pose (Vrikshasana)\n- Warrior II (Virabhadrasana II)\n- Standing Forward Fold (Uttanasana)\n- Corpse Pose (Savasana)';
        break;
      case 'Pitta-Cooling Practices':
        message = 'Pitta-Cooling Practices emphasize calming, soothing poses that reduce heat and intensity in the body. These include gentle forward folds, moon salutations, and restorative poses practiced in cooler environments.\n\nKey Poses:\n- Seated Forward Fold (Paschimottanasana)\n- Cooling Breath (Sheetali Pranayama)\n- Legs-Up-The-Wall Pose (Viparita Karani)\n- Child\'s Pose (Balasana)\n- Moon Salutations';
        break;
      case 'Meditation & Pranayama':
        message = 'Meditation & Pranayama practices focus on breath control and mindfulness techniques. These practices help balance all doshas by calming the nervous system, improving focus, and promoting inner peace.\n\nTechniques:\n- Alternate Nostril Breathing (Nadi Shodhana)\n- Deep Belly Breathing (Dirga Pranayama)\n- Loving-Kindness Meditation\n- Body Scan Meditation\n- Mindful Breathing';
        break;
      default:
        message = `Exploring ${practiceType}...\nThis would take you to a library of practices for ${practiceType}.`;
    }
    alert(message);
  };

  // Function to show practice details
  const showPracticeDetails = (practice: any) => {
    // Add steps to the practice object for the detailed view
    const practiceWithSteps = {
      ...practice,
      steps: [
        "Begin in a comfortable seated position with spine straight",
        "Take 5 deep breaths to center yourself",
        `Perform ${practice.name} for ${practice.duration} minutes`,
        "Focus on your breath throughout the practice",
        "Move slowly and mindfully between poses",
        "End with 2 minutes of relaxation"
      ]
    };
    setSelectedPractice(practiceWithSteps);
  };

  // Function to close practice details
  const closePracticeDetails = () => {
    setSelectedPractice(null);
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
          <strong className="font-bold">Error! </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Yoga & Wellness</h2>
            <p className="text-gray-600">Personalized practices for your constitution</p>
          </div>
          <div className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
            🧘 Today{`'`}s Focus: Balance & Calm
          </div>
        </div>

        {/* Progress Overview */}
        <ProgressTrackingPanel progressStats={progressStats} />

        {/* Today's Practice */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-800">Today{`'`}s Practice</h3>
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-gray-500" />
              <span className="text-sm text-gray-600">{new Date().toLocaleDateString()}</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {todayPractices.map((practice) => (
              <div key={practice.id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span className="text-sm font-medium text-gray-600">Anytime</span>
                    <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs">
                      {practice.practice_type}
                    </span>
                  </div>
                  <button
                    onClick={() => togglePracticeCompletion(practice.id.toString())}
                    className={`${
                      completedPractices.includes(practice.id.toString())
                        ? 'text-green-500'
                        : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    {completedPractices.includes(practice.id.toString()) ? (
                      <CheckCircle size={20} />
                    ) : (
                      <Circle size={20} />
                    )}
                  </button>
                </div>

                <h4 className="text-lg font-semibold text-gray-800 mb-2">{practice.name}</h4>
                <p className="text-gray-600 text-sm mb-3">{practice.description}</p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Target className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600">{practice.duration} minutes</span>
                  </div>
                  <div className="space-x-2">
                    <button
                      onClick={() => showPracticeDetails(practice)}
                      className="bg-gray-100 text-gray-700 px-3 py-1 rounded-md hover:bg-gray-200 transition-colors text-sm"
                    >
                      Details
                    </button>
                    <button
                      onClick={() => startPractice(practice.id.toString())}
                      className="bg-purple-600 text-white px-3 py-1 rounded-md hover:bg-purple-700 transition-colors text-sm"
                    >
                      Start
                    </button>
                  </div>
                </div>

                <div className="text-sm">
                  <p className="text-gray-600 mb-2">Benefits:</p>
                  <p className="text-gray-700">{practice.benefits}</p>
                </div>

                {practice.ingredients && (
                  <div className="mt-3 pt-3 border-t">
                    <p className="text-xs text-gray-500 mb-1">Key Poses:</p>
                    <div className="flex flex-wrap gap-1">
                      {practice.ingredients.map((ingredient: string, index: number) => (
                        <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                          {ingredient}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Schedule */}
        <WeeklySchedule 
          weeklySchedule={weeklySchedule} 
          onShowDayDetails={showDayDetails} 
        />

        {/* Day Details Modal */}
        {selectedDayDetails !== null && (
          <WeeklyScheduleDetails
            day={weeklySchedule[selectedDayDetails]}
            onClose={closeDayDetails}
          />
        )}

        {/* Practice Details Modal */}
        {selectedPractice && (
          <YogaPracticeDetails
            practice={selectedPractice}
            onClose={closePracticeDetails}
            onComplete={togglePracticeCompletion}
            completed={completedPractices.includes(selectedPractice.id.toString())}
          />
        )}

        {/* Practice Library */}
        <PracticeLibrary onExplore={explorePractice} />

        {/* Wellness Tips */}
        <div className="bg-purple-50 rounded-lg p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Daily Wellness Tips</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-start space-x-3">
              <span className="text-purple-600 mt-1">🌅</span>
              <div>
                <h4 className="font-semibold text-gray-800">Morning Practice</h4>
                <p className="text-gray-700 text-sm">Start with gentle movement to awaken your body mindfully</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-purple-600 mt-1">🌙</span>
              <div>
                <h4 className="font-semibold text-gray-800">Evening Wind-Down</h4>
                <p className="text-gray-700 text-sm">Practice cooling poses to prepare for restful sleep</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-purple-600 mt-1">🧘</span>
              <div>
                <h4 className="font-semibold text-gray-800">Consistent Practice</h4>
                <p className="text-gray-700 text-sm">Even 10 minutes daily is more beneficial than longer irregular sessions</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-purple-600 mt-1">🌿</span>
              <div>
                <h4 className="font-semibold text-gray-800">Listen to Your Body</h4>
                <p className="text-gray-700 text-sm">Adjust practices based on your energy and constitution needs</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}