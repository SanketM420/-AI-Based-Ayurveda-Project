"use client";

import { useState } from 'react';

interface HydrationData {
  todayIntake: number;
  goal: number;
  weeklyData: {
    day: string;
    intake: number;
  }[];
}

interface HydrationTrackerProps {
  hydration: HydrationData;
  onAddWater: (amount: number) => void;
  onReset: () => void;
}

export default function HydrationTracker({ hydration, onAddWater, onReset }: HydrationTrackerProps) {
  const [activeTab, setActiveTab] = useState('daily');

  const getProgressPercentage = () => {
    return Math.min(100, (hydration.todayIntake / hydration.goal) * 100);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Hydration Tracker</h3>
      
      <div className="flex space-x-4 mb-6 border-b">
        {['daily', 'weekly'].map((tab) => (
          <button
            key={tab}
            className={`pb-2 px-1 capitalize font-medium ${
              activeTab === tab
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      
      {activeTab === 'daily' && (
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-2xl font-bold text-blue-600">{hydration.todayIntake}ml</p>
              <p className="text-sm text-gray-600">Today&apos;s Intake</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-gray-800">{hydration.goal}ml</p>
              <p className="text-sm text-gray-600">Daily Goal</p>
            </div>
          </div>
          
          <div className="mb-4">
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div 
                className="bg-blue-600 h-4 rounded-full" 
                style={{ width: `${getProgressPercentage()}%` }}
              ></div>
            </div>
            <p className="text-sm text-gray-600 mt-2 text-center">
              {Math.round(getProgressPercentage())}% of daily goal
            </p>
          </div>
          
          <div className="flex space-x-2">
            <button 
              className="flex-1 bg-blue-100 text-blue-700 py-2 rounded-md hover:bg-blue-200 transition-colors"
              onClick={() => onAddWater(250)}
            >
              +250ml
            </button>
            <button 
              className="flex-1 bg-blue-100 text-blue-700 py-2 rounded-md hover:bg-blue-200 transition-colors"
              onClick={() => onAddWater(500)}
            >
              +500ml
            </button>
            <button 
              className="flex-1 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors"
              onClick={onReset}
            >
              Reset
            </button>
          </div>
          
          <div className="mt-6 bg-blue-50 rounded-lg p-4">
            <h4 className="font-semibold text-gray-800 mb-2">Hydration Tips</h4>
            <ul className="text-gray-700 space-y-1">
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span>Drink water first thing in the morning</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span>Carry a water bottle with you</span>
              </li>
              <li className="flex items-start">
                <span className="text-blue-600 mr-2">•</span>
                <span>Drink before you feel thirsty</span>
              </li>
            </ul>
          </div>
        </div>
      )}
      
      {activeTab === 'weekly' && (
        <div>
          <h4 className="font-semibold text-gray-800 mb-4">Weekly Hydration</h4>
          <div className="flex items-end justify-between h-32">
            {hydration.weeklyData.map((day, index) => (
              <div key={index} className="flex flex-col items-center flex-1">
                <div 
                  className="w-full bg-blue-500 rounded-t hover:bg-blue-600 transition-colors"
                  style={{ height: `${(day.intake / hydration.goal) * 100}%` }}
                ></div>
                <p className="text-xs text-gray-600 mt-2">{day.day}</p>
                <p className="text-xs text-gray-500">{day.intake}ml</p>
              </div>
            ))}
          </div>
          
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <p className="text-lg font-bold text-blue-600">
                {Math.round(hydration.weeklyData.reduce((sum, day) => sum + day.intake, 0) / 7)}ml
              </p>
              <p className="text-sm text-gray-600">Avg Daily Intake</p>
            </div>
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <p className="text-lg font-bold text-green-600">
                {hydration.weeklyData.filter(day => day.intake >= hydration.goal).length}/7
              </p>
              <p className="text-sm text-gray-600">Goal Days</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}