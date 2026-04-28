"use client";

interface HealthData {
  heartRate: number;
  steps: number;
  sleepHours: number;
  waterIntake: number;
}

interface HealthMetricsPanelProps {
  healthData: HealthData;
  onHealthDataInput: (type: string) => void;
}

export default function HealthMetricsPanel({ healthData, onHealthDataInput }: HealthMetricsPanelProps) {
  return (
    <div className="bg-white rounded-lg p-3 sm:p-4 md:p-6 shadow-sm">
      <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-800 mb-3 sm:mb-4">Health Metrics</h3>
      <div className="grid grid-cols-2 gap-1.5 sm:gap-2 md:gap-4">
        <div 
          className="bg-orange-50 p-1.5 sm:p-2 md:p-4 rounded-lg cursor-pointer hover:bg-orange-100 transition-colors card-flexible"
          onClick={() => onHealthDataInput('heartRate')}
        >
          <div className="flex items-center mb-1">
            <span className="text-base sm:text-lg md:text-2xl mr-1">❤️</span>
            <span className="text-[0.6rem] xs:text-xs sm:text-sm text-gray-600">Heart Rate</span>
          </div>
          <p className="text-base sm:text-lg md:text-2xl font-bold text-gray-800">{healthData.heartRate} <span className="text-[0.6rem] xs:text-xs sm:text-sm">bpm</span></p>
        </div>
        <div 
          className="bg-blue-50 p-1.5 sm:p-2 md:p-4 rounded-lg cursor-pointer hover:bg-blue-100 transition-colors card-flexible"
          onClick={() => onHealthDataInput('steps')}
        >
          <div className="flex items-center mb-1">
            <span className="text-base sm:text-lg md:text-2xl mr-1">👣</span>
            <span className="text-[0.6rem] xs:text-xs sm:text-sm text-gray-600">Steps</span>
          </div>
          <p className="text-base sm:text-lg md:text-2xl font-bold text-gray-800">{healthData.steps.toLocaleString()}</p>
        </div>
        <div 
          className="bg-purple-50 p-1.5 sm:p-2 md:p-4 rounded-lg cursor-pointer hover:bg-purple-100 transition-colors card-flexible"
          onClick={() => onHealthDataInput('sleepHours')}
        >
          <div className="flex items-center mb-1">
            <span className="text-base sm:text-lg md:text-2xl mr-1">😴</span>
            <span className="text-[0.6rem] xs:text-xs sm:text-sm text-gray-600">Sleep</span>
          </div>
          <p className="text-base sm:text-lg md:text-2xl font-bold text-gray-800">{healthData.sleepHours} <span className="text-[0.6rem] xs:text-xs sm:text-sm">hrs</span></p>
        </div>
        <div 
          className="bg-cyan-50 p-1.5 sm:p-2 md:p-4 rounded-lg cursor-pointer hover:bg-cyan-100 transition-colors card-flexible"
          onClick={() => onHealthDataInput('waterIntake')}
        >
          <div className="flex items-center mb-1">
            <span className="text-base sm:text-lg md:text-2xl mr-1">💧</span>
            <span className="text-[0.6rem] xs:text-xs sm:text-sm text-gray-600">Water</span>
          </div>
          <p className="text-base sm:text-lg md:text-2xl font-bold text-gray-800">{healthData.waterIntake} <span className="text-[0.6rem] xs:text-xs sm:text-sm">glasses</span></p>
        </div>
      </div>
    </div>
  );
}