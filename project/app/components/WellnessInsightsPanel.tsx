"use client";

export default function WellnessInsightsPanel() {
  return (
    <div className="bg-green-100 rounded-lg p-4 sm:p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-3 sm:mb-4">Wellness Insights</h3>
      <div className="text-center py-3 sm:py-4">
        <div className="text-gray-500 mb-3 sm:mb-4 text-lg sm:text-xl">💡</div>
        <p className="text-gray-700 text-xs sm:text-sm">
          Personalized Insights Await<br />
          Connect devices and complete<br />
          assessments to unlock detailed<br />
          wellness insights and progress tracking.
        </p>
      </div>
    </div>
  );
}