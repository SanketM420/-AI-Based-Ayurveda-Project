"use client";

import { useRouter } from 'next/navigation';

export default function AssessmentHistoryPanel() {
  const router = useRouter();

  return (
    <div className="bg-red-100 rounded-lg p-4 sm:p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-3 sm:mb-4">Assessment History</h3>
      <div className="text-center py-6 sm:py-8">
        <div className="text-gray-500 mb-3 sm:mb-4 text-lg sm:text-xl">📋</div>
        <p className="text-gray-700 text-xs sm:text-sm mb-3 sm:mb-4">
          No Assessment History<br />
          Your assessment history and<br />
          health trends will appear here once<br />
          you begin your wellness journey.
        </p>
        <button 
          onClick={() => router.push('/health-analysis/assessment')}
          className="bg-gray-600 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-md text-xs sm:text-sm hover:bg-gray-700 transition-colors"
        >
          Start Assessment
        </button>
      </div>
    </div>
  );
}