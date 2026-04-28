"use client";

export default function TodaysTasksPanel() {
  return (
    <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm">
      <h3 className="text-lg font-bold text-gray-800 mb-4">Today&apos;s Tasks</h3>
      <div className="space-y-3 sm:space-y-4">
        <div className="flex items-center">
          <input type="checkbox" className="mr-2 sm:mr-3 w-4 h-4 text-teal-600 rounded" />
          <span className="text-gray-700 text-sm sm:text-base">Complete daily meditation</span>
        </div>
        <div className="flex items-center">
          <input type="checkbox" className="mr-2 sm:mr-3 w-4 h-4 text-teal-600 rounded" />
          <span className="text-gray-700 text-sm sm:text-base">Log evening meal</span>
        </div>
        <div className="flex items-center">
          <input type="checkbox" className="mr-2 sm:mr-3 w-4 h-4 text-teal-600 rounded" />
          <span className="text-gray-700 text-sm sm:text-base">Take stress assessment</span>
        </div>
        <div className="flex items-center">
          <input type="checkbox" className="mr-2 sm:mr-3 w-4 h-4 text-teal-600 rounded" />
          <span className="text-gray-700 text-sm sm:text-base">Review weekly progress</span>
        </div>
      </div>
    </div>
  );
}