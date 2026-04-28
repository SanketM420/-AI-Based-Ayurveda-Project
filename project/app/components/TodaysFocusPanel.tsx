"use client";

import { useState } from 'react';

interface FocusRecommendations {
  title: string;
  tips: string[];
}

interface TodaysFocusPanelProps {
  activeFocus: string;
  setActiveFocus: (focus: string) => void;
  focusRecommendations: FocusRecommendations;
}

export default function TodaysFocusPanel({ activeFocus, setActiveFocus, focusRecommendations }: TodaysFocusPanelProps) {
  return (
    <div className="bg-white rounded-lg p-3 sm:p-4 md:p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3 sm:mb-4">
        <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-800">Today&apos;s Focus</h3>
        <span className="text-[0.6rem] xs:text-xs sm:text-sm text-orange-600">🍂 Autumn: Focus on grounding practices</span>
      </div>
      <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
        <button 
          className={`px-2 py-1.5 sm:px-3 sm:py-2 md:px-4 md:py-2 rounded-md text-[0.6rem] xs:text-xs sm:text-sm font-medium ${
            activeFocus === 'diet' 
              ? 'bg-teal-600 text-white' 
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
          onClick={() => setActiveFocus('diet')}
        >
          Diet
        </button>
        <button 
          className={`px-2 py-1.5 sm:px-3 sm:py-2 md:px-4 md:py-2 rounded-md text-[0.6rem] xs:text-xs sm:text-sm font-medium ${
            activeFocus === 'lifestyle' 
              ? 'bg-teal-600 text-white' 
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
          onClick={() => setActiveFocus('lifestyle')}
        >
          Lifestyle
        </button>
        <button 
          className={`px-2 py-1.5 sm:px-3 sm:py-2 md:px-4 md:py-2 rounded-md text-[0.6rem] xs:text-xs sm:text-sm font-medium ${
            activeFocus === 'yoga' 
              ? 'bg-teal-600 text-white' 
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
          onClick={() => setActiveFocus('yoga')}
        >
          Yoga
        </button>
      </div>
      <div className="space-y-1.5 sm:space-y-2 md:space-y-3">
        <h4 className="font-semibold text-gray-800 text-xs sm:text-sm md:text-base">{focusRecommendations.title}</h4>
        {focusRecommendations.tips.map((tip, index) => (
          <div key={index} className="flex items-start">
            <span className="text-green-500 mr-1.5 sm:mr-2 md:mr-3 mt-0.5 text-xs sm:text-sm">✓</span>
            <span className="text-gray-700 text-[0.6rem] xs:text-xs sm:text-sm">{tip}</span>
          </div>
        ))}
      </div>
    </div>
  );
}