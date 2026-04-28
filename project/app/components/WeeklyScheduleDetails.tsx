"use client";

import { useState } from 'react';

interface DaySchedule {
  day: string;
  focus: string;
  practices: string[];
  details: {
    description: string;
    steps: string[];
  };
}

interface WeeklyScheduleDetailsProps {
  day: DaySchedule;
  onClose: () => void;
}

export default function WeeklyScheduleDetails({ day, onClose }: WeeklyScheduleDetailsProps) {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-gray-800">
              {day.day} - {day.focus}
            </h3>
            <button 
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              ×
            </button>
          </div>
          
          <div className="flex space-x-4 mb-6 border-b">
            {['overview', 'steps'].map((tab) => (
              <button
                key={tab}
                className={`pb-2 px-1 capitalize font-medium ${
                  activeTab === tab
                    ? 'text-purple-600 border-b-2 border-purple-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          
          {activeTab === 'overview' && (
            <div>
              <div className="bg-purple-50 rounded-lg p-4 mb-6">
                <h4 className="font-semibold text-gray-800 mb-2">Daily Focus</h4>
                <p className="text-gray-700">{day.details.description}</p>
              </div>
              
              <div className="grid grid-cols-3 gap-4 mb-6">
                {day.practices.map((practice, index) => (
                  <div key={index} className="bg-white border rounded-lg p-3 text-center shadow-sm">
                    <div className="text-2xl mb-2">
                      {index === 0 ? '🧘' : index === 1 ? '🌿' : '🌅'}
                    </div>
                    <p className="text-sm font-medium text-gray-800">{practice}</p>
                  </div>
                ))}
              </div>
              
              <div className="bg-yellow-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-800 mb-2">Wellness Tips</h4>
                <ul className="text-gray-700 space-y-2">
                  <li className="flex items-start">
                    <span className="text-yellow-600 mr-2">•</span>
                    <span>Start your practice with 5 minutes of mindful breathing</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-yellow-600 mr-2">•</span>
                    <span>Listen to your body and modify poses as needed</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-yellow-600 mr-2">•</span>
                    <span>End with 5 minutes of relaxation or meditation</span>
                  </li>
                </ul>
              </div>
            </div>
          )}
          
          {activeTab === 'steps' && (
            <div>
              <h4 className="text-xl font-bold text-gray-800 mb-4">Practice Steps</h4>
              <ol className="space-y-3">
                {day.details.steps.map((step, index) => (
                  <li key={index} className="flex items-start">
                    <span className="bg-purple-100 text-purple-800 rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3 mt-1 flex-shrink-0">
                      {index + 1}
                    </span>
                    <span className="text-gray-700">{step}</span>
                  </li>
                ))}
              </ol>
              
              <div className="mt-6 bg-green-50 rounded-lg p-4">
                <h5 className="font-semibold text-gray-800 mb-2">Benefits of Today&apos;s Practice</h5>
                <ul className="text-gray-700 space-y-1">
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Improves flexibility and balance</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Reduces stress and anxiety</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-600 mr-2">✓</span>
                    <span>Enhances mind-body connection</span>
                  </li>
                </ul>
              </div>
            </div>
          )}
          
          <div className="mt-6 flex justify-end">
            <button
              onClick={onClose}
              className="bg-purple-600 text-white px-6 py-2 rounded-md hover:bg-purple-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}