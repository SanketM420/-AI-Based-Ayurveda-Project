"use client";

interface ProgressStats {
  currentStreak: number;
  totalSessions: number;
  weeklyGoal: number;
  completed: number;
  favoriteStyle: string;
  totalMinutes: number;
}

interface ProgressTrackingPanelProps {
  progressStats: ProgressStats;
}

export default function ProgressTrackingPanel({ progressStats }: ProgressTrackingPanelProps) {
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm">
      <h3 className="text-lg font-bold text-gray-800 mb-4">Progress Tracking</h3>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center">
          <p className="text-3xl font-bold text-teal-600">{progressStats.currentStreak}</p>
          <p className="text-sm text-gray-600">Day Streak</p>
        </div>
        <div className="text-center">
          <p className="text-3xl font-bold text-teal-600">{progressStats.completed}/{progressStats.weeklyGoal}</p>
          <p className="text-sm text-gray-600">Goals Completed</p>
        </div>
        <div className="text-center">
          <p className="text-3xl font-bold text-teal-600">+2</p>
          <p className="text-sm text-gray-600">Weekly Improvement</p>
        </div>
      </div>
      <div className="mb-4">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div className="bg-teal-600 h-2 rounded-full" style={{ width: '70%' }}></div>
        </div>
        <p className="text-sm text-gray-600 mt-2">70% of weekly goals completed</p>
      </div>
    </div>
  );
}