"use client";

interface DaySchedule {
  day: string;
  focus: string;
  practices: string[];
}

interface WeeklyScheduleProps {
  weeklySchedule: DaySchedule[];
  onShowDayDetails: (dayIndex: number) => void;
}

export default function WeeklySchedule({ weeklySchedule, onShowDayDetails }: WeeklyScheduleProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-6">Weekly Wellness Schedule</h3>
      <div className="grid md:grid-cols-7 gap-4">
        {weeklySchedule.map((day, index) => (
          <div 
            key={index} 
            className="border rounded-lg p-4 hover:bg-gray-50 transition-colors cursor-pointer"
            onClick={() => onShowDayDetails(index)}
          >
            <h4 className="font-semibold text-gray-800 mb-2">{day.day}</h4>
            <p className="text-sm text-gray-600 mb-3">{day.focus}</p>
            <div className="space-y-1">
              {day.practices.map((practice, practiceIndex) => (
                <div key={practiceIndex} className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-xs">
                  {practice}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}