"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface HealthData {
  heartRate: number;
  steps: number;
  sleepHours: number;
  waterIntake: number;
}

interface QuickActionsPanelProps {
  healthData: HealthData;
  onHealthDataInput: (type: string) => void;
  onSetNewGoal: () => void;
  onConnectDevice: () => void;
  onScheduleFollowUp: () => void;
  onLearnAboutDosha: () => void;
  onViewFullReport: () => void;
  onViewTodaysTips: () => void;
}

export default function QuickActionsPanel({ 
  healthData,
  onHealthDataInput,
  onSetNewGoal,
  onConnectDevice,
  onScheduleFollowUp,
  onLearnAboutDosha,
  onViewFullReport,
  onViewTodaysTips
}: QuickActionsPanelProps) {
  const router = useRouter();

  return (
    <div className="bg-white rounded-lg shadow-sm p-3 sm:p-4 md:p-6">
      <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-800 mb-3 sm:mb-4">Quick Actions</h3>
      
      <div className="grid grid-cols-2 gap-2 sm:gap-3 md:gap-4">
        <button 
          className="bg-gray-50 p-2 sm:p-3 md:p-4 rounded-lg text-center hover:bg-gray-100 transition-colors"
          onClick={onViewFullReport}
        >
          <div className="text-lg sm:text-xl md:text-2xl mb-1">📊</div>
          <p className="text-[0.6rem] xs:text-xs sm:text-sm font-medium text-gray-800">View Full Report</p>
        </button>
        <button 
          className="bg-gray-50 p-2 sm:p-3 md:p-4 rounded-lg text-center hover:bg-gray-100 transition-colors"
          onClick={onViewTodaysTips}
        >
          <div className="text-lg sm:text-xl md:text-2xl mb-1">💡</div>
          <p className="text-[0.6rem] xs:text-xs sm:text-sm font-medium text-gray-800">Today&apos;s Tips</p>
        </button>
        <button 
          className="bg-gray-50 p-2 sm:p-3 md:p-4 rounded-lg text-center hover:bg-gray-100 transition-colors"
          onClick={onConnectDevice}
        >
          <div className="text-lg sm:text-xl md:text-2xl mb-1">🔗</div>
          <p className="text-[0.6rem] xs:text-xs sm:text-sm font-medium text-gray-800">Connect Device</p>
        </button>
        <button 
          className="bg-gray-50 p-2 sm:p-3 md:p-4 rounded-lg text-center hover:bg-gray-100 transition-colors"
          onClick={onScheduleFollowUp}
        >
          <div className="text-lg sm:text-xl md:text-2xl mb-1">📅</div>
          <p className="text-[0.6rem] xs:text-xs sm:text-sm font-medium text-gray-800">Schedule Follow-up</p>
        </button>
        <button 
          className="bg-gray-50 p-2 sm:p-3 md:p-4 rounded-lg text-center hover:bg-gray-100 transition-colors"
          onClick={onLearnAboutDosha}
        >
          <div className="text-lg sm:text-xl md:text-2xl mb-1">📚</div>
          <p className="text-[0.6rem] xs:text-xs sm:text-sm font-medium text-gray-800">Learn About Dosha</p>
        </button>
        <button 
          className="bg-gray-50 p-2 sm:p-3 md:p-4 rounded-lg text-center hover:bg-gray-100 transition-colors"
          onClick={onSetNewGoal}
        >
          <div className="text-lg sm:text-xl md:text-2xl mb-1">🎯</div>
          <p className="text-[0.6rem] xs:text-xs sm:text-sm font-medium text-gray-800">Set New Goals</p>
        </button>
      </div>
      
      <div className="mt-3 sm:mt-4 md:mt-6">
        <h4 className="font-semibold text-gray-800 mb-2 sm:mb-3 text-xs sm:text-sm md:text-base">Manual Health Data Input</h4>
        <div className="grid grid-cols-2 gap-1.5 sm:gap-2 md:gap-3">
          <button 
            className="bg-blue-50 p-1.5 sm:p-2 md:p-3 rounded-lg text-center hover:bg-blue-100 transition-colors"
            onClick={() => onHealthDataInput('heartRate')}
          >
            <div className="text-base sm:text-lg md:text-xl mb-0.5">❤️</div>
            <p className="text-[0.6rem] xs:text-xs text-gray-700">{healthData.heartRate} bpm</p>
          </button>
          <button 
            className="bg-green-50 p-1.5 sm:p-2 md:p-3 rounded-lg text-center hover:bg-green-100 transition-colors"
            onClick={() => onHealthDataInput('steps')}
          >
            <div className="text-base sm:text-lg md:text-xl mb-0.5">👣</div>
            <p className="text-[0.6rem] xs:text-xs text-gray-700">{healthData.steps.toLocaleString()}</p>
          </button>
          <button 
            className="bg-purple-50 p-1.5 sm:p-2 md:p-3 rounded-lg text-center hover:bg-purple-100 transition-colors"
            onClick={() => onHealthDataInput('sleepHours')}
          >
            <div className="text-base sm:text-lg md:text-xl mb-0.5">😴</div>
            <p className="text-[0.6rem] xs:text-xs text-gray-700">{healthData.sleepHours} hrs</p>
          </button>
          <button 
            className="bg-cyan-50 p-1.5 sm:p-2 md:p-3 rounded-lg text-center hover:bg-cyan-100 transition-colors"
            onClick={() => onHealthDataInput('waterIntake')}
          >
            <div className="text-base sm:text-lg md:text-xl mb-0.5">💧</div>
            <p className="text-[0.6rem] xs:text-xs text-gray-700">{healthData.waterIntake} glasses</p>
          </button>
        </div>
      </div>
    </div>
  );
}