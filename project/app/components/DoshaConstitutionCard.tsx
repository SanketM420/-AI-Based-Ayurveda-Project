"use client";

interface AssessmentResults {
  percentages: {
    vata: number;
    pitta: number;
    kapha: number;
  };
  primaryDosha: string;
  completedAt: string;
  cancerStatusComment?: string;
}

interface DoshaConstitutionCardProps {
  results: AssessmentResults;
}

export default function DoshaConstitutionCard({ results }: DoshaConstitutionCardProps) {
  const primaryDosha = results.primaryDosha.charAt(0).toUpperCase() + results.primaryDosha.slice(1);

  const getDoshaColor = (dosha: string) => {
    switch (dosha) {
      case 'vata': return '#8b5cf6';
      case 'pitta': return '#f97316';
      case 'kapha': return '#10b981';
      default: return '#6b7280';
    }
  };

  const getDoshaDescription = (primaryDosha: string) => {
    switch (primaryDosha) {
      case 'vata':
        return "You have a Vata constitution, which means you're naturally creative and energetic, with a quick mind and active lifestyle. You may be prone to anxiety and digestive irregularities.";
      case 'pitta':
        return "You have a Pitta constitution, which means you're naturally driven and focused, with strong digestion and leadership qualities. You may be prone to anger and heat-related imbalances.";
      case 'kapha':
        return "You have a Kapha constitution, which means you're naturally calm and stable, with strong immunity and endurance. You may be prone to weight gain and sluggishness.";
      default:
        return "You have a mixed constitution with balanced doshas.";
    }
  };

  // Calculate confidence level as average of all dosha percentages
  const confidenceLevel = Math.round((results.percentages.vata + results.percentages.pitta + results.percentages.kapha) / 3);
  
  // Determine risk level based on cancer status comment
  let riskLevel = 'Low';
  if (results.cancerStatusComment) {
    if (results.cancerStatusComment.includes('Elevated')) {
      riskLevel = 'High';
    } else if (results.cancerStatusComment.includes('Slightly')) {
      riskLevel = 'Medium';
    }
  }

  return (
    <div className="bg-white rounded-xl p-3 sm:p-4 md:p-6 shadow-lg">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 sm:mb-4 gap-2">
        <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-800">Your Dosha Constitution</h3>
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <span className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-1.5 py-0.5 sm:px-2 sm:py-1 md:px-3 md:py-1 rounded-full text-[0.6rem] xs:text-xs sm:text-sm">Assessment Complete</span>
          <span className="text-[0.6rem] xs:text-xs sm:text-sm text-gray-500">{new Date(results.completedAt).toLocaleDateString()}</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
        <div>
          <h4 className="text-base sm:text-lg md:text-xl font-semibold text-teal-600 mb-1.5 sm:mb-2">{primaryDosha}</h4>
          <span className="bg-gray-100 text-gray-600 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded text-[0.6rem] xs:text-xs sm:text-sm">Embedded App</span>
          <p className="text-gray-600 mt-3 sm:mt-4 leading-relaxed text-[0.6rem] xs:text-xs sm:text-sm md:text-base">
            {getDoshaDescription(results.primaryDosha)}
          </p>
        </div>
        <div className="flex items-center justify-center">
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32">
            <svg className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 transform -rotate-90" viewBox="0 0 36 36">
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#e5e7eb"
                strokeWidth="1.5"
                className="sm:strokeWidth-2 md:strokeWidth-3"
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#8b5cf6"
                strokeWidth="1.5"
                className="sm:strokeWidth-2 md:strokeWidth-3"
                strokeDasharray={`${results.percentages.vata}, 100`}
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#f97316"
                strokeWidth="1.5"
                className="sm:strokeWidth-2 md:strokeWidth-3"
                strokeDasharray={`${results.percentages.pitta}, 100`}
                strokeDashoffset={`-${results.percentages.vata}`}
              />
              <path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="#10b981"
                strokeWidth="1.5"
                className="sm:strokeWidth-2 md:strokeWidth-3"
                strokeDasharray={`${results.percentages.kapha}, 100`}
                strokeDashoffset={`-${results.percentages.vata + results.percentages.pitta}`}
              />
            </svg>
          </div>
        </div>
      </div>
      
      <div className="mt-3 sm:mt-4 md:mt-6 space-y-1.5 sm:space-y-2 md:space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 bg-purple-500 rounded mr-1.5 sm:mr-2 md:mr-3"></div>
            <span className="text-gray-700 text-xs sm:text-sm md:text-base">Vata</span>
          </div>
          <span className="font-semibold text-xs sm:text-sm md:text-base">{results.percentages.vata}%</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 bg-orange-500 rounded mr-1.5 sm:mr-2 md:mr-3"></div>
            <span className="text-gray-700 text-xs sm:text-sm md:text-base">Pitta</span>
          </div>
          <span className="font-semibold text-xs sm:text-sm md:text-base">{results.percentages.pitta}%</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 md:w-4 md:h-4 bg-green-500 rounded mr-1.5 sm:mr-2 md:mr-3"></div>
            <span className="text-gray-700 text-xs sm:text-sm md:text-base">Kapha</span>
          </div>
          <span className="font-semibold text-xs sm:text-sm md:text-base">{results.percentages.kapha}%</span>
        </div>
      </div>
      
      <div className="mt-3 sm:mt-4 md:mt-6 flex flex-col sm:flex-row items-center justify-between bg-gradient-to-r from-green-50 to-teal-50 p-2 sm:p-3 md:p-4 rounded-xl gap-2">
        <div className="flex items-center">
          <span className="text-[0.6rem] xs:text-xs sm:text-sm text-gray-600">Confidence Level:</span>
          <span className="font-bold text-green-600 ml-1 sm:ml-2 text-xs sm:text-sm md:text-base">{confidenceLevel}%</span>
        </div>
        <div className="flex items-center">
          <span className="text-[0.6rem] xs:text-xs sm:text-sm text-gray-600">Risk Level:</span>
          <span className={`px-1.5 py-0.5 sm:px-2 sm:py-1 rounded text-[0.6rem] xs:text-xs sm:text-sm ml-1 sm:ml-2 ${
            riskLevel === 'High' ? 'bg-red-100 text-red-800' : 
            riskLevel === 'Medium' ? 'bg-yellow-100 text-yellow-800' : 
            'bg-green-100 text-green-800'
          }`}>
            {riskLevel}
          </span>
        </div>
      </div>
      
      {results.cancerStatusComment && (
        <div className="mt-2 sm:mt-3 md:mt-4 bg-gradient-to-r from-purple-50 to-indigo-50 p-2 sm:p-3 md:p-4 rounded-xl border border-purple-200">
          <h4 className="font-semibold text-purple-800 mb-1 text-xs sm:text-sm md:text-base">Cancer Risk Status</h4>
          <p className="text-purple-700 text-[0.6rem] xs:text-xs sm:text-sm">{results.cancerStatusComment}</p>
        </div>
      )}
    </div>
  );
}