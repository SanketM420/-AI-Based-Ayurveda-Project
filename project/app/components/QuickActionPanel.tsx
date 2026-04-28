"use client";

import { useRouter } from 'next/navigation';

export default function QuickActionPanel() {
  const router = useRouter();

  return (
    <div className="bg-red-100 rounded-lg p-4 sm:p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-3 sm:mb-4">Quick Action</h3>
      <div className="space-y-2 sm:space-y-3">
        <button 
          onClick={() => router.push('/health-analysis/assessment')}
          className="w-full bg-green-600 text-white py-2 sm:py-3 rounded-md hover:bg-green-700 transition-colors font-medium text-sm sm:text-base"
        >
          Health Assessment
        </button>
        <button 
          onClick={() => router.push('/dashboard/yoga-wellness')}
          className="w-full bg-green-600 text-white py-2 sm:py-3 rounded-md hover:bg-green-700 transition-colors font-medium text-sm sm:text-base"
        >
          Explore Dosha Insights
        </button>
        <button 
          onClick={() => router.push('/dashboard/diet-plan')}
          className="w-full bg-green-600 text-white py-2 sm:py-3 rounded-md hover:bg-green-700 transition-colors font-medium text-sm sm:text-base"
        >
          View Wellness Tips
        </button>
      </div>
    </div>
  );
}