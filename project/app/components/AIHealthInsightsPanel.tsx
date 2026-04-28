"use client";

interface AssessmentResults {
  primaryDosha: string;
  cancerStatusComment?: string;
}

interface AIHealthInsightsPanelProps {
  results: AssessmentResults;
}

export default function AIHealthInsightsPanel({ results }: AIHealthInsightsPanelProps) {
  return (
    <div className="bg-white rounded-lg p-3 sm:p-4 md:p-6 shadow-sm">
      <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-800 mb-3 sm:mb-4">AI Health Insights</h3>
      <div className="space-y-2 sm:space-y-3 md:space-y-4">
        <div className="border-l-4 border-red-400 bg-red-50 p-2 sm:p-3 md:p-4 rounded-r-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
            <div className="flex items-center">
              <span className="text-base sm:text-lg md:text-xl mr-1 sm:mr-2">🔥</span>
              <span className="font-semibold text-gray-800 text-xs sm:text-sm md:text-base">Digestive Fire</span>
            </div>
            <span className="bg-red-100 text-red-800 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded text-[0.6rem] xs:text-xs font-medium">High Priority</span>
          </div>
          <p className="text-gray-700 text-[0.6rem] xs:text-xs sm:text-sm">
            Your {results.primaryDosha.charAt(0).toUpperCase() + results.primaryDosha.slice(1)} influence affects your digestion. {results.primaryDosha === 'pitta' ? 'Strong digestion but avoid spicy foods.' : results.primaryDosha === 'vata' ? 'Irregular digestion, eat at consistent times.' : 'Slow digestion, avoid heavy foods.'}
          </p>
        </div>
        
        <div className="border-l-4 border-orange-400 bg-orange-50 p-2 sm:p-3 md:p-4 rounded-r-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
            <div className="flex items-center">
              <span className="text-base sm:text-lg md:text-xl mr-1 sm:mr-2">😴</span>
              <span className="font-semibold text-gray-800 text-xs sm:text-sm md:text-base">Sleep Pattern</span>
            </div>
            <span className="bg-orange-100 text-orange-800 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded text-[0.6rem] xs:text-xs font-medium">Medium Priority</span>
          </div>
          <p className="text-gray-700 text-[0.6rem] xs:text-xs sm:text-sm">
            Your {results.primaryDosha.charAt(0).toUpperCase() + results.primaryDosha.slice(1)} nature affects sleep. {results.primaryDosha === 'vata' ? 'Light sleeper, establish calming bedtime routine.' : results.primaryDosha === 'pitta' ? 'Good sleep but avoid late meals.' : 'Deep sleeper but may oversleep.'}
          </p>
        </div>
        
        <div className="border-l-4 border-red-400 bg-red-50 p-2 sm:p-3 md:p-4 rounded-r-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
            <div className="flex items-center">
              <span className="text-base sm:text-lg md:text-xl mr-1 sm:mr-2">⚠️</span>
              <span className="font-semibold text-gray-800 text-xs sm:text-sm md:text-base">Stress Response</span>
            </div>
            <span className="bg-red-100 text-red-800 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded text-[0.6rem] xs:text-xs font-medium">High Priority</span>
          </div>
          <p className="text-gray-700 text-[0.6rem] xs:text-xs sm:text-sm">
            {results.primaryDosha === 'vata' ? 'Prone to anxiety and worry. Regular meditation is essential.' : results.primaryDosha === 'pitta' ? 'Prone to anger and irritation. Cool, calming practices help.' : 'Prone to lethargy when stressed. Active practices are beneficial.'}
          </p>
        </div>
        
        {results.cancerStatusComment && (
          <div className="border-l-4 border-purple-400 bg-purple-50 p-2 sm:p-3 md:p-4 rounded-r-lg">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
              <div className="flex items-center">
                <span className="text-base sm:text-lg md:text-xl mr-1 sm:mr-2">🛡️</span>
                <span className="font-semibold text-gray-800 text-xs sm:text-sm md:text-base">Cancer Risk Assessment</span>
              </div>
              <span className="bg-purple-100 text-purple-800 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded text-[0.6rem] xs:text-xs font-medium">Health Monitoring</span>
            </div>
            <p className="text-gray-700 text-[0.6rem] xs:text-xs sm:text-sm">
              {results.cancerStatusComment}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}